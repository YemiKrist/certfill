export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-3xl p-16 md:p-24 text-center space-y-8 relative overflow-hidden text-white">
          <h2 className="font-headline text-3xl md:text-4xl max-w-2xl mx-auto leading-tight relative z-10 font-semibold">
            Ready to eliminate the paperwork?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto relative z-10">
            Join the educators who have traded hours of manual work for 60
            seconds of automation.
          </p>
          <div className="relative z-10 pt-4">
            <button className="px-10 py-5 rounded-lg bg-white text-primary text-lg hover:scale-105 transition-transform shadow-xl font-semibold">
              Create Your First Certificate Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
