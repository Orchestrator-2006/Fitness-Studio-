export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  note?: string;
  highlighted?: boolean;
}

export const MONTHLY_PLANS: readonly PricingPlan[] = [
  {
    id: 'monthly-gym',
    name: 'Monthly — Gym Only',
    price: '₹1,000',
    period: 'per month',
    note: 'Full access to the strength and weight training floor.',
  },
  {
    id: 'monthly-gym-cardio',
    name: 'Monthly — Gym + Cardio',
    price: '₹1,500',
    period: 'per month',
    note: 'Full strength floor access plus the dedicated cardio zone.',
    highlighted: true,
  },
] as const;

export const EXTENDED_PLANS: readonly PricingPlan[] = [
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '₹2,000',
    period: '3 months',
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    price: '₹4,000',
    period: '6 months',
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '₹7,000',
    period: '12 months',
  },
] as const;

export const PRICING_INCLUSION_NOTE =
  'Cardio access is explicitly included in the Monthly — Gym + Cardio plan (₹1,500). Please confirm cardio add-ons and full facility inclusions for Quarterly, Half-Yearly, and Yearly plans directly at the studio desk.';
