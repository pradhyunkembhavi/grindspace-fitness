import test from 'node:test';
import assert from 'node:assert/strict';
import User from '../models/User.js';
import Membership from '../models/Membership.js';
import MembershipPlan from '../models/MembershipPlan.js';
import Payment from '../models/Payment.js';
import DemoPayment from '../models/DemoPayment.js';
import DemoMembership from '../models/DemoMembership.js';
import AdminActivityLog from '../models/AdminActivityLog.js';
import { adminOnly } from '../middleware/authMiddleware.js';
import {
  getDashboardStats,
  updateAdminPlan,
  exportAdminCsv,
} from '../controllers/adminController.js';

test('adminOnly blocks regular USER (403) and allows ADMIN', () => {
  let userStatus = null;
  adminOnly({ user: { role: 'USER' } }, {}, (err) => {
    userStatus = err?.statusCode;
  });
  assert.equal(userStatus, 403);

  let adminAllowed = false;
  adminOnly({ user: { role: 'ADMIN' } }, {}, (err) => {
    adminAllowed = !err;
  });
  assert.equal(adminAllowed, true);
});

test('getDashboardStats separates real verified revenue from demo simulated revenue', async () => {
  const orig = {
    userCount: User.countDocuments,
    userAgg: User.aggregate,
    memCount: Membership.countDocuments,
    memAgg: Membership.aggregate,
    memFind: Membership.find,
    payAgg: Payment.aggregate,
    payFind: Payment.find,
    planFind: MembershipPlan.find,
    demoPayAgg: DemoPayment.aggregate,
    demoMemCount: DemoMembership.countDocuments,
  };

  User.countDocuments = async () => 10;
  User.aggregate = async () => [];
  Membership.countDocuments = async () => 3;
  Membership.aggregate = async () => [];
  Membership.find = () => ({
    populate: () => ({
      populate: () => ({
        sort: () => ({
          limit: () => ({ lean: async () => [] }),
        }),
      }),
    }),
  });
  let payAggCall = 0;
  Payment.aggregate = async () => {
    payAggCall += 1;
    if (payAggCall === 1) return [{ _id: null, count: 1, totalAmount: 5000 }];
    return [];
  };
  Payment.find = () => ({
    populate: () => ({
      populate: () => ({
        sort: () => ({
          limit: () => ({ lean: async () => [] }),
        }),
      }),
    }),
  });
  MembershipPlan.find = () => ({
    sort: () => ({ lean: async () => [] }),
  });
  DemoPayment.aggregate = async () => [
    { _id: 'CAPTURED', count: 2, amount: 18000 },
  ];
  DemoMembership.countDocuments = async () => 2;

  try {
    let body = null;
    await getDashboardStats(
      {},
      {
        status() {
          return this;
        },
        json(b) {
          body = b;
        },
      },
      (err) => {
        throw err;
      }
    );

    assert.equal(body.stats.totalVerifiedRevenue, 5000);
    assert.equal(body.demoStats.simulatedRevenue, 18000);
    assert.equal(body.demoStats.activeDemoMemberships, 2);
    assert.ok(Array.isArray(body.charts.monthlyRevenue));
    assert.ok(Array.isArray(body.charts.monthlyRegistrations));
  } finally {
    User.countDocuments = orig.userCount;
    User.aggregate = orig.userAgg;
    Membership.countDocuments = orig.memCount;
    Membership.aggregate = orig.memAgg;
    Membership.find = orig.memFind;
    Payment.aggregate = orig.payAgg;
    Payment.find = orig.payFind;
    MembershipPlan.find = orig.planFind;
    DemoPayment.aggregate = orig.demoPayAgg;
    DemoMembership.countDocuments = orig.demoMemCount;
  }
});

test('updateAdminPlan validates price and logs activity', async () => {
  const origFindById = MembershipPlan.findById;
  const origLogCreate = AdminActivityLog.create;

  const mockPlan = {
    _id: 'plan_1',
    name: 'Monthly',
    price: 2000,
    isActive: true,
    async save() {
      return this;
    },
  };
  let logged = null;

  MembershipPlan.findById = async () => mockPlan;
  AdminActivityLog.create = async (doc) => {
    logged = doc;
    return doc;
  };

  try {
    let badErr = null;
    await updateAdminPlan(
      { user: { _id: 'adm_1' }, params: { id: 'plan_1' }, body: { price: -50 } },
      {},
      (err) => {
        badErr = err;
      }
    );
    assert.equal(badErr?.statusCode, 400);

    let jsonBody = null;
    await updateAdminPlan(
      { user: { _id: 'adm_1' }, params: { id: 'plan_1' }, body: { price: 2200, isActive: false } },
      {
        status() {
          return this;
        },
        json(b) {
          jsonBody = b;
        },
      },
      (err) => {
        throw err;
      }
    );
    assert.equal(jsonBody.plan.price, 2200);
    assert.equal(jsonBody.plan.isActive, false);
    assert.equal(logged.action, 'PLAN_UPDATED');
  } finally {
    MembershipPlan.findById = origFindById;
    AdminActivityLog.create = origLogCreate;
  }
});

test('exportAdminCsv escapes formula injection and excludes passwordHash', async () => {
  const origUserFind = User.find;
  const origLogCreate = AdminActivityLog.create;

  User.find = () => ({
    select: () => ({
      sort: () => ({
        lean: async () => [
          {
            fullName: '=CMD()',
            email: 'member@grindspace.example',
            phone: '9876543210',
            accountStatus: 'ACTIVE',
            createdAt: new Date('2026-12-25T00:00:00.000Z'),
          },
        ],
      }),
    }),
  });
  AdminActivityLog.create = async (doc) => doc;

  try {
    let sentCsv = '';
    const headers = {};
    await exportAdminCsv(
      { user: { _id: 'adm_1' }, params: { type: 'users' } },
      {
        setHeader(k, v) {
          headers[k] = v;
        },
        status() {
          return this;
        },
        send(body) {
          sentCsv = body;
        },
      },
      (err) => {
        throw err;
      }
    );

    assert.ok(headers['Content-Type'].includes('text/csv'));
    assert.ok(sentCsv.includes("'=CMD()"));
    assert.equal(sentCsv.includes('passwordHash'), false);
  } finally {
    User.find = origUserFind;
    AdminActivityLog.create = origLogCreate;
  }
});
