const { useState, useEffect } = React;

/* ==== Data ==== */

const PRODUCTS = [
  {
    id: 1,
    name: "HI-TECH Fabricated Bench Vice – Heavy Duty",
    code: "HT-FV-100",
    jawWidth: "100 mm",
    bodyMaterial: "Fabricated Steel Body",
    jawMaterial: "Hardened Serrated Jaws",
    finish: "Industrial Powder-Coat",
    madeIn: "Made in India",
    sizes: ["100", "125", "150", "175"],
    leadTime: "5–7 working days",
  },
  {
    id: 2,
    name: "HI-TECH Swivel Base Fabricated Vice",
    code: "HT-FV-125S",
    jawWidth: "125 mm",
    bodyMaterial: "Fabricated Steel, Swivel Base",
    jawMaterial: "Alloy Steel, Hardened",
    finish: "Corrosion-resistant Coating",
    madeIn: "Made in India",
    sizes: ["100", "125", "150"],
    leadTime: "7–10 working days",
  },
  {
    id: 3,
    name: "HI-TECH Precision Fabricated Vice",
    code: "HT-FV-150P",
    jawWidth: "150 mm",
    bodyMaterial: "Precision-ground Fabricated Steel",
    jawMaterial: "Precision Ground Jaws",
    finish: "Dual Tone Industrial Finish",
    madeIn: "Made in India",
    sizes: ["125", "150", "200"],
    leadTime: "10–14 working days",
  },
];

/* ==== Helper components ==== */

const SectionHead = ({ kicker, title, subtitle }) => (
  <div className="section-head">
    <div className="section-kicker">{kicker}</div>
    <div className="section-title">{title}</div>
    {subtitle && <div className="section-subtitle">{subtitle}</div>}
  </div>
);

/* ==== Navbar ==== */

const Navbar = () => {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="navbar">
      <div className="page-width nav-inner">
        <div className="brand">
          <div className="brand-logo">HT</div>
          <div className="brand-text">
            <span>HI-TECH INTERNATIONAL</span>
            <span>Hand Tools · Fabricated Vices · Since 1994</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#hero" onClick={(e) => (e.preventDefault(), scrollToId("hero"))}>
            Home
          </a>
          <a href="#about" onClick={(e) => (e.preventDefault(), scrollToId("about"))}>
            About
          </a>
          <a
            href="#products"
            onClick={(e) => (e.preventDefault(), scrollToId("products"))}
          >
            Products
          </a>
          <a
            href="#process"
            onClick={(e) => (e.preventDefault(), scrollToId("process"))}
          >
            Capabilities
          </a>
          <a
            href="#contact"
            onClick={(e) => (e.preventDefault(), scrollToId("contact"))}
          >
            Contact
          </a>
        </nav>
        <div className="nav-cta">
          <span>Since 1994</span>
          <button
            className="btn-primary"
            onClick={() => scrollToId("contact")}
          >
            Get a Quote
          </button>
        </div>
      </div>
    </header>
  );
};

/* ==== Hero ==== */

const Hero = () => (
  <section className="section hero reveal" id="hero">
    <div className="page-width hero-grid">
      <div>
        <div className="hero-pill">
          <span></span> HI-TECH INTERNATIONAL · Fabricated Vices
        </div>
        <h1 className="hero-title">
          Precision <span>Hand Tools</span> engineered for{" "}
          <span>industrial duty</span>.
        </h1>
        <p className="hero-subtitle">
          We are a trusted manufacturer of fabricated vices and hand tools since
          1994, founded by{" "}
          <strong>Mr. Deepak Chadha</strong> &amp;{" "}
          <strong>Mr. Sanjay Aggarwal</strong>. Built for machinists, workshops,
          and modern fabrication units that can’t compromise on holding power.
        </p>

        <div className="hero-badges">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            30+ Years of Manufacturing
          </div>
          <div className="hero-badge">Fabricated Steel Vices</div>
          <div className="hero-badge">Batch & OEM Production</div>
        </div>

        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() => {
              const el = document.getElementById("products");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Fabricated Vices
          </button>
          <button
            className="btn-ghost"
            onClick={() => {
              const el = document.getElementById("about");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            About HI-TECH INTERNATIONAL
          </button>
        </div>
        <div className="hero-note">
          <strong>Made in India · Export ready ·</strong> Built to perform in
          high-load environments.
        </div>

        <div className="stats-strip">
          <div className="stat-card">
            <div className="stat-label">Established</div>
            <div className="stat-value">Since 1994</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Installed Vices</div>
            <div className="stat-value">&gt; 25,000</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Batch Capacity</div>
            <div className="stat-value">500+ / Month</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">On-time Delivery</div>
            <div className="stat-value">&gt; 95%</div>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <div className="hero-card-header">
            <div className="hero-card-title">
              <span>Today on the shopfloor</span>
              <span>Fabricated Vice Performance Snapshot</span>
            </div>
            <div className="hero-chip">Hi-Tech International</div>
          </div>
          <div className="hero-card-body">
            <div className="hero-vise-visual">
              <div className="hero-vise-model"></div>
              <div className="hero-vise-jaw"></div>
              <div className="hero-vise-base"></div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-row">
                <span className="hero-metric-label">Clamping Capacity</span>
                <span className="hero-metric-value">Up to 10 Tons</span>
              </div>
              <div className="hero-metric-row">
                <span className="hero-metric-label">Jaw Accuracy</span>
                <span className="hero-metric-value">&lt; 0.05 mm</span>
              </div>
              <div className="hero-metric-row">
                <span className="hero-metric-label">Production Lead Time</span>
                <span className="hero-metric-value">5–14 days*</span>
              </div>
              <div className="hero-metric-pill">
                CNC-ready · Batch production · Custom jaws on request
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ==== About ==== */

const About = () => (
  <section className="section reveal" id="about">
    <div className="page-width about-grid">
      <div>
        <SectionHead
          kicker="About HI-TECH INTERNATIONAL"
          title="Hand Tool manufacturing legacy since 1994."
          subtitle="We specialise in fabricated vices designed for reliable clamping in demanding industrial environments."
        />
        <p className="about-text">
          HI-TECH INTERNATIONAL started as a focused hand tool manufacturing
          unit with a clear vision: build vices that machinists can trust with
          every cut, grind, and setup. Over the years, we have supplied to
          workshops, fabrication units, training institutes, and OEMs.
        </p>
        <p className="about-text">
          Each fabricated vice is designed with real-world loading conditions in
          mind — from jaw parallelism to weld strength and base rigidity. Our
          processes combine heavy-duty fabrication, machining accuracy, and
          strict inspection at every stage of production.
        </p>
        <div className="about-highlight">
          Our focus is simple:{" "}
          <strong>repeatable clamping, long service life, and minimal downtime</strong>{" "}
          for our customers. From single-unit requirements to large batches, we
          scale without compromising on quality.
        </div>
      </div>
      <div>
        <div className="partner-cards">
          <div className="partner-card">
            <div className="partner-name">Mr. Deepak Chadha</div>
            <div className="partner-role">Partner · Production & Design</div>
            <div className="partner-badge">
              30+ years in fabrication & machining
            </div>
          </div>
          <div className="partner-card">
            <div className="partner-name">Mr. Sanjay Aggarwal</div>
            <div className="partner-role">Partner · Operations & Quality</div>
            <div className="partner-badge">
              Quality systems · Client delivery
            </div>
          </div>
        </div>
        <div className="about-highlight" style={{ marginTop: "0.9rem" }}>
          HI-TECH INTERNATIONAL is driven by hands-on founders who understand
          the realities of shopfloor tooling — from fixture challenges to cycle
          time pressures.
        </div>
      </div>
    </div>
  </section>
);

/* ==== Product Card ==== */

const ProductCard = ({ product, onAddToQuote }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const handleAdd = () => {
    if (!selectedSize) return;
    onAddToQuote(product, selectedSize);
  };

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {/* Replace placeholder with your actual product image path */}
        <div className="product-image"></div>
        <div className="product-meta">
          <span className="product-code">{product.code}</span>
          <span className="product-country">{product.madeIn}</span>
        </div>
      </div>
      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-specs">
          <span>Jaw Width: {product.jawWidth}</span>
          <span>Body: {product.bodyMaterial}</span>
          <span>Jaws: {product.jawMaterial}</span>
          <span>Finish: {product.finish}</span>
        </div>
        <div className="product-size-label">Select size (Jaw width in mm)</div>
        <div className="size-options">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={
                "size-pill" + (selectedSize === size ? " active" : "")
              }
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
        <div className="product-footer">
          <div className="lead-time">Lead time: {product.leadTime}</div>
          <button className="btn-primary" onClick={handleAdd}>
            Add to Quote
          </button>
        </div>
      </div>
    </article>
  );
};

/* ==== Quote Panel ==== */

const QuotePanel = ({ items, onClear }) => (
  <aside className="quote-summary">
    <div className="quote-header">
      <div className="quote-title">Quote Summary</div>
      <div className="quote-chip">
        {items.length ? `${items.length} line item(s)` : "No items yet"}
      </div>
    </div>
    {items.length === 0 ? (
      <div className="quote-empty">
        Select a product and size, then click <strong>“Add to Quote”</strong> to
        prepare your enquiry. You can share this list with us via email or
        phone.
      </div>
    ) : (
      <div className="quote-items">
        {items.map((entry) => (
          <div className="quote-item" key={entry.key}>
            <div className="quote-item-main">
              <span className="quote-item-name">{entry.product.name}</span>
              <span className="quote-item-size">
                Size: {entry.size} mm · Code: {entry.product.code}
              </span>
              <span className="quote-item-meta">
                Body: {entry.product.bodyMaterial}
              </span>
            </div>
          </div>
        ))}
      </div>
    )}
    <div className="quote-actions">
      <span>
        Share this summary while contacting us for faster response and accurate
        pricing.
      </span>
      <button
        className="btn-ghost"
        style={{ paddingInline: "0.6rem" }}
        onClick={onClear}
      >
        Clear
      </button>
    </div>
  </aside>
);

/* ==== Products Section ==== */

const Products = ({ quoteItems, onAddToQuote, onClearQuote }) => (
  <section className="section reveal" id="products">
    <div className="page-width products-grid">
      <div>
        <SectionHead
          kicker="Fabricated Vices"
          title="Hand tools engineered for real workshop loads."
          subtitle="Standard models, multiple jaw sizes, and flexible production schedules for your requirement."
        />
        <div className="product-list">
          {PRODUCTS.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToQuote={onAddToQuote}
            />
          ))}
        </div>
      </div>
      <QuotePanel items={quoteItems} onClear={onClearQuote} />
    </div>
  </section>
);

/* ==== Process / Capabilities ==== */

const Process = () => (
  <section className="section reveal" id="process">
    <div className="page-width process-grid">
      <div>
        <SectionHead
          kicker="Manufacturing Process"
          title="From fabricated body to ground jaws — controlled at every stage."
          subtitle="Our process is designed around weld strength, jaw accuracy, and repeatable performance."
        />
        <div className="process-steps">
          <div className="step">
            <div className="step-label">Step · 01</div>
            <div className="step-title">Fabrication & stress relief</div>
            <div className="step-text">
              Heavy-duty steel sections are welded and stress-relieved to avoid
              distortion under load and over time.
            </div>
          </div>
          <div className="step">
            <div className="step-label">Step · 02</div>
            <div className="step-title">Machining & grinding</div>
            <div className="step-text">
              Jaw seating, slide ways, and base surfaces are machined and
              ground for parallelism and alignment.
            </div>
          </div>
          <div className="step">
            <div className="step-label">Step · 03</div>
            <div className="step-title">Assembly & inspection</div>
            <div className="step-text">
              Each vice is assembled, load-tested, and verified for clamping
              force, smooth travel, and jaw accuracy.
            </div>
          </div>
        </div>
        <div className="process-note">
          Custom jaws, mounting patterns, and special finishes can be developed
          against drawings or samples.
        </div>
      </div>
      <div className="process-card">
        <strong>Capabilities at HI-TECH INTERNATIONAL</strong>
        <ul className="process-card-list">
          <li>Fabricated vices from 100 mm to 200 mm jaw widths</li>
          <li>Batch production for OEMs and machine builders</li>
          <li>Special jaws for profiles, pipes, and components</li>
          <li>Fixture-style vices for CNC & VMC setups</li>
          <li>Support for repeat orders & long-term partners</li>
        </ul>
      </div>
    </div>
  </section>
);

/* ==== Contact ==== */

const Contact = () => (
  <section className="section reveal" id="contact">
    <div className="page-width contact-grid">
      <div className="contact-card">
        <SectionHead
          kicker="Contact & Enquiries"
          title="Share your requirement. We will respond with specifications & pricing."
        />
        <div className="contact-row">
          <div className="contact-label">Email</div>
          <div className="contact-value">info@hitech-international.tools</div>
        </div>
        <div className="contact-row">
          <div className="contact-label">Phone</div>
          <div className="contact-value">+91-XXXXXXXXXX</div>
        </div>
        <div className="contact-row">
          <div className="contact-label">Location</div>
          <div className="contact-value">
            HI-TECH INTERNATIONAL, Industrial Area, (Update your city / state)
          </div>
        </div>
        <div className="contact-row">
          <div className="contact-label">How to enquire</div>
          <div className="contact-value">
            Choose product & size in the <strong>Quote Summary</strong>, then
            share list via email or WhatsApp for a precise quotation.
          </div>
        </div>
      </div>
      <div className="schedule-card">
        <div className="section-title" style={{ marginBottom: "0.25rem" }}>
          Working hours
        </div>
        <div className="section-subtitle">
          Typical response within 1 working day during shop timings.
        </div>
        <div className="schedule-rows">
          <div className="schedule-row">
            <span className="schedule-day">Monday – Friday</span>
            <span className="schedule-time">09:30 AM – 06:30 PM</span>
          </div>
          <div className="schedule-row">
            <span className="schedule-day">Saturday</span>
            <span className="schedule-time">09:30 AM – 02:00 PM</span>
          </div>
          <div className="schedule-row">
            <span className="schedule-day">Sunday</span>
            <span className="schedule-time">Closed</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ==== Footer ==== */

const Footer = () => (
  <footer className="footer">
    <div className="page-width footer-inner">
      <span>
        © {new Date().getFullYear()} HI-TECH INTERNATIONAL · Fabricated Vices ·
        Since 1994
      </span>
      <span>
        Founded by <strong>Mr. Deepak Chadha</strong> &amp;{" "}
        <strong>Mr. Sanjay Aggarwal</strong>
      </span>
    </div>
  </footer>
);

/* ==== App Root ==== */

const App = () => {
  const [quoteItems, setQuoteItems] = useState([]);

  const handleAddToQuote = (product, size) => {
    setQuoteItems((prev) => [
      ...prev,
      {
        key: `${product.id}-${size}-${Date.now()}-${Math.random()}`,
        product,
        size,
      },
    ]);
  };

  const handleClearQuote = () => setQuoteItems([]);

  useEffect(() => {
    // Initialize ScrollReveal animations once
    if (window.ScrollReveal) {
      const sr = window.ScrollReveal({
        distance: "32px",
        duration: 800,
        easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
        origin: "bottom",
        interval: 120,
        mobile: true,
      });
      sr.reveal(".reveal", {
        beforeReveal: (el) => el.classList.add("reveal-visible"),
      });
    }
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <Hero />
      <About />
      <Products
        quoteItems={quoteItems}
        onAddToQuote={handleAddToQuote}
        onClearQuote={handleClearQuote}
      />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
};

/* ==== Mount React App ==== */

const rootEl = document.getElementById("root");
const root = ReactDOM.createRoot(rootEl);
root.render(<App />);
