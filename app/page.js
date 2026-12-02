 "use client";

import { useState } from "react";

const features = [
  {
    icon: "bi-person-vcard",
    title: "Caller identification",
    text: "Get helpful caller context when an unfamiliar number appears on your screen."
  },
  {
    icon: "bi-shield-check",
    title: "Spam awareness",
    text: "Spot numbers reported as unwanted so you can make a more informed decision."
  },
  {
    icon: "bi-search",
    title: "Number lookup",
    text: "Search a phone number to see the available identity information."
  },
  {
    icon: "bi-people",
    title: "Contact organization",
    text: "Keep your address book tidy and find the people you need more easily."
  },
  {
    icon: "bi-lock",
    title: "Privacy-minded",
    text: "Clear controls and transparent explanations help you understand how data is used."
  },
  {
    icon: "bi-lightning-charge",
    title: "Simple experience",
    text: "A clean interface makes everyday caller tools quick and straightforward."
  }
];

const faqs = [
  {
    q: "What is TelloNumora?",
    a: "TelloNumora is a caller identification and phone-number utility app concept. It helps users identify unfamiliar callers, look up numbers, and organize contact information."
  },
  {
    q: "Is TelloNumora available for Android?",
    a: "The download button is currently a placeholder. Replace the sample APK path with your official, signed Android release when it is ready."
  },
  {
    q: "Does it work exactly like Getcontact?",
    a: "It is inspired by the same general category of caller-ID and number lookup apps. Actual features depend on the backend, data sources, permissions, and applicable privacy requirements you implement."
  },
  {
    q: "How is my contact information handled?",
    a: "This website does not collect or upload contacts. Before launching the app, publish a clear privacy policy and obtain informed consent for any contact or caller data processing."
  }
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar navbar-expand-lg nav-shell sticky-top">
        <div className="container">
            <a
                className="navbar-brand brand"
                href="#home"
                aria-label="TelloNumora home"
            >
                <img
                    src="/long.png"
                    alt="TelloNumora Logo"
                    className="tellonumora-logo"
                />
            </a>
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"} fs-2`} />
          </button>
          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav mx-auto gap-lg-4">
              <li className="nav-item"><a className="nav-link" href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
              <li className="nav-item"><a className="nav-link" href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a></li>
              <li className="nav-item"><a className="nav-link" href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a></li>
            </ul>
            <a className="btn btn-nav" href="#download">Download app <i className="bi bi-arrow-up-right ms-2" /></a>
          </div>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container hero-content">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <div className="eyebrow"><span className="pulse-dot" /> YOUR CALLS, MORE INFORMED</div>
              <h1>Know who's<br /><span>calling you.</span></h1>
              <p className="hero-copy">
                Meet TelloNumora — a smarter way to identify unfamiliar callers,
                look up phone numbers, and keep your contacts organized.
              </p>
              <div className="d-flex flex-wrap gap-3 hero-actions">
                <a href="#download" className="btn btn-primary-custom">
                  <i className="bi bi-download me-2" /> Get TelloNumora
                </a>
                <a href="#features" className="btn btn-outline-custom">
                  Explore features <i className="bi bi-arrow-down-right ms-2" />
                </a>
              </div>
              <div className="hero-note">
                <i className="bi bi-shield-check" />
                <span>Built with clarity and privacy in mind</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="phone-stage">
                <div className="decor-ring ring-a" />
                <div className="decor-ring ring-b" />
                <div className="floating-tag tag-top"><i className="bi bi-check-circle-fill" /> Caller identified</div>
                <div className="floating-tag tag-bottom"><i className="bi bi-shield-fill-check" /> Spam awareness</div>
                <div className="phone">
                  <div className="phone-island" />
                  <div className="phone-status"><span>9:41</span><span><i className="bi bi-reception-4" /> <i className="bi bi-wifi" /> <i className="bi bi-battery-full" /></span></div>
                  <div className="phone-appbar">
                    <div className="mini-brand"><span className="brand-mark small"><i className="bi bi-telephone-fill" /></span><b>TelloNumora</b></div>
                    <i className="bi bi-three-dots-vertical" />
                  </div>
                  <div className="phone-greeting">Good morning,</div>
                  <div className="phone-name">Alex <span>👋</span></div>
                  <div className="search-box"><i className="bi bi-search" /><span>Search a phone number</span><i className="bi bi-sliders" /></div>
                  <div className="phone-label">RECENT LOOKUPS</div>
                  <div className="caller-card">
                    <div className="avatar avatar-purple">JD</div>
                    <div className="caller-info"><b>Jordan Davis</b><small>+1 (202) 555-0148</small><span className="verified"><i className="bi bi-patch-check-fill" /> Identified number</span></div>
                    <i className="bi bi-three-dots" />
                  </div>
                  <div className="caller-card">
                    <div className="avatar avatar-orange"><i className="bi bi-shop" /></div>
                    <div className="caller-info"><b>Local Business</b><small>+1 (202) 555-0182</small><span className="muted-status">Business listing</span></div>
                    <i className="bi bi-three-dots" />
                  </div>
                  <div className="caller-card">
                    <div className="avatar avatar-green"><i className="bi bi-person" /></div>
                    <div className="caller-info"><b>Unknown caller</b><small>+1 (202) 555-0106</small><span className="warning-status"><i className="bi bi-exclamation-circle-fill" /> Review with care</span></div>
                    <i className="bi bi-three-dots" />
                  </div>
                  <div className="phone-bottom"><span className="active"><i className="bi bi-house-door-fill" />Home</span><span><i className="bi bi-search" />Lookup</span><span><i className="bi bi-person-lines-fill" />Contacts</span><span><i className="bi bi-gear" />Settings</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container">
          <div className="row g-3 text-center">
            <div className="col-4"><i className="bi bi-person-check" /><span>Caller context</span></div>
            <div className="col-4"><i className="bi bi-search" /><span>Number lookup</span></div>
            <div className="col-4"><i className="bi bi-shield-lock" /><span>Privacy first</span></div>
          </div>
        </div>
      </section>

      <section className="section-padding" id="features">
        <div className="container">
          <div className="section-heading text-center">
            <div className="eyebrow justify-content-center">MADE FOR EVERYDAY CALLS</div>
            <h2>Everything you need to<br /><span>feel in the know.</span></h2>
            <p>Useful caller tools, thoughtfully brought together in one simple app.</p>
          </div>
          <div className="row g-4 mt-3">
            {features.map((feature, index) => (
              <div className="col-md-6 col-lg-4" key={feature.title}>
                <article className="feature-card h-100">
                  <div className="feature-icon"><i className={`bi ${feature.icon}`} /></div>
                  <div className="feature-number">0{index + 1}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-section section-padding" id="how-it-works">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <div className="eyebrow">A SIMPLE FLOW</div>
              <h2>From unknown<br />to <span>understood.</span></h2>
              <p className="section-copy">TelloNumora is designed to keep the experience straightforward. Find the information you need without getting lost in complicated menus.</p>
              <a className="text-link" href="#download">Get started <i className="bi bi-arrow-right" /></a>
            </div>
            <div className="col-lg-7">
              <div className="steps">
                <div className="step"><div className="step-icon"><i className="bi bi-telephone-inbound" /></div><div><span>STEP 01</span><h3>Receive a call</h3><p>An unfamiliar number appears. TelloNumora can help show caller context when supported.</p></div></div>
                <div className="step"><div className="step-icon"><i className="bi bi-search" /></div><div><span>STEP 02</span><h3>Look it up</h3><p>Search a number to check the information available from your configured data sources.</p></div></div>
                <div className="step"><div className="step-icon"><i className="bi bi-check2-circle" /></div><div><span>STEP 03</span><h3>Make your decision</h3><p>Use the context to decide whether to answer, call back, or ignore the number.</p></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="download-section section-padding" id="download">
        <div className="container">
          <div className="download-panel">
            <div className="download-glow" />
            <div className="row align-items-center gy-4 position-relative">
              <div className="col-lg-8">
                <div className="eyebrow light-eyebrow">MEET YOUR NEW CALL COMPANION</div>
                <h2>Make every call<br />a little more <span>clear.</span></h2>
                <p>Get ready to experience a more informed way to manage unknown calls.</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a className="btn btn-download" href="/tellonumora.apk" download>
                  <i className="bi bi-android2 fs-4 me-2" /><span><small>DOWNLOAD FOR</small> Android APK</span><i className="bi bi-arrow-down-circle ms-3" />
                </a>
                <div className="download-caption">Official release link coming soon</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding faq-section" id="faq">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-4">
              <div className="eyebrow">GOT QUESTIONS?</div>
              <h2>Good to<br /><span>know.</span></h2>
              <p className="section-copy">A few quick answers about TelloNumora.</p>
            </div>
            <div className="col-lg-8">
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.q}>
                    <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                      <span>{faq.q}</span><i className={`bi ${openFaq === index ? "bi-dash-lg" : "bi-plus-lg"}`} />
                    </button>
                    {openFaq === index && <p className="faq-answer">{faq.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
              <a className="navbar-brand brand" href="#home">
                  <img
                      src="/long.png"
                      alt="TelloNumora Logo"
                      className="tellonumora-logo"
                  />
              </a>
            <p>Know who's calling. Make every connection count.</p>
            <a href="mailto:hello@tellonumora.example" className="footer-email">Contact us <i className="bi bi-arrow-up-right" /></a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} TelloNumora. All rights reserved.</span>
            <div><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a></div>
          </div>
          <p className="disclaimer">TelloNumora is an independent product concept and is not affiliated with Getcontact.</p>
        </div>
      </footer>
    </main>
  );
}
