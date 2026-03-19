import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const features = [
  {
    title: "Save time with automated issuing",
    description:
      "Stop typing names one by one. Certfill turns a slow, manual process into a fast, automated one. Whether you are awarding 50 students or 5,000 professional members, the effort is exactly the same.",
    items: [
      {
        title: "Fast Bulk Upload",
        description: "Simply upload your list of names in an Excel or CSV file.",
      },
      {
        title: "Zero Errors",
        description:
          "Our system matches your data perfectly to your design, so there are no typos.",
      },
      {
        title: "Reclaim Your Hours",
        description:
          "Spend less time on paperwork and more time growing your institution.",
      },
    ],
    imageSrc: "/Section_image1.png",
    imageAlt: "Automated issuing dashboard",
    imageRight: true,
    imageStyle: { mixBlendMode: "multiply" as const },
    imageNoBg: true,
  },
  {
    title: "Professional designs that match your brand",
    description:
      "Your certificates should look as prestigious as your organization. You have total control over the look and feel without needing to be a graphic designer.",
    items: [
      {
        title: "Use Your Own Design",
        description:
          "Easily upload your existing certificate designs as a PNG or JPG.",
      },
      {
        title: 'Simple "Drag and Drop"',
        description:
          "Place names, dates, and grades exactly where you want them with our easy editor.",
      },
      {
        title: "Instant Preview",
        description:
          "See a real-time example of your certificate before you send a single one.",
      },
    ],
    imageSrc: "/group-229.png",
    imageAlt: "Professional certificate design interface",
    imageRight: false,
    imageStyle: { mixBlendMode: "multiply" as const },
    imageNoBg: true,
  },
  {
    title: "Build trust with one-click verification",
    description:
      "In a professional world, credibility is everything. Certfill helps you protect your brand from fraud by making every certificate easy to verify.",
    items: [
      {
        title: "Fraud Protection",
        description:
          "Every certificate gets a unique, secure link that proves it is real.",
      },
      {
        title: "Instant Validation",
        description:
          "Employers and partners can click a link to confirm the award is genuine in seconds.",
      },
      {
        title: "Institutional Authority",
        description:
          "Position your organization as a leader by using modern, verifiable digital standards.",
      },
    ],
    imageSrc: "/Group-230.png",
    imageAlt: "Verified Certificate Preview",
    imageRight: true,
    imageStyle: { mixBlendMode: "multiply" as const },
    imageNoBg: true,
  },
  {
    title: "Easy delivery to inboxes or the stage",
    description:
      "Whether your graduates are receiving their awards online or at a physical ceremony, we make the delivery process seamless.",
    items: [
      {
        title: "Direct to Email",
        description:
          "Certificates are sent straight to the recipient's inbox as high-quality PDFs.",
      },
      {
        title: "One-Click Social Sharing",
        description:
          "Allow your graduates to proudly post their certificates on LinkedIn, WhatsApp, and Twitter.",
      },
      {
        title: "Bulk Print for Ceremonies",
        description:
          "Hosting a physical graduation? Download your entire batch as one high-quality file for easy printing.",
      },
      {
        title: "Permanent Access",
        description:
          "We store your certificates securely so your students can find and download them whenever they need.",
      },
    ],
    imageSrc: "/group-231.png",
    imageAlt: "Easy delivery confirmation dashboard",
    imageRight: false,
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main className="md:px-[100px]">
        {/* Toolkit Intro */}
        <section className="py-16 md:py-32 bg-surface">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center space-y-6 md:space-y-8">
            <h2 className="font-headline text-3xl md:text-4xl leading-tight font-semibold text-accent">
              A complete toolkit for{" "}
              <br />
              professional certification
            </h2>
            <p className="text-lg text-on-secondary-container leading-relaxed max-w-3xl mx-auto">
              Managing certificates shouldn&apos;t be a full-time job. Certfill
              brings everything you need—design, automation, and
              verification—into one easy-to-use platform. Built for the needs of
              modern institutions, we help you protect your brand and reward your
              graduates in record time.
            </p>
          </div>
        </section>

        {/* Feature Sections */}
        <section className="pb-16 md:pb-32 space-y-16 md:space-y-32">
          {features.map((feature) => (
            <FeatureSection key={feature.title} {...feature} />
          ))}
        </section>

        <FeaturesGrid />
        <Pricing />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
