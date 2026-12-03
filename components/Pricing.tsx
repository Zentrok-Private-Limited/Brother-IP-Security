import { Check, ShieldAlert, ShieldCheck } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  caption: string;
  moduleLabel: string;
  recommended?: boolean;
  features: string[];
}

const plans: PricingPlan[] = [
  {
    name: "3-Year Protection Plan",
    price: "359.99",
    caption: "Billed terms complete upfront",
    moduleLabel: "Core Threat Defense Module",
    features: [
      "Triple Layer Security Suite",
      "IPsec Network Packet Encryption",
      "SSL/TLS & IPPS Traffic Shield",
      "Secure Print+ PIN Release",
      "Digitally Signed Firmware Guard",
      "Secure Function Lock 3.0",
      "IPv4 & IPv6 Packet Filtering",
      "Real-Time Intrusion Monitoring",
      "Automatic Security Updates",
      "Priority Technical Support",
    ],
  },
  {
    name: "5-Year Protection Plan",
    price: "469.99",
    caption: "Optimal long-term commercial value",
    moduleLabel: "Everything in the 3-Year Plan, plus:",
    recommended: true,
    features: [
      "IEEE 802.1X Port Authentication",
      "Active Directory & LDAP Sync",
      "NFC / RFID Card Release Control",
      "SNMPv3 Encrypted Telemetry",
      "Zero-Day Firmware Rollback",
      "Digitally Signed PDF Workflows",
      "Fleet Security Health Reports",
      "Premium Support",
    ],
  },
  {
    name: "Life Time Access",
    price: "599.99",
    caption: "Continuous hardware lifespan deployment",
    moduleLabel: "Everything in the 5-Year Plan, plus:",
    features: [
      "Lifetime Security Updates",
      "Lifetime IPsec & TLS Upgrades",
      "Lifetime Threat Intelligence",
      "Hardware-Rooted Key Protection",
      "Unlimited Device & IP Coverage",
      "Syslog & SIEM Audit Streaming",
      "Exclusive Compliance Updates",
      "Highest Priority Support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="plans" className="bg-white py-24 text-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-wider text-[#0096D6] uppercase font-mono">
            Licensing Models
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Commercial Procurement{" "}
            <span className="font-semibold">Configurations</span>
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Select an official enterprise license tier to secure your Brother
            IP and device infrastructure long-term.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between border p-8 bg-white transition-shadow duration-300 hover:shadow-md relative ${
                plan.recommended
                  ? "border-[#0096D6] ring-1 ring-[#0096D6]/30 shadow-sm"
                  : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-[18px] w-[18px] text-[#0096D6]" />
                    <h3 className="text-md font-bold text-slate-900 tracking-tight">
                      {plan.name}
                    </h3>
                  </div>
                  {plan.recommended && (
                    <span className="bg-[#0096D6]/10 text-[#0096D6] border border-[#0096D6]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline">
                  <span className="text-sm font-medium text-slate-400 mr-0.5">
                    US
                  </span>
                  <span className="text-4xl font-light tracking-tight">$</span>
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-500 font-mono">
                  {plan.caption}
                </p>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400 border-t border-slate-100 pt-6">
                  {plan.moduleLabel}
                </p>

                <ul className="mt-4 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#0096D6] mt-1" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`mt-8 w-full py-3.5 text-center text-xs font-semibold tracking-wide uppercase transition-colors cursor-pointer ${
                  plan.recommended
                    ? "bg-[#0096D6] text-white hover:bg-[#007cb2]"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Configure Procurement
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-slate-200 pt-8 max-w-4xl mx-auto">
          <p className="text-xs text-slate-500 leading-relaxed flex items-start gap-2.5">
            <ShieldAlert className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span>
              <strong className="font-semibold text-slate-600">
                Regulatory Notice:
              </strong>{" "}
              This platform acts exclusively as an independent distribution
              channel delivering authentic security license systems for Brother
              IP security suites. Brand names, technical titles, logos, and
              associated device properties are owned strictly by Brother
              Industries, Ltd.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
