import { BenchmarkDashboard } from "@/components/benchmark-dashboard";

export default function Page() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(70%_48%_at_12%_0%,rgba(255,255,255,0.8),transparent_70%),linear-gradient(180deg,#e9eaee_0%,#dddee5_58%,#dbdce3_100%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(148,163,184,0.26)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.26)_1px,transparent_1px)] [background-size:180px_100%,100%_96px]" />
        <div className="absolute bottom-[28vh] right-[14%] h-44 w-44 rounded-full bg-fuchsia-300/30 blur-3xl" />
        <div className="absolute bottom-[26vh] right-[30%] h-40 w-40 rounded-full bg-orange-300/25 blur-3xl" />
        <svg
          viewBox="0 0 1600 900"
          className="absolute -bottom-[8vh] left-0 h-[90vh] min-h-[520px] w-full opacity-40"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveSun" x1="300" y1="740" x2="1460" y2="510" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fde047" />
              <stop offset="0.4" stopColor="#fb923c" />
              <stop offset="0.75" stopColor="#f472b6" />
              <stop offset="1" stopColor="#d946ef" />
            </linearGradient>
            <linearGradient id="waveHeat" x1="260" y1="790" x2="1500" y2="560" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#f59e0b" />
              <stop offset="0.42" stopColor="#fb7185" />
              <stop offset="0.74" stopColor="#ec4899" />
              <stop offset="1" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="waveBloom" x1="300" y1="820" x2="1540" y2="590" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fde68a" />
              <stop offset="0.38" stopColor="#fda4af" />
              <stop offset="0.72" stopColor="#f0abfc" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
            <linearGradient id="waveMist" x1="340" y1="860" x2="1550" y2="640" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#fef3c7" />
              <stop offset="0.36" stopColor="#fde68a" />
              <stop offset="0.72" stopColor="#f5d0fe" />
              <stop offset="1" stopColor="#ddd6fe" />
            </linearGradient>
          </defs>

          <path d="M0 636C154 565 300 545 470 580C640 615 784 695 953 703C1133 710 1280 645 1438 650C1506 652 1558 668 1600 694V900H0V636Z" fill="url(#waveSun)" />
          <path d="M0 706C172 640 332 624 508 658C683 691 826 748 992 752C1167 756 1302 708 1457 712C1517 714 1563 724 1600 738V900H0V706Z" fill="url(#waveHeat)" />
          <path d="M0 772C188 721 349 709 525 735C700 760 836 804 998 807C1168 810 1305 777 1458 780C1518 781 1565 788 1600 798V900H0V772Z" fill="url(#waveBloom)" />
          <path d="M0 831C198 795 360 786 536 804C712 822 846 852 1002 854C1167 856 1303 835 1455 836C1517 837 1564 841 1600 847V900H0V831Z" fill="url(#waveMist)" />
        </svg>
      </div>
      <div className="relative z-10">
        <BenchmarkDashboard />
      </div>
    </div>
  );
}
