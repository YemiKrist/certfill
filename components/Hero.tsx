import Image from "next/image";

const stats = [
  { value: "10k+", label: "Certificates Issued" },
  { value: "100+", label: "Learning Program" },
  { value: "10+", label: "Organization" },
];

export default function Hero() {
  return (
    <section className="pt-28 md:pt-40 pb-16 md:pb-24 bg-inverse-surface text-inverse-on-surface text-center">
      <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-8 md:space-y-10">
        <div className="inline-flex items-center justify-center mb-4">
          <Image
            src="/Group-2.png"
            alt="Medal"
            width={96}
            height={96}
            priority
          />
        </div>

        <h1 className="font-headline text-4xl md:text-6xl tracking-tight leading-[1.1] font-bold">
          Automate Your Certification Process in Seconds
        </h1>

        <p className="text-lg text-surface-variant/80 max-w-2xl mx-auto leading-relaxed font-normal">
          Reward excellence without the manual stress. From design to delivery,
          Certfill handles the heavy lifting so you can focus on training.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button className="px-8 py-4 rounded-lg text-white hover:opacity-90 hover:scale-105 transition-all font-semibold shadow-lg" style={{ backgroundColor: "#00A2BA" }}>
            Start Issuing For Free
          </button>
          <button className="px-8 py-4 rounded-lg border border-white/20 text-inverse-on-surface hover:bg-white/5 transition-colors font-semibold">
            Request a Demo
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-12 md:gap-24 pt-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-headline font-normal">{stat.value}</div>
              <div className="text-sm opacity-50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="pt-20">
          <div className="relative max-w-5xl mx-auto bg-white rounded-2xl p-4 ambient-shadow border border-white/10">
            <Image
              src="https://lh3.googleusercontent.com/aida/ADBb0ugBLoMwycuvDMOWsiCzJti6XMVUX3fmsT17uAvqvIH4c0tkEnvnm3ncNOziSJmE92K1jSZe2tPQaTAr7HoePa8tXf44x3wo2TqLmZqFjW0W10HFkzGfYAEdJ9EFzGmKtxHmZGIB_1D7QucJNN1_tVR0NOHAd6qcWR7GjqufX_84g9v_1esKEWBYrvYaLIKG8fo0RcGRkrljeGJLLvOBUvNsSGJY4U0ODDnQxyNgZQ4QqDDyv0sNco-QaW1qYArFGFtpZL-RQGFEKhs"
              alt="Certfill Dashboard showing certificate editor"
              width={1200}
              height={700}
              className="rounded-xl w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
