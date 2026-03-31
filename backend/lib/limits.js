const PLANS = {
  free: {
    id: 'free',
    label: 'Free',
    ebookLimit: 2,
    pageLimit: 30,
    templates: ['darkPro', 'cleanBlue'],
    exports: ['pdf'],
    watermark: true
  },
  pro: {
    id: 'pro',
    label: 'Pro',
    ebookLimit: 20,
    pageLimit: 200,
    templates: ['darkPro', 'warmEditorial', 'cleanBlue', 'minimalMono', 'sunsetSerif'],
    exports: ['pdf', 'docx'],
    watermark: false
  },
  premium: {
    id: 'premium',
    label: 'Premium',
    ebookLimit: null,
    pageLimit: null,
    templates: ['darkPro', 'warmEditorial', 'cleanBlue', 'minimalMono', 'sunsetSerif'],
    exports: ['pdf', 'docx', 'epub'],
    watermark: false
  }
};

const getPlan = (planId) => PLANS[planId] || PLANS.free;

const isUnlimited = (limit) => limit === null || limit === undefined;

const checkLimit = ({ plan, usage, estimatedPages }) => {
  const planConfig = getPlan(plan);
  if (!isUnlimited(planConfig.ebookLimit) && usage.ebook_count >= planConfig.ebookLimit) {
    return { ok: false, reason: 'ebook_limit' };
  }
  if (
    !isUnlimited(planConfig.pageLimit) &&
    usage.page_count + (estimatedPages || 0) > planConfig.pageLimit
  ) {
    return { ok: false, reason: 'page_limit' };
  }
  return { ok: true };
};

module.exports = {
  PLANS,
  getPlan,
  checkLimit
};
