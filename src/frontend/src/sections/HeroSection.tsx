import { Button } from "@/components/Button";
import { ArrowRight, Award, FlaskConical, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

// ─── Decorative SVG leaf components ─────────────────────────────────────────

function LeafA({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 52 68"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M26 66C26 66 3 50 3 28C3 14.19 13.52 3 26 3C38.48 3 49 14.19 49 28C49 50 26 66 26 66Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path d="M26 66V3" stroke="white" strokeWidth="1.2" strokeOpacity="0.4" />
      <path
        d="M26 20C20 24 14 30 12 38"
        stroke="white"
        strokeWidth="0.8"
        strokeOpacity="0.3"
      />
      <path
        d="M26 28C32 32 38 36 40 44"
        stroke="white"
        strokeWidth="0.8"
        strokeOpacity="0.3"
      />
    </svg>
  );
}

function LeafB({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 44 60"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 56C4 56 4 12 26 4C48 12 48 56 26 56C18 56 4 56 4 56Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path d="M26 56V4" stroke="white" strokeWidth="1" strokeOpacity="0.35" />
    </svg>
  );
}

function LeafC({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 36 48"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="18"
        cy="24"
        rx="14"
        ry="22"
        fill="currentColor"
        opacity="0.6"
      />
      <path d="M18 46V2" stroke="white" strokeWidth="0.9" strokeOpacity="0.3" />
      <path
        d="M10 16C14 18 18 20 22 24"
        stroke="white"
        strokeWidth="0.7"
        strokeOpacity="0.25"
      />
    </svg>
  );
}

// Decorative large background botanical SVG
function BotanicalBg() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="absolute opacity-[0.06] text-primary"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="250"
        cy="250"
        r="200"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="250" cy="250" r="155" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="250"
        cy="250"
        r="105"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {/* Branches */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 250 + Math.cos(rad) * 105;
        const y1 = 250 + Math.sin(rad) * 105;
        const x2 = 250 + Math.cos(rad) * 200;
        const y2 = 250 + Math.sin(rad) * 200;
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="0.8"
          />
        );
      })}
    </svg>
  );
}

// ─── Wave separator ──────────────────────────────────────────────────────────

function WaveSeparator() {
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
      <svg
        viewBox="0 0 1440 80"
        className="w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,30 1440,40 L1440,80 L0,80 Z"
          fill="oklch(var(--background))"
          opacity="0.8"
        />
        <path
          d="M0,55 C240,20 480,75 720,50 C960,25 1200,70 1440,55 L1440,80 L0,80 Z"
          fill="oklch(var(--background))"
        />
      </svg>
    </div>
  );
}

// ─── Trust badge pill ────────────────────────────────────────────────────────

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-card/70 backdrop-blur-sm border border-border/60 rounded-full shadow-soft text-sm text-muted-foreground font-body">
      <span className="text-primary">{icon}</span>
      {label}
    </div>
  );
}

// ─── Floating stat card ──────────────────────────────────────────────────────

function StatCard({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`bg-card/90 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-elevated ${className ?? ""}`}
    >
      <div className="text-2xl font-display font-bold text-primary leading-none">
        {value}
      </div>
      <div className="text-xs text-muted-foreground font-body mt-0.5">
        {label}
      </div>
    </div>
  );
}

// ─── HeroSection ─────────────────────────────────────────────────────────────

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-subtle pt-20 pb-24"
      aria-label="Hero section"
    >
      {/* ── Background: botanical ring + organic shape ──────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Right organic panel */}
        <div className="absolute top-0 right-0 w-[55%] h-full bg-card/40 rounded-bl-[140px] rounded-tl-[0px]" />
        {/* Warm glow behind image */}
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-primary/8 blur-[80px]" />
        {/* Botanical ring decoration */}
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[480px] h-[480px]">
          <BotanicalBg />
        </div>
      </div>

      {/* ── Floating animated leaves (background layer) ─────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none select-none text-primary"
        aria-hidden="true"
      >
        {/* Far background leaves — subtle, slow */}
        <LeafA
          className="absolute w-14 h-[70px] animate-[float_7s_ease-in-out_infinite] opacity-20"
          style={{ top: "8%", left: "2%", transform: "rotate(-20deg)" }}
        />
        <LeafB
          className="absolute w-10 h-[54px] animate-[float_9s_ease-in-out_1.5s_infinite] opacity-15"
          style={{ top: "72%", left: "1%", transform: "rotate(12deg)" }}
        />
        <LeafC
          className="absolute w-8 h-[44px] animate-[float_6s_ease-in-out_0.8s_infinite] opacity-20"
          style={{ top: "50%", right: "1%", transform: "rotate(25deg)" }}
        />
        <LeafA
          className="absolute w-16 h-[80px] animate-[float_11s_ease-in-out_2s_infinite] opacity-10"
          style={{ bottom: "15%", right: "3%", transform: "rotate(-35deg)" }}
        />

        {/* Mid-ground leaves — moderate speed */}
        <LeafB
          className="absolute w-9 h-[48px] animate-[float_5s_ease-in-out_0.4s_infinite] opacity-25"
          style={{ top: "18%", left: "12%", transform: "rotate(15deg)" }}
        />
        <LeafC
          className="absolute w-7 h-[38px] animate-[float_6.5s_ease-in-out_1.8s_infinite] opacity-25"
          style={{ top: "78%", left: "22%", transform: "rotate(-10deg)" }}
        />
        <LeafA
          className="absolute w-10 h-[52px] animate-[float_7.5s_ease-in-out_0.6s_infinite] opacity-20"
          style={{ top: "35%", right: "12%", transform: "rotate(30deg)" }}
        />
        <LeafB
          className="absolute w-8 h-[44px] animate-[float_5.5s_ease-in-out_2.4s_infinite] opacity-22"
          style={{ bottom: "22%", right: "18%", transform: "rotate(-22deg)" }}
        />

        {/* Foreground accent leaves — faster, more visible */}
        <LeafC
          className="absolute w-6 h-[32px] animate-[float_4s_ease-in-out_1s_infinite] opacity-30"
          style={{ top: "14%", left: "30%", transform: "rotate(8deg)" }}
        />
        <LeafA
          className="absolute w-8 h-[42px] animate-[float_4.5s_ease-in-out_3s_infinite] opacity-28"
          style={{ bottom: "28%", left: "38%", transform: "rotate(-18deg)" }}
        />
        <LeafB
          className="absolute w-7 h-[38px] animate-[float_5s_ease-in-out_2.2s_infinite] opacity-25"
          style={{ top: "62%", right: "28%", transform: "rotate(20deg)" }}
        />
      </div>

      {/* ── Main content grid ────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center min-h-[82vh]">
          {/* LEFT: Text content */}
          <div className="flex flex-col items-start justify-center space-y-7 py-10 lg:py-0">
            {/* Brand label pill */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/25 rounded-full px-5 py-2 text-sm font-body font-semibold tracking-wide">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M10 2C7 2 2 5 2 10C2 13 4 15.5 7 17C7 17 8 14 10 13C12 14 13 17 13 17C16 15.5 18 13 18 10C18 5 13 2 10 2Z" />
                </svg>
                Ancient Wisdom · Modern Wellness
              </span>
            </motion.div>

            {/* Display heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl xl:text-7xl font-display font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Embrace Natural{" "}
              <span className="text-primary relative">
                Ayurvedic
                {/* Underline flourish */}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 320 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10C50 4 120 2 180 6C240 10 290 8 316 6"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-primary/40"
                  />
                </svg>
              </span>{" "}
              <span className="block mt-1">Healing</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg font-body text-muted-foreground leading-relaxed max-w-[520px]"
            >
              Rooted in ancient wisdom, crafted for modern wellness. Experience
              the transformative power of Ayurveda — pure, potent, and naturally
              balanced.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
              data-ocid="hero-ctas"
            >
              <Button
                variant="hero"
                size="lg"
                data-ocid="hero-shop-now"
                onClick={() => scrollTo("products")}
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="hero-outline"
                size="lg"
                data-ocid="hero-explore"
                onClick={() => scrollTo("categories")}
              >
                Explore Products
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <TrustBadge
                icon={<ShieldCheck className="w-4 h-4" />}
                label="AYUSH Certified"
              />
              <TrustBadge
                icon={<FlaskConical className="w-4 h-4" />}
                label="Lab Tested"
              />
              <TrustBadge
                icon={<Award className="w-4 h-4" />}
                label="100% Natural"
              />
            </motion.div>
          </div>

          {/* RIGHT: Hero image + floating elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center justify-center relative py-10 lg:py-0"
          >
            {/* Decorative ring halos */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[340px] h-[340px] md:w-[440px] md:h-[440px] xl:w-[520px] xl:h-[520px] rounded-full border border-primary/12 animate-[spin_35s_linear_infinite]" />
              <div className="absolute w-[300px] h-[300px] md:w-[390px] md:h-[390px] xl:w-[460px] xl:h-[460px] rounded-full border border-primary/8" />
            </div>

            {/* Glow behind the image */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

            {/* Main circular herbal bowl image */}
            <div className="relative animate-[float_6s_ease-in-out_infinite]">
              <div className="relative w-72 h-72 md:w-[380px] md:h-[380px] xl:w-[420px] xl:h-[420px] rounded-full overflow-hidden shadow-elevated border-[5px] border-card">
                {/* Inner glow overlay */}
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-primary/10 z-10 pointer-events-none" />
                <img
                  src="https://images.unsplash.com/photo-1607004468138-e7e23ea26947?w=600&q=80"
                  alt="Ayurvedic herbal bowl with medicinal plants, leaves, and oils"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              {/* Orbiting leaf accents */}
              <div
                className="absolute -top-5 -left-5 text-primary animate-[float_4s_ease-in-out_0.3s_infinite]"
                aria-hidden="true"
              >
                <LeafA
                  className="w-10 h-[52px] opacity-70"
                  style={{ transform: "rotate(-30deg)" }}
                />
              </div>
              <div
                className="absolute top-8 -right-6 text-primary animate-[float_5s_ease-in-out_1.1s_infinite]"
                aria-hidden="true"
              >
                <LeafB
                  className="w-9 h-[48px] opacity-60"
                  style={{ transform: "rotate(20deg)" }}
                />
              </div>
              <div
                className="absolute -bottom-4 right-4 text-primary animate-[float_6s_ease-in-out_2s_infinite]"
                aria-hidden="true"
              >
                <LeafC
                  className="w-8 h-[42px] opacity-55"
                  style={{ transform: "rotate(-12deg)" }}
                />
              </div>
              <div
                className="absolute -bottom-6 -left-8 text-primary animate-[float_4.5s_ease-in-out_0.7s_infinite]"
                aria-hidden="true"
              >
                <LeafA
                  className="w-7 h-[36px] opacity-50"
                  style={{ transform: "rotate(25deg)" }}
                />
              </div>
            </div>

            {/* Stat float cards */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute -bottom-2 left-2 md:left-0"
            >
              <StatCard value="50K+" label="Happy Customers" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.05, duration: 0.5 }}
              className="absolute -top-2 right-0 md:right-0"
            >
              <StatCard value="100+" label="Herbs & Plants" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.45 }}
              className="absolute bottom-16 -right-2 md:-right-4"
            >
              <StatCard value="5000" label="Years of Wisdom" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom wave separator ────────────────────────────────────────── */}
      <WaveSeparator />
    </section>
  );
}
