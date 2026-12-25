import api from './api';
import { MEMBERSHIP_PLANS } from '../data/plans';

const UI_PLAN_META_BY_SLUG = new Map(
  MEMBERSHIP_PLANS.map((p) => [p.id.toUpperCase().replace('-', '_'), p])
);

export const getPlansRequest = async () => {
  const { data } = await api.get('/plans');
  return (data.plans || []).map((dbPlan) => {
    const meta = UI_PLAN_META_BY_SLUG.get(dbPlan.slug) || {};
    const slugId = dbPlan.slug.toLowerCase().replace('_', '-');
    return {
      ...meta,
      _id: dbPlan._id,
      id: slugId,
      slug: dbPlan.slug,
      name: dbPlan.name,
      durationMonths: dbPlan.durationMonths,
      durationLabel:
        dbPlan.durationMonths === 1
          ? '1 Month'
          : `${dbPlan.durationMonths} Months`,
      price: dbPlan.price,
      formattedPrice: `₹${Number(dbPlan.price).toLocaleString('en-IN')}`,
      currency: dbPlan.currency || 'INR',
      featured: dbPlan.slug === 'HALF_YEARLY',
    };
  });
};
