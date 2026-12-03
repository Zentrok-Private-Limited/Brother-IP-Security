import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";

const heroHighlights = [
  "24/7 IPsec Encryption",
  "Triple Layer Defense",
  "Secure Print+ Control",
  "Zero-Day Firmware Shield",
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-white text-slate-900 border-b border-slate-200">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24 items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-slate-700">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0096D6]" />
            Hardware-Enforced Triple Layer Protection
          </div>

          <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl text-slate-900 leading-[1.15]">
            Brother IP Security{" "}
            <span className="font-semibold text-[#0096D6]">
              Advanced Network &amp; Device Defense
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
            Protect your Brother fleet directly from digitally signed firmware up
            to the network layer. Defend sensitive documents, IP traffic, and
            connected endpoints against packet interception, ransomware, and
            unauthorized access using IPsec encryption and Triple Layer Security.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#plans"
              className="group flex items-center gap-2 bg-[#0096D6] px-8 py-3.5 font-medium text-white transition-colors hover:bg-[#007cb2]"
            >
              Get Protected Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="border border-slate-300 bg-white px-8 py-3.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              View Tech Specifications
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
            {heroHighlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-slate-600"
              >
                <CircleCheck className="h-4 w-4 shrink-0 text-[#0096D6]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end h-full">
          <img
            src="/lock.jpg"
            alt="Brother IP Security Protection Dashboard"
            width={520}
            height={520}
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
