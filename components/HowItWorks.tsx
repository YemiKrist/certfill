const steps = [
  {
    title: "Select Template/Upload Your Design",
    description:
      "Upload your custom certificate design (PNG/JPG) or choose from our library of high-fidelity, professional certificate templates.",
  },
  {
    title: "Map Your Data",
    description:
      "Use our intuitive editor to drag and drop placeholders—like Name, Date, Grade, or Course Title—exactly where you want them. Set your fonts, colors, and alignments.",
  },
  {
    title: "Add or Import Your Recipient List",
    description:
      "Upload a single CSV file containing your students' details. Certfill's engine instantly maps your data to the placeholders you set in Step 2.",
  },
  {
    title: "Instant Delivery & Verification",
    description:
      'Hit "Send" and watch the magic happen. Certificates are delivered directly to student inboxes as PDFs. For Professional users, a unique Verification Link is automatically embedded.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-32 bg-surface-container-low rounded-3xl mb-16 md:mb-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          <div className="text-center md:text-left">
            <h2 className="font-headline text-3xl mb-6 font-semibold text-accent">
              How It Works
            </h2>
            <p className="text-on-surface-variant text-lg">
              From Spreadsheet to Success in 4 Steps
            </p>
          </div>

          <div className="space-y-12 relative">
            <div className="absolute left-[19px] top-6 bottom-6 w-px bg-slate-200 hidden md:block" />
            {steps.map((step, i) => (
              <div key={step.title} className="relative flex gap-8">
                <div className="w-10 h-10 rounded-full bg-primary flex-shrink-0 z-10 flex items-center justify-center text-white font-bold text-lg shadow-[0_0_0_6px_rgba(0,103,124,0.1)]">
                  {i + 1}
                </div>
                <div className="space-y-2">
                  <h4 className="font-headline text-xl text-on-surface font-semibold text-center md:text-left">
                    {step.title}
                  </h4>
                  <p className="text-on-surface-variant text-sm text-center md:text-left">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
