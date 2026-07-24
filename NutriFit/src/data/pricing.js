export const pricingPlans = [
  {
    tag: 'Evaluation',
    title: 'Initial Assessment',
    price: '$150',
    unit: '/ session',
    features: [
      'Comprehensive diagnostic review',
      '60-minute specialist consultation',
      'Personalized recovery roadmap',
    ],
    ctaLabel: 'Schedule Eval',
    featured: false,
  },
  {
    tag: 'Recovery Pack',
    title: '6-Session Package',
    price: '$720',
    unit: '/ total',
    features: [
      'Save $180 over single sessions',
      'Priority booking access',
      'Progress tracking analytics',
      'Included telehealth support',
    ],
    ctaLabel: 'Select Package',
    featured: true,
    badge: 'MOST POPULAR',
  },
  {
    tag: 'Maintenance',
    title: '12-Session Bundle',
    price: '$1,320',
    unit: '/ total',
    features: [
      'Best value for chronic conditions',
      'Home exercise equipment kit',
      'Quarterly functional review',
    ],
    ctaLabel: 'Select Bundle',
    featured: false,
  },
]

export const faqItems = [
  {
    question: 'Do I need a referral to start treatment?',
    answer:
      "While many insurance plans allow for direct access to physical therapy, some specific HMO plans may require a primary care physician's referral. We recommend checking with our billing team first.",
  },
  {
    question: 'How does the 6-session package billing work?',
    answer:
      'Packages are paid upfront to lock in the discounted rate. Sessions remain valid for 12 months from the date of purchase and can be scheduled at your convenience through our patient portal.',
    openByDefault: true,
  },
  {
    question: 'What if my insurance only covers part of the session?',
    answer:
      "We'll verify your benefits ahead of your visit and let you know your estimated co-pay or coinsurance so there are no surprises. Any remaining balance is billed directly to you after your insurer processes the claim.",
  },
  {
    question: 'Do you offer flexible payment plans?',
    answer:
      'Yes. We offer monthly installment plans for package purchases, with no interest when set up through our billing office.',
  },
  {
    question: 'How do I get an itemized bill for my HSA/FSA?',
    answer:
      'Itemized superbills are available on request through the patient portal or by contacting our billing team, ready to submit to your HSA or FSA administrator.',
  },
]
