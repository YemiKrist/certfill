import { Palette, Layers, Send, ShieldCheck, Share2, Printer } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface GridFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: GridFeature[] = [
  {
    icon: Palette,
    title: "Design Your Way",
    description:
      "Choose from our library of professional templates or upload your own custom brand designs.",
  },
  {
    icon: Layers,
    title: "Bulk Automation",
    description:
      "No more typing names one by one. Upload a CSV file, and our system automatically populates every certificate with the right details.",
  },
  {
    icon: Send,
    title: "Seamless Delivery",
    description:
      "Send certificates directly to recipients' inboxes as PDF attachments or secure download links.",
  },
  {
    icon: ShieldCheck,
    title: "Built-in Verification",
    description:
      "Boost the credibility of your awards by adding unique verification links to every certificate.",
  },
  {
    icon: Share2,
    title: "Social-Ready",
    description:
      "Empower your students to celebrate their wins! Recipients can share their certificates directly to social media with one click.",
  },
  {
    icon: Printer,
    title: "Print-Ready Downloads",
    description:
      "Need physical copies? Download your entire batch in one go for easy high-quality printing.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-32 bg-surface-container-low rounded-3xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-headline text-3xl font-semibold text-accent">
            Why Choose Certfill?
          </h2>
          <p className="text-on-secondary-container max-w-2xl mx-auto">
            Whether you are running a small workshop or a national institution,
            Certfill makes issuing professional certificates seamless.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-6 md:p-10 rounded-2xl border border-slate-100 ambient-shadow space-y-4 md:space-y-6"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center" style={{ color: "#00A2BA" }}>
                  <Icon size={22} strokeWidth={1.25} className="md:hidden" />
                  <Icon size={26} strokeWidth={1.25} className="hidden md:block" />
                </div>
                <h4 className="font-headline text-base md:text-xl font-semibold text-on-surface text-center md:text-left">
                  {feature.title}
                </h4>
                <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed hidden md:block">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
