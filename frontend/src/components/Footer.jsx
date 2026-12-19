import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant/40 bg-deep-black py-12 px-6">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <div>
            <p className="font-title text-title-md text-pure-white">AUTOTRUST AI</p>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Precision Luxury Rental &amp; Forensic AI Vehicle Inspection
            </p>
          </div>
        </div>
        <p className="font-mono text-mono-sm text-dark-outline tabular-nums">
          © {new Date().getFullYear()} AUTOTRUST AI • ALL INSPECTIONS TIMESTAMPED &amp; ENCRYPTED
        </p>
      </div>
    </footer>
  );
}