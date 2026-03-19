interface PlanFeature {
  text: string;
  highlight?: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  priceLabel?: string;
  priceClassName: string;
  features: PlanFeature[];
  cta: string;
  highlighted?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "Free Plan",
    price: "₦0",
    priceClassName: "text-6xl font-semibold",
    features: [
      { text: "50 Certificates", highlight: true },
      { text: "2 Placeholders Max" },
      { text: "Made with Certfill Branding" },
    ],
    cta: "Get Started",
  },
  {
    name: "Basic Plan",
    price: "₦100",
    priceLabel: "Per Certificates",
    priceClassName: "text-6xl font-semibold",
    features: [
      { text: "Unlimited Certificate" },
      { text: "2 Placeholders Max" },
      { text: "Custom Design" },
      { text: "Default Email Sender" },
    ],
    cta: "Choose Basic",
    highlighted: true,
  },
  {
    name: "Pro Plan",
    price: "₦150",
    priceLabel: "Per Certificates",
    priceClassName: "text-6xl font-semibold",
    features: [
      { text: "Unlimited Certificate" },
      { text: "Unlimited Placeholders" },
      { text: "Custom Design" },
      { text: "Verification Link" },
      { text: "Default Email Sender" },
      { text: "Social Media Sharing" },
    ],
    cta: "Choose Pro",
  },
  {
    name: "Enterprise Plan",
    price: "Custom",
    priceLabel: "Talk to Sales",
    priceClassName: "text-5xl font-semibold",
    features: [
      { text: "Large Scale Certificate" },
      { text: "Unlimited Placeholders" },
      { text: "Custom Design" },
      { text: "Verification Link" },
      { text: "Custom Email & Domain" },
      { text: "Social Media Sharing" },
    ],
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-3">
          <h2 className="font-headline text-3xl font-semibold text-accent">
            Simple, Flexible Pricing
          </h2>
          <p className="text-on-secondary-container text-sm">
            Choose the plan that fits your scale. No hidden fees, just straight
            forward value.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 items-stretch">
          {plans.map((plan) =>
            plan.highlighted ? (
              <div
                key={plan.name}
                className="rounded-2xl flex flex-col items-center text-center p-8 text-white"
                style={{ backgroundColor: "#00A2BA" }}
              >
                <div className="text-xs font-semibold uppercase tracking-widest mb-5">
                  {plan.name}
                </div>
                <div className={`${plan.priceClassName} leading-none mb-1`}>
                  {plan.price}
                </div>
                {plan.priceLabel && (
                  <div className="text-xs opacity-75 mb-8">{plan.priceLabel}</div>
                )}
                <ul className="space-y-4 flex-1 text-sm font-medium w-full">
                  {plan.features.map((f) => (
                    <li key={f.text} className="border-b border-white/20 pb-4 last:border-0">
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div
                key={plan.name}
                className="bg-white rounded-2xl border border-slate-200 flex flex-col items-center text-center p-8 shadow-sm"
              >
                <div className="text-xs text-slate-400 uppercase tracking-widest mb-5 font-semibold">
                  {plan.name}
                </div>
                <div className={`${plan.priceClassName} leading-none mb-1 text-on-surface`}>
                  {plan.price}
                </div>
                {plan.priceLabel && (
                  <div className="text-xs text-slate-400 mb-8">{plan.priceLabel}</div>
                )}
                <ul className="space-y-4 flex-1 text-sm text-slate-500 w-full">
                  {plan.features.map((f) => (
                    <li
                      key={f.text}
                      className={`border-b border-slate-100 pb-4 last:border-0 ${
                        f.highlight ? "underline underline-offset-2" : ""
                      }`}
                      style={f.highlight ? { color: "#00A2BA" } : {}}
                    >
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
