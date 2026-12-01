import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  CheckCheck,
  Coffee,
  Home,
  Menu,
  Plane,
  Plus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import EvenShareLogo from "../../Components/EvenShareLogo";
import TabletPreview from "./TabletPreview";
import "./landing.css";

const steps = [
  {
    label: "Create a group",
    title: "Good company. One shared space.",
    description:
      "A weekend away, a place together, or your regular dinner crew. Keep each group's expenses organised in one place.",
  },
  {
    label: "Add expenses",
    title: "You paid. Everyone’s in the loop.",
    description:
      "Add what you spent, choose who was involved, and let EvenShare keep track of everyone's share.",
  },
  {
    label: "Settle up",
    title: "Clear the balance. Keep the good vibes.",
    description:
      "See who owes whom at a glance. Pay your friend your usual way, then record the payment so your group stays up to date.",
  },
];
const faqs = [
  [
    "What is EvenShare?",
    "EvenShare is a shared expense tracker. Create groups, add expenses, see who owes whom, and record settlements—all in one place.",
  ],
  [
    "Who can I split expenses with?",
    "Use groups for housemates, holidays, couples, family, or friends. Keep different plans in separate groups so expenses are easy to follow.",
  ],
  [
    "Does EvenShare transfer money?",
    "No. Send money using your usual payment method, then record the settlement in EvenShare to update your balances.",
  ],
  [
    "Can I see my expenses across groups?",
    "Yes. Your dashboard brings your groups and balance summary together, while recent activity helps you follow what's been added.",
  ],
];

function Brand() {
  return (
    <Link className="lp-brand" to="/" aria-label="EvenShare home">
      <EvenShareLogo />
    </Link>
  );
}

export default function Landing() {
  const [step, setStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    root.current?.querySelectorAll("[data-reveal]").forEach((element) => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing" ref={root}>
      <a className="lp-skip" href="#main">
        Skip to content
      </a>
      <header className="lp-header">
        <div className="lp-header-inner lp-container">
          <Brand />
          <nav
            className={menuOpen ? "lp-nav is-open" : "lp-nav"}
            aria-label="Main navigation"
          >
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQs
            </a>
          </nav>
          <div className="lp-header-actions">
            <Link className="lp-login" to="/login">
              Log in
            </Link>
            <Link className="lp-button lp-small" to="/signup">
              Get started
            </Link>
            <button
              className="lp-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="lp-hero lp-container">
          <div className="lp-eyebrow">
            <span className="lp-tiny-avatars" aria-hidden="true">
              <i>J</i>
              <i>A</i>
              <i>M</i>
            </span>{" "}
            SHARED PLANS. SIMPLE SPLITS.
          </div>
          <h1>
            Share the moments.
            <br />
            Split the <em>expenses.</em>
          </h1>
          <p>
            From the first coffee to the last night away.
            <br className="lp-desktop" /> Keep track of shared expenses, without
            keeping score.
          </p>
          <div className="lp-actions">
            <Link className="lp-button" to="/signup">
              Start sharing expenses
            </Link>
            <a className="lp-button lp-button-outline" href="#how-it-works">
              See how it works
            </a>
          </div>
          <div
            className="lp-hero-art"
            aria-label="Illustrative shared trip expenses"
          >
            <div className="lp-orbit" />
            <div className="lp-float lp-trip-card">
              <span className="lp-card-icon">
                <Plane size={20} />
              </span>
              <div>
                <strong>Lisbon weekend</strong>
                <small>4 friends · a lot of memories</small>
              </div>
              <span className="lp-avatar-stack">
                <i>J</i>
                <i>A</i>
                <i>M</i>
              </span>
            </div>
            <div className="lp-demo">
              <div className="lp-demo-top">
                <span className="lp-demo-brand">
                  <EvenShareLogo />
                </span>
                <span className="lp-demo-avatar">J</span>
              </div>
              <span className="lp-demo-kicker">THE BIG PICTURE</span>
              <h2>A little more clarity.</h2>
              <div className="lp-demo-totals">
                <div>
                  <span>You are owed</span>
                  <strong>€84.50</strong>
                </div>
                <div>
                  <span>You owe</span>
                  <strong>€32.00</strong>
                </div>
              </div>
              <div className="lp-demo-list-heading">
                <strong>Recent expenses</strong>
                <span>Lisbon weekend</span>
              </div>
              {[
                [
                  "☕",
                  "Coffee & pastel de nata",
                  "Alex paid · split with 4",
                  "€18.00",
                ],
                [
                  "⌂",
                  "Our home for the weekend",
                  "You paid · split with 4",
                  "€240.00",
                ],
                [
                  "♧",
                  "Dinner by the water",
                  "Mia paid · split with 4",
                  "€86.00",
                ],
              ].map(([icon, title, detail, amount]) => (
                <div className="lp-demo-row" key={title}>
                  <span className="lp-expense-icon">{icon}</span>
                  <div>
                    <strong>{title}</strong>
                    <small>{detail}</small>
                  </div>
                  <b>{amount}</b>
                </div>
              ))}
              <div className="lp-demo-bottom">
                <Plus size={16} /> Every shared moment, accounted for.
              </div>
            </div>
            <div className="lp-float lp-settled-card">
              <span>
                <Check size={18} />
              </span>
              <div>
                <strong>All square. All smiles.</strong>
                <small>One less thing between friends.</small>
              </div>
            </div>
          </div>
          <div className="lp-use-cases">
            <div>
              <Home size={19} /> Housemates
            </div>
            <div>
              <Plane size={19} /> Weekends away
            </div>
            <div>
              <Coffee size={19} /> Dinner crews
            </div>
            <div>
              <Users size={19} /> You & yours
            </div>
          </div>
        </section>
        <section className="lp-manifesto lp-wide" data-reveal>
          <span className="lp-eyebrow">LESS MENTAL MATH. MORE GOOD TIMES.</span>
          <h2>
            Friendships aren’t spreadsheets.
            <br />
            Your shared expenses
            <br />
            <span>shouldn’t feel like one either.</span>
          </h2>
          <p>
            No digging through messages. No “I’ll work it out later.”
            <br />
            Just a clear view of what’s shared, and what’s settled.
          </p>
          <div className="lp-manifesto-pill">
            <CheckCheck size={20} /> A little less admin. A lot more together.
          </div>
        </section>
        <section
          className="lp-section lp-container"
          id="how-it-works"
          data-reveal
        >
          <div className="lp-section-heading">
            <div>
              <span className="lp-eyebrow">
                FROM “I’VE GOT THIS” TO ALL SQUARE
              </span>
              <h2>
                A fair share.
                <br />
                In a few simple steps.
              </h2>
            </div>
            <p>
              All the details in one place.
              <br />
              So you can get back to the good part.
            </p>
          </div>
          <div
            className="lp-tabs"
            role="tablist"
            aria-label="How EvenShare works"
          >
            {steps.map((item, index) => (
              <button
                key={item.label}
                id={`step-${index}`}
                type="button"
                role="tab"
                aria-selected={step === index}
                aria-controls="step-panel"
                onClick={() => setStep(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div
            className="lp-step"
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-${step}`}
          >
            <div>
              <span className="lp-feature-symbol">
                <Users size={27} />
              </span>
              <h3>{steps[step].title}</h3>
              <p>{steps[step].description}</p>
              <Link className="lp-text-link" to="/signup">
                Create your first group <ArrowUpRight size={17} />
              </Link>
            </div>
            <TabletPreview
              view={step === 0 ? "group" : step === 1 ? "expense" : "settle"}
            />
          </div>
        </section>
        <section className="lp-overview lp-wide" id="features" data-reveal>
          <div>
            <span className="lp-eyebrow">EVERYONE ON THE SAME PAGE</span>
            <h2>
              Shared expenses.
              <br />A clearer picture.
            </h2>
            <div className="lp-feature-grid">
              {[
                [
                  Users,
                  "Keep groups organised",
                  "A separate space for every trip, home, and plan.",
                ],
                [
                  Plus,
                  "Add the little things",
                  "Log shared costs while they're still fresh.",
                ],
                [
                  Wallet,
                  "Know where you stand",
                  "See what you owe and what you're owed.",
                ],
                [
                  CheckCheck,
                  "Make settling simple",
                  "Record payments and keep balances up to date.",
                ],
              ].map(([Icon, title, description]) => {
                const FeatureIcon = Icon as typeof Users;
                return (
                  <div key={String(title)}>
                    <FeatureIcon size={21} />
                    <h3>{String(title)}</h3>
                    <p>{String(description)}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="lp-balance-preview">
            <span>THE WEEKEND, AT A GLANCE</span>
            <div className="lp-balance-title">
              <h3>Lisbon weekend</h3>
              <Plane size={23} />
            </div>
            <p>Everyone's share. Beautifully clear.</p>
            {[
              ["J", "Jamie", "is owed €84.50", "positive"],
              ["A", "Alex", "owes €32.00", ""],
              ["M", "Mia", "owes €28.50", ""],
              ["S", "Sam", "owes €24.00", ""],
            ].map(([initial, name, amount, className]) => (
              <div className="lp-person" key={name}>
                <i>{initial}</i>
                <strong>{name}</strong>
                <span className={className}>{amount}</span>
              </div>
            ))}
            <small>Illustrative group balances</small>
          </div>
        </section>
        <section className="lp-section lp-container lp-detail" data-reveal>
          <TabletPreview view="settle" />
          <div>
            <span className="lp-eyebrow">
              CLOSE THE TAB, NOT THE CONVERSATION
            </span>
            <h2>
              Less “who owes who?”
              <br />
              More “same again?”
            </h2>
            <p>
              Check your balance, pay your friend, and record it. EvenShare
              keeps the details together so the next plan starts with a clean
              slate.
            </p>
            <Link className="lp-button" to="/signup">
              Find your fair share
            </Link>
          </div>
        </section>
        <section className="lp-faq lp-container" id="faq" data-reveal>
          <span className="lp-eyebrow">A LITTLE MORE CLARITY</span>
          <h2>Glad you asked.</h2>
          <p>A few things to know before you get together.</p>
          <div className="lp-questions">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="lp-footer lp-wide">
        <div className="lp-footer-top">
          <div>
            <span className="lp-eyebrow">GOOD PLANS START HERE</span>
            <h2>
              Life’s better shared.
              <br />
              So is the bill.
            </h2>
          </div>
          <div>
            <p>
              Make room for more memories.
              <br />
              Let EvenShare keep track of the expenses.
            </p>
            <Link className="lp-button lp-button-white" to="/signup">
              Get started with EvenShare
            </Link>
          </div>
        </div>
        <div className="lp-footer-links">
          <Brand />
          <nav aria-label="Footer navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQs</a>
            <Link to="/login">Log in</Link>
          </nav>
          <span>Made for life, together.</span>
        </div>
      </footer>
    </div>
  );
}
