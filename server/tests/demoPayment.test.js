import test from 'node:test';
import assert from 'node:assert/strict';
import MembershipPlan from '../models/MembershipPlan.js';
import DemoPayment from '../models/DemoPayment.js';
import DemoMembership from '../models/DemoMembership.js';
import { requireDemoTester } from '../middleware/demoMiddleware.js';
import { simulateDemoPayment } from '../controllers/demoController.js';

const PLAN_PRICES = {
  MONTHLY: { _id: 'plan_1', slug: 'MONTHLY', name: 'Monthly', durationMonths: 1, price: 2000 },
  QUARTERLY: { _id: 'plan_3', slug: 'QUARTERLY', name: 'Quarterly', durationMonths: 3, price: 5000 },
  HALF_YEARLY: { _id: 'plan_6', slug: 'HALF_YEARLY', name: 'Half Yearly', durationMonths: 6, price: 9000 },
  YEARLY: { _id: 'plan_12', slug: 'YEARLY', name: 'Yearly', durationMonths: 12, price: 12000 },
};

test('requireDemoTester rejects unauthorized regular users with 403 and allows test accounts', () => {
  const prev = process.env.DEMO_TEST_EMAILS;
  process.env.DEMO_TEST_EMAILS = 'tester@grindspace.example';

  let deniedStatus = null;
  requireDemoTester(
    { user: { role: 'USER', isDemoTester: false, email: 'public@example.com' } },
    {},
    (err) => {
      deniedStatus = err?.statusCode;
    }
  );
  assert.equal(deniedStatus, 403);

  let allowedEnv = false;
  requireDemoTester(
    { user: { role: 'USER', isDemoTester: false, email: 'tester@grindspace.example' } },
    {},
    (err) => {
      allowedEnv = !err;
    }
  );
  assert.equal(allowedEnv, true);

  let allowedAdmin = false;
  requireDemoTester(
    { user: { role: 'ADMIN', isDemoTester: false, email: 'admin@example.com' } },
    {},
    (err) => {
      allowedAdmin = !err;
    }
  );
  assert.equal(allowedAdmin, true);

  if (prev !== undefined) process.env.DEMO_TEST_EMAILS = prev;
  else delete process.env.DEMO_TEST_EMAILS;
});

test('simulateDemoPayment handles all 4 plans and SUCCESS / FAILED / CANCELLED outcomes', async () => {
  const origPlanFindOne = MembershipPlan.findOne;
  const origDemoPayCreate = DemoPayment.create;
  const origDemoMemFindOne = DemoMembership.findOne;
  const origDemoMemCreate = DemoMembership.create;

  const createdPayments = [];
  const createdMemberships = [];

  MembershipPlan.findOne = async ({ slug }) => PLAN_PRICES[slug] || null;
  DemoPayment.create = async (doc) => {
    const record = {
      ...doc,
      _id: `dp_${createdPayments.length + 1}`,
      async save() {
        return this;
      },
      async populate() {
        this.planId = PLAN_PRICES[Object.keys(PLAN_PRICES).find((k) => PLAN_PRICES[k]._id === doc.planId)];
        return this;
      },
    };
    createdPayments.push(record);
    return record;
  };
  DemoMembership.findOne = () => ({
    sort: async () => null,
  });
  DemoMembership.create = async (doc) => {
    const record = {
      ...doc,
      _id: `dm_${createdMemberships.length + 1}`,
      isDemo: true,
      async populate() {
        return this;
      },
    };
    createdMemberships.push(record);
    return record;
  };

  try {
    // Test all 4 plans with SUCCESS
    for (const [slug, expected] of Object.entries(PLAN_PRICES)) {
      let jsonBody = null;
      const res = {
        status() {
          return this;
        },
        json(body) {
          jsonBody = body;
        },
      };
      await simulateDemoPayment(
        { user: { _id: 'usr_1' }, body: { planSlug: slug, outcome: 'SUCCESS' } },
        res,
        (err) => {
          throw err;
        }
      );
      assert.equal(jsonBody.isDemo, true);
      assert.equal(jsonBody.demoPayment.amount, expected.price);
      assert.equal(jsonBody.demoPayment.paymentStatus, 'CAPTURED');
      assert.equal(jsonBody.demoMembership.status, 'ACTIVE');
    }

    // Test FAILED and CANCELLED -> no DemoMembership created
    const countBefore = createdMemberships.length;
    for (const outcome of ['FAILED', 'CANCELLED']) {
      let jsonBody = null;
      const res = {
        status() {
          return this;
        },
        json(body) {
          jsonBody = body;
        },
      };
      await simulateDemoPayment(
        { user: { _id: 'usr_1' }, body: { planSlug: 'MONTHLY', outcome } },
        res,
        (err) => {
          throw err;
        }
      );
      assert.equal(jsonBody.demoPayment.paymentStatus, outcome);
      assert.equal(jsonBody.demoMembership, null);
    }
    assert.equal(createdMemberships.length, countBefore);
  } finally {
    MembershipPlan.findOne = origPlanFindOne;
    DemoPayment.create = origDemoPayCreate;
    DemoMembership.findOne = origDemoMemFindOne;
    DemoMembership.create = origDemoMemCreate;
  }
});
