import {
  Activity,
  ChartColumn,
  Clock,
  Cloud,
  Cpu,
  Database,
  Disc,
  FileCheck,
  Gauge,
  Globe,
  House,
  Key,
  Layers,
  LayoutDashboard,
  Lock,
  Monitor,
  Network,
  Radio,
  RefreshCw,
  Shield,
  Terminal,
  TriangleAlert,
  Usb,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const features: FeatureItem[] = [
  {
    title: "Triple Layer Security Architecture",
    description:
      "Closes operational gaps across Device, Document, and Network layers simultaneously, ensuring holistic protection for every connected Brother endpoint and print workflow.",
    icon: Cpu,
  },
  {
    title: "IPsec Network Encryption",
    description:
      "Encrypts data packets at Layer 3 using Internet Protocol Security (IPsec) before transmission, preventing packet sniffing, interception, or tampering across LAN and WAN links.",
    icon: Lock,
  },
  {
    title: "SSL/TLS & IPPS Secure Transport",
    description:
      "Enforces end-to-end TLS 1.3 encryption for web management portals, IPPS print queues, and scan-to-server transfers with automated certificate validation.",
    icon: Shield,
  },
  {
    title: "Ransomware & Payload Containment",
    description:
      "Detects anomalous spooling behavior and unauthorized memory writes in real time, isolating compromised print jobs before malicious payloads can propagate.",
    icon: TriangleAlert,
  },
  {
    title: "Secure Print+ Pull Printing",
    description:
      "Holds confidential jobs in encrypted device memory until the authenticated owner physically releases them at the control panel, eliminating unattended tray exposure.",
    icon: Globe,
  },
  {
    title: "NFC & RFID Card Authentication",
    description:
      "Integrates tap-to-release badge authentication via built-in NFC and external RFID readers so employees retrieve only their own queued documents.",
    icon: Lock,
  },
  {
    title: "Active Directory & LDAP Integration",
    description:
      "Synchronizes user credentials, group policies, and role-based permissions directly with Microsoft Active Directory and enterprise LDAP directories.",
    icon: Key,
  },
  {
    title: "Digitally Signed Firmware Guard",
    description:
      "Verifies cryptographic signatures on every firmware package prior to installation, blocking unauthorized code injection and malicious firmware tampering.",
    icon: RefreshCw,
  },
  {
    title: "Secure Function Lock 3.0",
    description:
      "Restricts device capabilities—including color output, scanning, USB printing, and copy quotas—down to individual users or department groups.",
    icon: Terminal,
  },
  {
    title: "IEEE 802.1X Port-Based Access",
    description:
      "Authenticates Brother devices against enterprise RADIUS servers before granting network port access, keeping rogue hardware off corporate subnets.",
    icon: Monitor,
  },
  {
    title: "Real-Time Intrusion Monitoring",
    description:
      "Continuously inspects inbound IP connections, port probes, and authentication attempts, alerting IT administrators immediately upon policy violations.",
    icon: Activity,
  },
  {
    title: "Zero-Day Firmware Rollback",
    description:
      "Maintains a verified, immutable recovery image in protected memory to automatically restore clean firmware state if integrity checks fail.",
    icon: Zap,
  },
  {
    title: "Digitally Signed & Encrypted PDF",
    description:
      "Applies cryptographic digital signatures and AES-256 password encryption directly to scanned PDFs to guarantee document authenticity and non-repudiation.",
    icon: FileCheck,
  },
  {
    title: "IPv4 & IPv6 Address Filtering",
    description:
      "Enforces granular allowlist and blocklist rules by IP address or subnet range, restricting management and print protocol access strictly to trusted hosts.",
    icon: Network,
  },
  {
    title: "Setting Lock & Panel Hardening",
    description:
      "Locks administrative network configuration and physical control panel menus behind hardened administrator credentials to prevent local tampering.",
    icon: Radio,
  },
  {
    title: "Automatic Security & Policy Updates",
    description:
      "Deploys signed vulnerability patches, cipher-suite updates, and fleet-wide security baselines automatically without disrupting active office workflows.",
    icon: Layers,
  },
  {
    title: "Rule-Based Unprinted Job Purge",
    description:
      "Automatically purges expired or uncollected jobs from encrypted storage on a configurable schedule to enforce data minimization and privacy compliance.",
    icon: Disc,
  },
  {
    title: "SNMPv3 Encrypted Fleet Telemetry",
    description:
      "Replaces legacy plain-text SNMP with authenticated, encrypted SNMPv3 messaging for secure remote device health and supply monitoring.",
    icon: Cloud,
  },
  {
    title: "Zero-Overhead Encryption Engine",
    description:
      "Hardware-accelerated cryptographic processing maintains full rated print and scan throughput even under continuous IPsec and TLS inspection.",
    icon: Gauge,
  },
  {
    title: "Centralized Fleet Security Dashboard",
    description:
      "Provides IT teams a unified console to audit certificate expirations, firmware compliance, IPsec tunnel status, and active user locks across all locations.",
    icon: LayoutDashboard,
  },
  {
    title: "Syslog & SIEM Audit Streaming",
    description:
      "Streams structured security events, login audits, and print-release logs in real time to enterprise SIEM platforms for regulatory compliance.",
    icon: Database,
  },
  {
    title: "Remote & Hybrid Workforce Tunneling",
    description:
      "Secures distributed branch and home-office Brother devices over authenticated IPsec VPN tunnels with consistent corporate policy enforcement.",
    icon: House,
  },
  {
    title: "USB Port & External Media Control",
    description:
      "Disables or restricts direct USB host printing and external flash-drive scanning to prevent unauthorized data exfiltration and removable-media malware.",
    icon: Usb,
  },
  {
    title: "Compliance & Threat Analytics",
    description:
      "Generates exportable compliance posture reports mapped to GDPR, HIPAA, and ISO 27001 controls with actionable risk remediation insights.",
    icon: ChartColumn,
  },
  {
    title: "24/7 Continuous Fleet Protection",
    description:
      "Operates around the clock with automated watchdog services, ensuring uninterrupted IP security, certificate renewal alerts, and rapid incident response.",
    icon: Clock,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-slate-50 py-20 text-slate-900 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="border-l-4 border-[#0096D6] pl-6 max-w-3xl mb-16">
          <h2 className="text-xs font-bold tracking-wider text-[#0096D6] uppercase">
            Technical Capabilities
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Brother IP Security –{" "}
            <span className="font-semibold">Key Features Explained</span>
          </p>
        </div>

        <div className="grid gap-px bg-slate-200 overflow-hidden border border-slate-200 rounded-lg">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-6 transition-colors duration-200 hover:bg-slate-50/80"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-slate-100 text-slate-700 border border-slate-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 pl-14">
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
