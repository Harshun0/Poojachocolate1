import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Instagram, Facebook, Search, ShoppingBag, Menu } from "lucide-react";
import prodPralines from "@/assets/product-pralines.jpg";
import prodCocoa from "@/assets/product-cocoa.jpg";
import prodCake from "@/assets/product-cake.jpg";
import prodTruffles from "@/assets/product-truffles.jpg";
import contactFlat from "@/assets/contact-flatlay.jpg";

const heroSideVideo =
  "https://res.cloudinary.com/drvug594q/video/upload/v1784812662/Chocolate_syrup_pouring_onto_cho__202607231825-Picsart-BackgroundRemover_v0j47h.webm";
const aboutChocVideo =
  "https://res.cloudinary.com/drvug594q/video/upload/v1784816541/Chocolate_thrown_on_screen_bursting_202607231951_gujnvv.mp4";
const heroMainVideo =
  "https://res.cloudinary.com/drvug594q/video/upload/v1784839584/Chocolate_pouring_into_mug_1080p_202607240214_lup1we.mp4";
const founderVideo =
  "https://res.cloudinary.com/drvug594q/video/upload/v1784839549/Chef_pouring_melted_chocolate_202607240215_fnzuyy.mp4";

export const Route = createFileRoute("/")({
  component: Index,
});

const products = [
  { name: "Finest Pralines", tag: "Signature Box", img: prodPralines },
  { name: "100% Chocolate", tag: "Single Origin", img: prodCocoa },
  { name: "Chocolate Cakes", tag: "Patisserie", img: prodCake },
  { name: "Truffles & Caramels", tag: "Handcrafted", img: prodTruffles },
];

function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-6 md:px-10 md:py-8">
        <a href="#" className="font-display text-2xl tracking-tight text-espresso">
          Estiène<span className="text-gold">.</span>
        </a>
        <nav className="hidden items-center gap-9 text-sm font-medium uppercase tracking-[0.14em] text-espresso lg:flex">
          <a href="#home" className="text-gold">Home</a>
          <a href="#about" className="hover:text-gold transition-colors">About</a>
          <a href="#collection" className="hover:text-gold transition-colors">Collection</a>
          <a href="#story" className="hover:text-gold transition-colors">Story</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contacts</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full border border-espresso/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition hover:border-espresso hover:bg-espresso hover:text-cream">
            Get in Touch
          </a>
          <button aria-label="Cart" className="hidden md:grid h-10 w-10 place-items-center rounded-full border border-espresso/15 text-espresso hover:border-gold hover:text-gold transition"><ShoppingBag className="h-4 w-4" /></button>
          <button aria-label="Search" className="hidden md:grid h-10 w-10 place-items-center rounded-full border border-espresso/15 text-espresso hover:border-gold hover:text-gold transition"><Search className="h-4 w-4" /></button>
          <button aria-label="Menu" className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-espresso/15 text-espresso"><Menu className="h-4 w-4" /></button>
        </div>
      </div>
    </header>
  );
}

function AnnouncementBar() {
  return (
    <div className="bg-espresso text-cream text-center text-[11px] tracking-[0.22em] uppercase py-2.5 font-medium">
      Sign up for 20% off your first order.{" "}
      <a href="#contact" className="text-gold ml-2 underline underline-offset-4">Subscribe</a>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative bg-cream overflow-hidden">
      <Nav />
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">

          {/* left small tile */}
          <div className="hidden lg:block lg:col-span-3 relative animate-rise">
            <div data-reveal="left" className="overflow-hidden rounded-3xl aspect-[3/4]">
              <video src={aboutChocVideo} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            </div>
            <p data-reveal="fade" data-reveal-delay="300" className="font-script text-2xl text-cocoa/70 mt-6 rotate-[-6deg] pl-4">
              Chocolate candies with love
            </p>
          </div>

          {/* headline center */}
          <div className="lg:col-span-6 text-center relative animate-rise" style={{ animationDelay: "80ms" }}>
            <div className="mx-auto max-w-2xl">
              <div data-reveal="fade" className="mb-6 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.32em] text-cocoa/70">
                <span className="h-px w-8 bg-cocoa/40" />
                Maison de Chocolat · Est. 1974
                <span className="h-px w-8 bg-cocoa/40" />
              </div>
              <h1 data-reveal="up" data-reveal-delay="100" className="font-display text-[52px] leading-[0.95] md:text-[86px] md:leading-[0.92] text-espresso">
                Exclusive
                <br />
                <span className="italic font-normal">Chocolate</span> <span className="text-gold">&amp;</span>
                <br />
                Sweeties
              </h1>
              <p data-reveal="up" data-reveal-delay="200" className="mt-8 mx-auto max-w-md text-[15px] leading-relaxed text-body">
                Small-batch confections from single-origin cocoa, tempered by hand
                in our Antwerp atelier. Slow, sensory, obsessively crafted.
              </p>
              <div data-reveal="up" data-reveal-delay="300" className="mt-10 flex items-center justify-center gap-4 flex-wrap">
                <a href="#collection" className="group inline-flex items-center gap-3 rounded-full bg-espresso px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-cream transition hover:bg-cocoa hover:shadow-[0_20px_50px_-20px_rgba(43,24,16,0.6)]">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </a>
                <a href="#story" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-espresso border-b border-espresso/30 pb-1 hover:border-gold hover:text-gold transition">
                  Watch the story
                </a>
              </div>
            </div>
          </div>

          {/* right tile */}
          <div className="lg:col-span-3 relative animate-rise" style={{ animationDelay: "160ms" }}>
            <div data-reveal="right" className="overflow-hidden rounded-3xl aspect-[3/4]">
              <video src={heroSideVideo} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            </div>
            <div className="hidden lg:block absolute -bottom-8 -left-10 h-20 w-20 rounded-full bg-gold-soft/40 blur-2xl" />
          </div>
        </div>

        {/* Full-bleed hero bottom row */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div data-reveal="scale" className="md:col-span-8 overflow-hidden rounded-3xl aspect-[16/10] relative">
            <video src={heroMainVideo} autoPlay loop muted playsInline className="h-full w-full object-cover" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <p className="font-script text-2xl md:text-3xl text-cream drop-shadow-lg">— une petite indulgence</p>
              <span className="hidden md:inline-flex text-[11px] uppercase tracking-[0.24em] text-cream/90">N°01 · Chocolat Chaud</span>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-6">
            <div data-reveal="right" data-reveal-delay="100" className="rounded-3xl bg-blush p-8 flex flex-col justify-between">
              <span className="text-[11px] uppercase tracking-[0.24em] text-cocoa">Since 1974</span>
              <div>
                <p className="font-display text-5xl text-espresso">27</p>
                <p className="text-sm text-body mt-2">Awards for craftsmanship across three continents.</p>
              </div>
            </div>
            <div data-reveal="right" data-reveal-delay="200" className="rounded-3xl bg-espresso p-8 text-cream flex flex-col justify-between">
              <span className="text-[11px] uppercase tracking-[0.24em] text-gold">Cacao</span>
              <div>
                <p className="font-display text-5xl">72%</p>
                <p className="text-sm text-cream/70 mt-2">Ecuadorian Nacional cocoa in our signature dark bar.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-cream-deep py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

        {/* video block */}
        <div data-reveal="left" className="lg:col-span-6 relative">
          <div className="overflow-hidden rounded-3xl">
            <video src={aboutChocVideo} autoPlay loop muted playsInline className="w-full h-auto" style={{ aspectRatio: "unset" }} />
          </div>
          <div data-reveal="scale" data-reveal-delay="300" className="absolute -bottom-6 -right-6 hidden md:block bg-cream rounded-2xl px-6 py-5 shadow-[0_20px_60px_-30px_rgba(43,24,16,0.35)]">
            <p className="font-script text-2xl text-gold">handmade</p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-espresso mt-1">every single piece</p>
          </div>
        </div>

        {/* text block */}
        <div className="lg:col-span-6 lg:pl-8">
          <div data-reveal="up" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
            <span className="h-px w-10 bg-gold/60" />
            About our company
          </div>
          <h2 data-reveal="up" data-reveal-delay="100" className="font-display text-4xl md:text-6xl leading-[1.02] text-espresso">
            We create
            <br />
            <span className="italic font-normal">incredibly tasty</span>
            <br />
            chocolate
          </h2>
          <p data-reveal="up" data-reveal-delay="200" className="mt-8 max-w-lg text-[15px] leading-relaxed text-body">
            Our mission is to make every ceremony feel like a private tasting. From
            bean selection in Ghana and Ecuador to the final gold-leaf finish, each
            step happens under one roof — and under obsessive attention.
          </p>
          <div data-reveal="up" data-reveal-delay="300" className="mt-10 flex items-end gap-8">
            <div>
              <p className="font-script text-3xl text-cocoa leading-none">Anna J. Peterson</p>
              <p className="text-[11px] uppercase tracking-[0.28em] text-espresso mt-3">Founder of Company</p>
            </div>
            <a href="#story" className="ml-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-espresso hover:text-gold transition">
              Our journey <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MarqueeStrip() {
  const text = "Exclusive Chocolate · Maison Estiène · Since 1974 · ";
  return (
    <div className="bg-cream overflow-hidden py-10 border-y border-espresso/10">
      <div className="flex whitespace-nowrap animate-marquee font-display italic text-espresso/15 text-[110px] leading-none">
        <span className="pr-12">{text.repeat(4)}</span>
        <span className="pr-12">{text.repeat(4)}</span>
      </div>
    </div>
  );
}

function Collection() {
  return (
    <section id="collection" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">

        {/* heading row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div data-reveal="left" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold mb-5">
              <span className="h-px w-10 bg-gold/60" />
              The Collection
            </div>
            <h2 data-reveal="left" data-reveal-delay="100" className="font-display text-4xl md:text-6xl text-espresso max-w-xl leading-[1.05]">
              Little pieces of <span className="italic">joy</span>, made to share.
            </h2>
          </div>
          <a data-reveal="right" href="#" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-espresso border-b border-espresso/30 pb-1 hover:text-gold hover:border-gold transition self-start md:self-end">
            View full menu <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* product grid — each card staggers in */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <a
              key={p.name}
              href="#"
              data-reveal="up"
              data-reveal-delay={String((i + 1) * 100) as "100" | "200" | "300" | "400"}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-blush">
                <img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-5 left-5 text-[10px] uppercase tracking-[0.24em] text-cream bg-espresso/70 backdrop-blur-sm rounded-full px-3 py-1.5">
                  N°0{i + 1}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-cocoa/70 mb-1">{p.tag}</p>
                  <h3 className="font-display text-2xl text-espresso group-hover:text-gold transition-colors">{p.name}</h3>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-espresso/20 text-espresso group-hover:bg-espresso group-hover:text-cream group-hover:border-espresso transition">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* dots */}
        <div data-reveal="fade" data-reveal-delay="400" className="mt-14 flex items-center justify-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all ${i === 0 ? "w-8 bg-espresso" : "w-1.5 bg-espresso/25"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="relative bg-espresso text-cream py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* text side */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div data-reveal="left" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold mb-6">
            <span className="h-px w-10 bg-gold/60" />
            Why our company
          </div>
          <h2 data-reveal="left" data-reveal-delay="100" className="font-display text-4xl md:text-6xl leading-[1.02] text-cream">
            How a sweet
            <br />
            <span className="italic text-gold-soft">fairy world</span>
            <br />
            is created
          </h2>
          <p data-reveal="left" data-reveal-delay="200" className="mt-8 text-[15px] leading-relaxed text-cream/70 max-w-md">
            Fifty years of temperature charts, hand-selected pods, and copper cauldrons.
            Master chocolatier Jean-Luc still walks the floor at 5am. Every praline is a
            small ceremony — never a product.
          </p>
          <div data-reveal="up" data-reveal-delay="300" className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "50", l: "Years of craft" },
              { n: "12", l: "Master chocolatiers" },
              { n: "38", l: "Signature recipes" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-4xl text-cream">{s.n}</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cream/50 mt-2">{s.l}</p>
              </div>
            ))}
          </div>
          <a data-reveal="up" data-reveal-delay="400" href="#collection" className="mt-10 inline-flex items-center gap-3 rounded-full border border-gold/60 text-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.24em] hover:bg-gold hover:text-espresso transition">
            Explore the atelier
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* video side */}
        <div data-reveal="right" className="lg:col-span-7 order-1 lg:order-2 relative">
          <div className="overflow-hidden rounded-3xl aspect-[16/11]">
            <video src={founderVideo} autoPlay loop muted playsInline className="h-full w-full object-cover" />
          </div>
          <p data-reveal="fade" data-reveal-delay="200" className="font-script text-3xl text-gold-soft absolute -top-6 -left-4 md:-left-10 rotate-[-4deg]">
            Delicious chocolate...
          </p>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="bg-blush py-24 md:py-32">
      <div className="mx-auto max-w-[1000px] px-6 md:px-10 text-center">
        <p data-reveal="fade" className="font-script text-3xl text-gold mb-8">— a moment worth savoring</p>
        <p data-reveal="up" data-reveal-delay="100" className="font-display text-3xl md:text-5xl leading-[1.15] text-espresso italic">
          &ldquo;Each bite feels like a small, deliberate ceremony —
          the kind of chocolate that reminds you why the classics
          were called classics.&rdquo;
        </p>
        <div data-reveal="up" data-reveal-delay="200" className="mt-12 flex items-center justify-center gap-4">
          <div className="h-14 w-14 rounded-full bg-espresso/80 grid place-items-center text-cream font-display text-lg">CV</div>
          <div className="text-left">
            <p className="font-medium text-espresso">Camille Vaillant</p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-cocoa/70">Le Figaro Gastronomie</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative bg-cream">
      <div className="relative h-[520px] md:h-[620px] overflow-hidden">
        <img src={contactFlat} alt="Chocolate flat lay with dried flowers" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-cream/10 to-cream/60" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="text-center max-w-2xl">
            <p data-reveal="fade" className="text-[11px] uppercase tracking-[0.32em] text-espresso mb-5">Visit Us Today</p>
            <h2 data-reveal="up" data-reveal-delay="100" className="font-display text-5xl md:text-7xl text-espresso">
              Contact<span className="font-script text-gold italic ml-3">us</span>
            </h2>
            <p data-reveal="up" data-reveal-delay="200" className="mt-6 text-espresso/80">Friedrichstrasse 123, 10117 Berlin, Germany</p>
            <a data-reveal="fade" data-reveal-delay="300" href="mailto:hello@estiene.co" className="text-cocoa underline underline-offset-4">hello@estiene.co</a>
          </div>
        </div>
      </div>

      <div className="bg-espresso text-cream">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div data-reveal="up" className="md:col-span-2">
            <p className="font-display text-3xl">Estiène<span className="text-gold">.</span></p>
            <p className="mt-4 max-w-sm text-sm text-cream/60 leading-relaxed">
              Maison de chocolat — handcrafted confections, single-origin cocoa,
              and slow, sensory craft since 1974.
            </p>
            <form className="mt-8 flex max-w-md rounded-full border border-cream/20 p-1.5">
              <input type="email" placeholder="Your email for 20% off" className="flex-1 bg-transparent px-5 py-2 text-sm placeholder:text-cream/40 outline-none" />
              <button className="rounded-full bg-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-espresso hover:bg-gold-soft transition">Subscribe</button>
            </form>
          </div>
          <div data-reveal="up" data-reveal-delay="100">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-5">Explore</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><a href="#collection" className="hover:text-gold transition">Collection</a></li>
              <li><a href="#story" className="hover:text-gold transition">Our Story</a></li>
              <li><a href="#about" className="hover:text-gold transition">Atelier</a></li>
              <li><a href="#contact" className="hover:text-gold transition">Visit</a></li>
            </ul>
          </div>
          <div data-reveal="up" data-reveal-delay="200">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-5">Follow</p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 hover:border-gold hover:text-gold transition"><Instagram className="h-4 w-4" /></a>
              <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 hover:border-gold hover:text-gold transition"><Facebook className="h-4 w-4" /></a>
            </div>
            <p className="mt-8 text-xs text-cream/40">© 2026 Maison Estiène.<br />All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-cream text-body">
      <AnnouncementBar />
      <Hero />
      <About />
      <MarqueeStrip />
      <Collection />
      <Story />
      <Testimonial />
      <Contact />
    </main>
  );
}
