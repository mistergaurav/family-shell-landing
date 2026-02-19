import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Camera,
  TreePine,
  UtensilsCrossed,
  ScrollText,
  Heart,
  FolderLock,
  ChevronDown,
  Play,
  Star,
  Check,
  Menu,
  X,
  ArrowRight,
  Clock,
  Users,
  Shield,
  MessageCircle,
  CalendarDays,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Send,
  Mail,
  Globe,
  UserPlus,
  Upload,
} from "lucide-react";
import {
  SiTwitter,
  SiInstagram,
  SiFacebook,
  SiLinkedin,
  SiGoogleplay,
  SiApple,
} from "react-icons/si";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import useEmblaCarousel from "embla-carousel-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 sm:h-20">
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-2 flex-shrink-0"
            data-testid="link-logo"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
              <span className="text-white font-bold text-sm">FS</span>
            </div>
            <span
              className={`font-bold text-lg tracking-tight transition-colors ${
                scrolled ? "text-[#1E293B]" : "text-white"
              }`}
            >
              Family Shell
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  scrolled
                    ? "text-[#475569] hover:text-[#4F46E5]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              data-testid="button-download-nav"
              className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-none text-white shadow-lg shadow-indigo-500/25"
              onClick={() => scrollTo("#download")}
            >
              Download App
            </Button>
          </div>

          <button
            data-testid="button-mobile-menu"
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className={`w-6 h-6 ${scrolled ? "text-[#1E293B]" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${scrolled ? "text-[#1E293B]" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-gray-100 shadow-lg"
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left px-4 py-3 text-[#475569] hover:text-[#4F46E5] hover:bg-gray-50 rounded-md text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2">
              <Button
                className="w-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-none text-white"
                onClick={() => scrollTo("#download")}
              >
                Download App
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1E293B 0%, #334155 50%, #475569 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-[15%] w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(8,145,178,0.12) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] right-[30%] w-48 h-48 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8">
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">FS</span>
              </span>
              <span className="text-white/90 text-sm font-medium">
                Where Memories Become Legacy
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-tight tracking-tight mb-6">
              Your Family's Digital Legacy{" "}
              <span className="bg-gradient-to-r from-[#818CF8] to-[#A78BFA] bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>

            <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl">
              Preserve precious memories, build family trees, share recipes &
              traditions, and stay connected across generations — all in one
              beautiful app.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                data-testid="button-get-started"
                className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-none text-white shadow-xl shadow-indigo-500/30 text-base px-8"
                size="lg"
                onClick={() =>
                  document.querySelector("#download")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                data-testid="button-watch-demo"
                variant="outline"
                size="lg"
                className="border-white/20 text-white bg-white/5 backdrop-blur-sm text-base"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </div>

            <p className="text-white/50 text-sm flex items-center gap-2">
              <Users className="w-4 h-4" />
              Join 10,000+ families worldwide
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -inset-8 bg-gradient-to-br from-[#4F46E5]/20 to-[#7C3AED]/20 rounded-[3rem] blur-2xl" />
              <div className="relative w-[280px] rounded-[2.5rem] overflow-hidden border-[6px] border-white/10 shadow-2xl shadow-black/30">
                <img
                  src="/images/hero-mockup.png"
                  alt="Family Shell App"
                  className="w-full"
                  loading="eager"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-white/40" />
      </motion.div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: 10000, suffix: "+", label: "Families" },
    { value: 1000000, suffix: "+", label: "Memories Preserved" },
    { value: 50, suffix: "+", label: "Countries" },
    { value: 4.9, suffix: "", label: "App Rating", isDecimal: true },
  ];

  return (
    <section className="relative -mt-1 bg-[#F8FAFC] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-[#4F46E5] mb-1">
                  {stat.isDecimal ? (
                    <span>4.9<Star className="w-5 h-5 inline ml-1 text-amber-400 fill-amber-400" /></span>
                  ) : (
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <div className="text-sm text-[#475569] font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Camera,
    title: "Memories & Albums",
    description:
      "Store and share photos, videos, and precious moments with your family. Rich media support with smart organization.",
    color: "#4F46E5",
  },
  {
    icon: TreePine,
    title: "Family Genealogy",
    description:
      "Build and explore your interactive family tree across generations. Discover connections and preserve your lineage.",
    color: "#059669",
  },
  {
    icon: UtensilsCrossed,
    title: "Family Recipes",
    description:
      "Preserve and share treasured family recipes passed down through generations. Never lose grandma's secret recipe.",
    color: "#EA580C",
  },
  {
    icon: ScrollText,
    title: "Legacy Letters",
    description:
      "Write heartfelt letters to future generations. Schedule messages for birthdays, milestones, and special moments.",
    color: "#7C3AED",
  },
  {
    icon: Heart,
    title: "Health Records",
    description:
      "Securely store and manage family health information. Track hereditary conditions and medical history.",
    color: "#DC2626",
  },
  {
    icon: FolderLock,
    title: "Document Vault",
    description:
      "Keep important family documents safe, organized, and accessible. Birth certificates, wills, and more.",
    color: "#0891B2",
  },
];

const extraFeatures = [
  "Family Timeline",
  "Traditions & Milestones",
  "Direct Messaging",
  "Family Hubs",
  "Parental Controls",
  "Scheduled Posts",
  "Communities",
  "Reminders",
  "Stories",
];

function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Everything Your Family Needs
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-[#475569] max-w-2xl mx-auto"
          >
            A comprehensive platform to preserve, share, and celebrate your
            family heritage
          </motion.p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="h-full group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-gray-100 bg-white">
                  <CardContent className="p-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${feat.color}10` }}
                    >
                      <feat.icon
                        className="w-6 h-6"
                        style={{ color: feat.color }}
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E293B] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      {feat.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-12">
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-3"
          >
            {extraFeatures.map((feat) => (
              <span
                key={feat}
                className="px-4 py-2 text-sm font-medium text-[#475569] bg-[#F1F5F9] rounded-full border border-gray-200"
              >
                {feat}
              </span>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up free and set up your family profile in seconds",
  },
  {
    icon: Users,
    title: "Invite Family",
    description: "Add family members and build your private family circle",
  },
  {
    icon: Upload,
    title: "Start Preserving",
    description: "Upload memories, build your tree, and write legacy letters",
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Get Started in Minutes
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-[#475569]"
          >
            Three simple steps to preserve your family&apos;s legacy
          </motion.p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-[#4F46E5]/20 via-[#7C3AED]/30 to-[#4F46E5]/20" />

            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="text-center relative"
              >
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#4F46E5] flex items-center justify-center text-xs font-bold text-[#4F46E5]">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#1E293B] mb-2">
                  {step.title}
                </h3>
                <p className="text-[#475569] text-sm max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const screenshots = [
  { src: "/images/hero-mockup.png", label: "Home Dashboard" },
  { src: "/images/screenshot-family-tree.png", label: "Family Tree" },
  { src: "/images/screenshot-memories.png", label: "Memories Gallery" },
  { src: "/images/screenshot-recipes.png", label: "Recipe Detail" },
  { src: "/images/screenshot-chat.png", label: "Direct Messages" },
];

function ScreenshotsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Beautiful on Every Device
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#475569]">
            Experience Family Shell across all your devices
          </motion.p>
        </AnimatedSection>

        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-4">
              {screenshots.map((ss, i) => (
                <div
                  key={i}
                  className="flex-[0_0_60%] sm:flex-[0_0_40%] lg:flex-[0_0_25%] min-w-0 px-2"
                >
                  <div
                    className={`transition-all duration-300 ${
                      selectedIndex === i
                        ? "scale-105 opacity-100"
                        : "scale-95 opacity-60"
                    }`}
                  >
                    <div className="rounded-[1.5rem] overflow-hidden border-[4px] border-gray-200 shadow-xl bg-gray-100">
                      <img
                        src={ss.src}
                        alt={ss.label}
                        className="w-full aspect-[9/16] object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-center text-sm font-medium text-[#475569] mt-4">
                      {ss.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              data-testid="button-carousel-prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex gap-2">
              {screenshots.map((_, i) => (
                <button
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedIndex === i
                      ? "bg-[#4F46E5] w-6"
                      : "bg-gray-300"
                  }`}
                  onClick={() => emblaApi?.scrollTo(i)}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              data-testid="button-carousel-next"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "Family Shell has transformed how we keep our family history alive. My kids love scrolling through old photos with their grandparents!",
    name: "Sarah M.",
    role: "Mother of 3",
    initials: "SM",
    gradient: "from-[#4F46E5] to-[#7C3AED]",
  },
  {
    quote:
      "The family tree feature is incredible. I discovered relatives I never knew about and connected with cousins across the globe.",
    name: "James K.",
    role: "Genealogy Enthusiast",
    initials: "JK",
    gradient: "from-[#059669] to-[#0891B2]",
  },
  {
    quote:
      "Finally, all our family recipes in one place! No more yellowed recipe cards getting lost. Our traditions are safe forever.",
    name: "Maria L.",
    role: "Grandmother",
    initials: "ML",
    gradient: "from-[#EA580C] to-[#DB2777]",
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Loved by Families Worldwide
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#475569]">
            See what families are saying about Family Shell
          </motion.p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="h-full border-gray-100 bg-white relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#4F46E5] to-[#7C3AED] rounded-l-xl" />
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-[#475569] italic leading-relaxed mb-6 text-sm">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-semibold`}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-[#1E293B] text-sm">
                          {t.name}
                        </p>
                        <p className="text-[#475569] text-xs">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "Up to 500 memories",
      "Basic family tree",
      "5 family recipes",
      "1 GB storage",
      "Community support",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$9.99",
    period: "/month",
    description: "Everything for your family",
    features: [
      "Unlimited memories",
      "Advanced family tree",
      "Unlimited recipes",
      "50 GB storage",
      "Legacy letters",
      "Health records",
      "Document vault",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Family Plan",
    price: "$14.99",
    period: "/month",
    description: "Premium for the whole family",
    features: [
      "Everything in Premium",
      "Up to 6 family members",
      "200 GB shared storage",
      "Family hubs",
      "Parental controls",
      "Dedicated support",
    ],
    highlighted: false,
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Simple, Family-Friendly Pricing
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#475569]">
            Choose the plan that fits your family
          </motion.p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {plans.map((plan, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div
                  className={`relative rounded-xl border p-1 ${
                    plan.highlighted
                      ? "bg-gradient-to-b from-[#4F46E5] to-[#7C3AED] shadow-xl shadow-indigo-500/20"
                      : "border-transparent"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <Card
                    className={`h-full ${
                      plan.highlighted ? "border-none shadow-none" : "border-gray-100"
                    } bg-white`}
                  >
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-[#1E293B] mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-[#475569] text-sm mb-4">
                        {plan.description}
                      </p>
                      <div className="flex items-baseline gap-1 mb-6">
                        <span className="text-4xl font-bold text-[#1E293B]">
                          {plan.price}
                        </span>
                        <span className="text-[#475569] text-sm">
                          {plan.period}
                        </span>
                      </div>
                      <Button
                        data-testid={`button-pricing-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className={`w-full mb-6 ${
                          plan.highlighted
                            ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-none text-white shadow-lg shadow-indigo-500/25"
                            : ""
                        }`}
                        variant={plan.highlighted ? "default" : "outline"}
                      >
                        {plan.price === "$0" ? "Get Started" : "Start Free Trial"}
                      </Button>
                      <ul className="space-y-3">
                        {plan.features.map((feat, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3 text-sm text-[#475569]"
                          >
                            <Check
                              className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0"
                            />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="download"
      className="relative py-20 sm:py-28 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5"
        />
        <motion.div
          animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/5"
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4"
          >
            Start Preserving Your Family&apos;s Legacy Today
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-white/80 mb-10 max-w-2xl mx-auto"
          >
            Available on Android, iOS, and Web. Free to get started.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              data-testid="button-google-play"
              size="lg"
              className="bg-white text-[#1E293B] border-none shadow-xl min-w-[200px]"
            >
              <SiGoogleplay className="w-5 h-5" />
              Google Play
            </Button>
            <Button
              data-testid="button-app-store"
              size="lg"
              className="bg-white text-[#1E293B] border-none shadow-xl min-w-[200px]"
            >
              <SiApple className="w-5 h-5" />
              App Store
            </Button>
            <Button
              data-testid="button-open-web"
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-white/10 backdrop-blur-sm min-w-[200px]"
            >
              <Globe className="w-5 h-5" />
              Open Web App
            </Button>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({ fullName: "", email: "", subject: "", message: "" });
    },
    onError: (err: Error) => {
      toast({
        title: "Failed to send",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.subject || !formData.message) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold text-[#1E293B] tracking-tight mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#475569]">
            Have a question? We&apos;d love to hear from you.
          </motion.p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
            <motion.div variants={fadeInUp} className="lg:col-span-3">
              <Card className="border-gray-100 bg-white">
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
                          Full Name
                        </label>
                        <Input
                          data-testid="input-full-name"
                          placeholder="Your name"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
                          Email Address
                        </label>
                        <Input
                          data-testid="input-email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
                        Subject
                      </label>
                      <Select
                        value={formData.subject}
                        onValueChange={(val) =>
                          setFormData({ ...formData, subject: val })
                        }
                      >
                        <SelectTrigger data-testid="select-subject">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="General Inquiry">
                            General Inquiry
                          </SelectItem>
                          <SelectItem value="Bug Report">Bug Report</SelectItem>
                          <SelectItem value="Feature Request">
                            Feature Request
                          </SelectItem>
                          <SelectItem value="Partnership">Partnership</SelectItem>
                          <SelectItem value="Support">Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
                        Message
                      </label>
                      <Textarea
                        data-testid="input-message"
                        placeholder="Tell us more..."
                        rows={5}
                        className="resize-none"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                      />
                    </div>
                    <Button
                      type="submit"
                      data-testid="button-send-message"
                      className="w-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] border-none text-white shadow-lg shadow-indigo-500/25"
                      disabled={mutation.isPending}
                    >
                      {mutation.isPending ? "Sending..." : "Send Message"}
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:col-span-2 space-y-6">
              <Card className="border-gray-100 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#4F46E5]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-[#4F46E5]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1E293B] text-sm mb-1">
                        Email Us
                      </h4>
                      <p className="text-[#475569] text-sm">
                        support@familyshell.app
                      </p>
                      <p className="text-[#475569] text-sm">
                        privacy@familyshell.app
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#059669]/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 text-[#059669]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1E293B] text-sm mb-1">
                        Website
                      </h4>
                      <p className="text-[#475569] text-sm">familyshell.app</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 bg-white">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-[#1E293B] text-sm mb-3">
                    Follow Us
                  </h4>
                  <div className="flex gap-3">
                    {[
                      { icon: SiTwitter, label: "Twitter" },
                      { icon: SiInstagram, label: "Instagram" },
                      { icon: SiFacebook, label: "Facebook" },
                      { icon: SiLinkedin, label: "LinkedIn" },
                    ].map((s) => (
                      <button
                        key={s.label}
                        data-testid={`link-social-${s.label.toLowerCase()}`}
                        className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center text-[#475569] hover:text-[#4F46E5] hover:bg-[#4F46E5]/10 transition-colors"
                        aria-label={s.label}
                      >
                        <s.icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    {
      title: "Product",
      links: ["Features", "Pricing", "Download", "Updates"],
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Contact"],
    },
    {
      title: "Legal",
      links: ["Terms of Service", "Privacy Policy", "GDPR", "Cookies"],
    },
  ];

  return (
    <footer className="bg-[#1E293B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <span className="text-white font-bold text-sm">FS</span>
              </div>
              <span className="font-bold text-lg">Family Shell</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Where Memories Become Legacy. Helping families preserve and share
              their precious moments for generations to come.
            </p>
            <div className="flex gap-3">
              {[SiTwitter, SiInstagram, SiFacebook, SiLinkedin].map(
                (Icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                )
              )}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2026 Family Shell. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Made with{" "}
            <Heart className="w-3 h-3 inline text-red-400 fill-red-400" />{" "}
            for families everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ scrollBehavior: "smooth" }}>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ScreenshotsSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}
