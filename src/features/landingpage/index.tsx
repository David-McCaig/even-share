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

const steps = [
  {
    label: "Create a group",
    title: "Good company. One shared space.",
    description:
      "Create a group for your trip, household, or regular dinner crew. Add members by email and keep your shared expenses together.",
  },
  {
    label: "Add expenses",
    title: "Who paid? All noted.",
    description:
      "Enter the amount, choose your group, and select who paid. EvenShare works out the balances so you don’t have to.",
  },
  {
    label: "Settle up",
    title: "Clear the balance. Keep the good vibes.",
    description:
      "Check who needs to pay whom. Once everyone has paid using their usual payment method, record the group’s settlement in EvenShare.",
  },
];
const faqs = [
  [
    "What is EvenShare?",
    "EvenShare helps you track and split group expenses. Keep a record of who paid, see what you owe or are owed, and mark your group’s expenses as settled after everyone has paid.",
  ],
  [
    "Who can I split expenses with?",
    "Share expenses with friends, housemates, your partner, or family. Create a group and add members by email, with separate groups for different trips or everyday bills.",
  ],
  [
    "Does EvenShare transfer money?",
    "No. EvenShare tracks expenses and balances; it doesn’t send money. Make the payments outside the app, then record the group’s settlement once everyone has paid.",
  ],
  [
    "Can I see my expenses across groups?",
    "Yes. Your dashboard shows your groups, an overall balance summary, and recent expenses. Open a group to see its expenses and balances in more detail.",
  ],
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`inline-flex items-center shrink-0 text-[24px] ${footer ? "text-white" : "text-[#1e5f52] max-[701px]:text-[20px]"}`}
      to="/"
      aria-label="EvenShare home"
    >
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
            entry.target.removeAttribute("data-reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    root.current?.querySelectorAll("[data-reveal]").forEach((element) => {
      element.setAttribute("data-reveal-pending", "");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="[&_[data-reveal-pending]]:opacity-0 [&_[data-reveal-pending]]:translate-y-5 [&_[data-reveal]]:transition-[opacity,transform] [&_[data-reveal]]:[transition-duration:650ms] [&_[data-reveal]]:[transition-timing-function:ease] motion-reduce:[&_*]:!transition-none motion-reduce:[&_*]:!animate-none motion-reduce:[&_[data-reveal-pending]]:!opacity-100 motion-reduce:[&_[data-reveal-pending]]:!translate-y-0 bg-white text-[#163d34] font-['DM_Sans',sans-serif] text-base leading-[1.6] pt-[0] px-[24px] pb-[24px] overflow-clip [&_:is(a,_button,_summary):focus-visible]:[outline:3px_solid_#47a58b] [&_:is(a,_button,_summary):focus-visible]:[outline-offset:5px] max-[701px]:pt-[0] max-[701px]:px-[18px] max-[701px]:pb-[18px] motion-reduce:[&_*::before]:![animation:none] motion-reduce:[&_*::before]:![transition:none] motion-reduce:[&_*::after]:![animation:none] motion-reduce:[&_*::after]:![transition:none] [&_:is(#how-it-works,_#features,_#faq)]:scroll-mt-[96px] max-[701px]:[&_:is(#how-it-works,_#features,_#faq)]:scroll-mt-[96px]"
      ref={root}
    >
      <a
        className="no-underline absolute top-[-100px] left-[20px] z-[10] bg-white p-[12px] text-[#064d3e] focus:top-[10px]"
        href="#main"
      >
        Skip to content
      </a>
      <header className="h-[72px] sticky top-[0] z-[20] my-[0] mx-[-24px] py-[0] px-[24px] [border-bottom:1px_solid_#163d340d] bg-[#fffffff0] max-[701px]:h-[72px] max-[701px]:my-[0] max-[701px]:mx-[-18px] max-[701px]:py-[0] max-[701px]:px-[18px] supports-[backdrop-filter:blur(16px)]:bg-[#ffffffc9] supports-[backdrop-filter:blur(16px)]:[-webkit-backdrop-filter:blur(16px)] supports-[backdrop-filter:blur(16px)]:[backdrop-filter:blur(16px)]">
        <div className="max-w-[1120px] mx-auto h-full flex items-center justify-between gap-[24px] max-[1001px]:max-w-[870px] max-[701px]:gap-2">
          <Brand />
          <nav
            className={`flex items-center gap-[34px] [&_a]:!text-[#263c34] [&_a]:!text-[14px] max-[701px]:hidden max-[701px]:absolute max-[701px]:top-[72px] max-[701px]:left-[18px] max-[701px]:right-[18px] max-[701px]:p-[24px] max-[701px]:bg-[white] max-[701px]:[border:1px_solid_#e2eae2] max-[701px]:rounded-[14px] max-[701px]:shadow-[0_10px_20px_#173a2510] max-[701px]:data-[open=true]:flex max-[701px]:data-[open=true]:flex-col max-[701px]:data-[open=true]:gap-[22px]`}
            data-open={menuOpen}
            aria-label="Main navigation"
          >
            <a
              className="no-underline"
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
            >
              How it works
            </a>
            <a
              className="no-underline"
              href="#features"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>
            <a
              className="no-underline"
              href="#faq"
              onClick={() => setMenuOpen(false)}
            >
              FAQs
            </a>
          </nav>
          <div className="flex items-center gap-[24px] max-[701px]:gap-1">
            <Link
              className="no-underline text-[#263c34] text-[14px] max-[701px]:hidden"
              to="/login"
            >
              Log in
            </Link>
            <Link
              className="no-underline inline-flex items-center justify-center rounded-full py-[11px] px-[21px] text-white bg-[#064d3e] text-[14px] font-medium border border-solid border-[#064d3e] [transition:transform_0.2s,_background_0.2s] hover:bg-[#11644f] hover:[transform:translateY(-2px)] shrink-0 whitespace-nowrap touch-manipulation max-[701px]:min-h-[44px] max-[701px]:py-2 max-[701px]:px-3 max-[701px]:text-[13px]"
              to="/signup"
            >
              Get started
            </Link>
            <button
              className="cursor-pointer hidden border-0 bg-none text-[#064d3e] p-[4px] shrink-0 touch-manipulation max-[701px]:flex max-[701px]:items-center max-[701px]:justify-center max-[701px]:h-11 max-[701px]:w-11"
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
        <section className="max-w-[1120px] mx-auto text-center pt-9 max-[1001px]:max-w-[870px] max-[701px]:pt-[35px]">
          <div className="pt-[5px] pr-3 pb-[5px] pl-[5px] border border-[#e6ece7] rounded-[30px] inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#427263] max-[701px]:text-[9px]">
            <span
              className="flex pl-[5px] [&_i:nth-child(2)]:!bg-[#c1d3c5] [&_i:nth-child(3)]:!bg-[#e7bfad]"
              aria-hidden="true"
            >
              <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                J
              </i>
              <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                A
              </i>
              <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                M
              </i>
            </span>{" "}
            SHARED PLANS. SIMPLE SPLITS.
          </div>
          <h1 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(60px,_7.1vw,_94px)] mt-[24px] mx-[0] mb-[22px] min-[701px]:mt-5 min-[701px]:mb-4 max-[701px]:text-[clamp(49px,_10.5vw,_70px)] max-[701px]:mt-[25px]">
            Share the moments.
            <br />
            Split the <em className="font-normal text-[#568775]">expenses.</em>
          </h1>
          <p className="m-[0] text-[#68736e] text-[17px] max-[701px]:text-[15px] max-[701px]:max-w-[380px] max-[701px]:m-auto">
            For trips, household bills, and dinner with friends.
            <br className="max-[701px]:hidden" /> Track who paid and what you
            owe, all in one place.
          </p>
          <div className="flex justify-center gap-[12px] mt-[29px] min-[701px]:mt-6 max-[701px]:gap-3 max-[480px]:flex-col max-[480px]:max-w-[360px] max-[480px]:mx-auto">
            <Link
              className="no-underline inline-flex items-center justify-center rounded-full py-[15px] px-[25px] text-white bg-[#064d3e] text-[14px] font-medium border border-solid border-[#064d3e] [transition:transform_0.2s,_background_0.2s] hover:bg-[#11644f] hover:[transform:translateY(-2px)] touch-manipulation max-[701px]:min-h-12 max-[701px]:py-3 max-[701px]:px-5 max-[701px]:text-[14px] max-[480px]:w-full"
              to="/signup"
            >
              Start sharing expenses
            </Link>
            <a
              className="no-underline inline-flex items-center justify-center rounded-full py-[15px] px-[25px] text-[#064d3e] bg-[transparent] text-[14px] font-medium border border-solid border-[#9bb4aa] [transition:transform_0.2s,_background_0.2s] hover:bg-[#eff5f1] hover:[transform:translateY(-2px)] touch-manipulation max-[701px]:min-h-12 max-[701px]:py-3 max-[701px]:px-5 max-[701px]:text-[14px] max-[480px]:w-full"
              href="#how-it-works"
            >
              See how it works
            </a>
          </div>
          <div
            className="h-[540px] max-w-[940px] mt-7 mx-[auto] mb-[0] relative flex justify-center items-end pb-[32px] max-[1001px]:max-w-[790px] max-[701px]:h-[510px] max-[701px]:mt-[35px] max-[701px]:pb-[28px]"
            aria-label="Illustrative shared trip expenses"
          >
            <div className="absolute w-[790px] h-[380px] bottom-[25px] rounded-[400px_400px_0_0] bg-[radial-gradient(_ellipse_at_bottom,_#d9e9df_0,_#eff5f0_60%,_#f7faf7_72%_)] border border-solid border-[#edf2ee] max-[701px]:w-[115%] max-[701px]:h-[320px]" />
            <div className="absolute flex items-center z-[2] bg-white border border-solid border-[#eaf0e9] shadow-[0_8px_30px_#294d3b0c] rounded-[12px] gap-[12px] text-left top-[75px] left-[0] p-[15px] [transform:rotate(-5deg)] max-[1001px]:left-[-5px] max-[1001px]:top-[50px] max-[701px]:top-[0] max-[701px]:left-[3px] max-[701px]:[transform:rotate(-4deg)] max-[701px]:p-[10px] max-[701px]:gap-[8px]">
              <span className="p-[11px] bg-[#f0f4eb] rounded-[10px] max-[701px]:p-[7px]">
                <Plane size={20} />
              </span>
              <div>
                <strong className="block text-[12px] font-medium max-[701px]:text-[10px]">
                  Lisbon weekend
                </strong>
                <small className="block text-[#7a867d] text-[10px] mt-[3px] max-[701px]:text-[8px]">
                  4 friends · a lot of memories
                </small>
              </div>
              <span className="max-[701px]:hidden [&_i:nth-child(2)]:!bg-[#c1d3c5] [&_i:nth-child(3)]:!bg-[#e7bfad] flex ml-[8px]">
                <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                  J
                </i>
                <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                  A
                </i>
                <i className="grid place-items-center w-[25px] h-[25px] bg-[#d9c5a7] border-[2px] border-solid border-white rounded-full not-italic text-[10px] ml-[-5px] text-[#35473c]">
                  M
                </i>
              </span>
            </div>
            <div className="w-[474px] relative text-left pt-[22px] px-[27px] pb-[0] bg-white border-[7px] border-solid border-[#203e34] rounded-[25px_25px_0_0] shadow-[0_15px_60px_#1e55441c] max-[701px]:w-[min(100%,_390px)] max-[701px]:pt-[18px] max-[701px]:px-[18px] max-[701px]:pb-[0] max-[701px]:border-[5px]">
              <div className="flex justify-between items-center mb-[25px]">
                <span className="inline-flex text-[#1e5f52] text-[15px]">
                  <EvenShareLogo />
                </span>
                <span className="rounded-full bg-[#e9d9bc] w-[28px] h-[28px] grid place-items-center text-[12px]">
                  J
                </span>
              </div>
              <span className="text-[9px] tracking-[0.12em] text-[#71847b]">
                THE BIG PICTURE
              </span>
              <h2 className="m-[0] font-['DM_Sans',_sans-serif] font-medium tracking-[-0.035em] leading-[1.02] text-[23px] mt-[5px] mx-[0] mb-[18px] max-[701px]:text-[21px]">
                Your shared expenses.
              </h2>
              <div className="grid [grid-template-columns:1fr_1fr] gap-[12px] [&_>_div:last-child]:!bg-[#f6f5f0]">
                <div className="bg-[#eef5f0] py-[12px] px-[15px] rounded-[9px]">
                  <span className="block text-[10px] text-[#698075]">
                    You are owed
                  </span>
                  <strong className="text-[25px] font-medium">€84.50</strong>
                </div>
                <div className="bg-[#eef5f0] py-[12px] px-[15px] rounded-[9px]">
                  <span className="block text-[10px] text-[#698075]">
                    You owe
                  </span>
                  <strong className="text-[25px] font-medium">€32.00</strong>
                </div>
              </div>
              <div className="flex justify-between text-[11px] mt-[22px] mx-[0] mb-[8px]">
                <strong>Recent expenses</strong>
                <span className="text-[9px] text-[#7c8982]">
                  Lisbon weekend
                </span>
              </div>
              {[
                [
                  "☕",
                  "Coffee & pastel de nata",
                  "Alex paid · 4 people",
                  "€18.00",
                ],
                [
                  "⌂",
                  "Our home for the weekend",
                  "You paid · 4 people",
                  "€240.00",
                ],
                ["♧", "Dinner by the water", "Mia paid · 4 people", "€86.00"],
              ].map(([icon, title, detail, amount]) => (
                <div
                  className="flex gap-[10px] items-center py-[12px] px-[0] [border-top:1px_solid_#edf1ed]"
                  key={title}
                >
                  <span className="w-[31px] h-[31px] grid place-items-center bg-[#f2f3eb] rounded-[8px]">
                    {icon}
                  </span>
                  <div>
                    <strong className="block text-[10px]">{title}</strong>
                    <small className="block text-[9px] text-[#859087] mt-[3px]">
                      {detail}
                    </small>
                  </div>
                  <b className="ml-auto text-[11px] font-medium">{amount}</b>
                </div>
              ))}
              <div className="flex items-center justify-center gap-[7px] bg-[#f3f7f3] p-[10px] text-[9px] my-[0] mx-[-27px] max-[701px]:my-[0] max-[701px]:mx-[-18px]">
                <Plus size={16} /> Every shared moment, accounted for.
              </div>
            </div>
            <div className="absolute flex items-center z-[2] bg-white border border-solid border-[#eaf0e9] shadow-[0_8px_30px_#294d3b0c] rounded-[12px] gap-[12px] text-left bottom-[100px] right-[0] py-[18px] px-[24px] [transform:rotate(4deg)] max-[1001px]:right-[-5px] max-[1001px]:bottom-[80px] max-[701px]:right-[-6px] max-[701px]:bottom-[40px] max-[701px]:py-[11px] max-[701px]:px-[14px]">
              <span className="rounded-full bg-[#e1f0e5] text-[#26704f] p-[8px]">
                <Check size={18} />
              </span>
              <div>
                <strong className="block text-[12px] font-medium max-[701px]:text-[10px]">
                  All square. All smiles.
                </strong>
                <small className="block text-[#7a867d] text-[10px] mt-[3px] max-[701px]:text-[8px]">
                  One less thing between friends.
                </small>
              </div>
            </div>
          </div>
          <div className="flex justify-evenly items-center gap-[20px] pt-[45px] px-[0] pb-[50px] text-[#5c6d62] max-[701px]:flex-wrap max-[701px]:justify-center max-[701px]:gap-[18px_25px] max-[701px]:pt-[26px] max-[701px]:px-[0] max-[701px]:pb-[36px]">
            <div className="flex gap-[10px] items-center text-[16px] max-[1001px]:text-[14px] max-[701px]:text-[12px] max-[701px]:gap-[7px]">
              <Home className="max-[701px]:w-[16px]" size={19} /> Housemates
            </div>
            <div className="flex gap-[10px] items-center text-[16px] max-[1001px]:text-[14px] max-[701px]:text-[12px] max-[701px]:gap-[7px]">
              <Plane className="max-[701px]:w-[16px]" size={19} /> Weekends away
            </div>
            <div className="flex gap-[10px] items-center text-[16px] max-[1001px]:text-[14px] max-[701px]:text-[12px] max-[701px]:gap-[7px]">
              <Coffee className="max-[701px]:w-[16px]" size={19} /> Dinner crews
            </div>
            <div className="flex gap-[10px] items-center text-[16px] max-[1001px]:text-[14px] max-[701px]:text-[12px] max-[701px]:gap-[7px]">
              <Users className="max-[701px]:w-[16px]" size={19} /> You & yours
            </div>
          </div>
        </section>
        <section
          className="max-w-[1344px] mx-auto rounded-[30px] py-[80px] px-[20px] bg-[#f1f5f1] text-center max-[701px]:rounded-[22px] max-[701px]:py-[55px] max-[701px]:px-[16px]"
          data-reveal
        >
          <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#427263] max-[701px]:text-[9px]">
            LESS MENTAL MATH. MORE GOOD TIMES.
          </span>
          <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(36px,_4vw,_53px)] mt-[26px] mx-[0] mb-[22px] max-[701px]:text-[36px]">
            Friendships aren’t spreadsheets.
            <br />
            Your shared expenses
            <br />
            <span className="text-[#64796c]">
              shouldn’t feel like one either.
            </span>
          </h2>
          <p className="m-[0] text-[#647069] text-[14px] max-[701px]:text-[12px]">
            No digging through messages. No “I’ll work it out later.”
            <br />
            See who paid, what you owe, and what’s settled.
          </p>
          <div className="inline-flex items-center gap-[11px] text-[12px] rounded-[30px] bg-[#e3ebe3] mt-[29px] py-[12px] px-[22px] max-[701px]:text-[10px] max-[701px]:py-[10px] max-[701px]:px-[15px]">
            <CheckCheck size={20} /> Less admin. More time together.
          </div>
        </section>
        <section
          className="max-w-[1120px] mx-auto py-[108px] px-[0] scroll-mt-[25px] max-[1001px]:max-w-[870px] max-[701px]:py-[65px] max-[701px]:px-[4px]"
          id="how-it-works"
          data-reveal
        >
          <div className="flex items-end justify-between gap-[30px] mb-[48px] max-[701px]:block max-[701px]:mb-[28px]">
            <div>
              <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#427263] max-[701px]:text-[9px]">
                FROM “I’VE GOT THIS” TO ALL SQUARE
              </span>
              <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(40px,_4.6vw,_61px)] mt-[20px] max-[701px]:text-[44px]">
                A fair share.
                <br />
                In a few simple steps.
              </h2>
            </div>
            <p className="m-[0] text-[#68736e] text-[14px] pb-[5px] max-[701px]:mt-[20px]">
              Create a group. Add your expenses.
              <br />
              Check your balances when it’s time to settle up.
            </p>
          </div>
          <div
            className="grid [grid-template-columns:repeat(3,_1fr)] [border-bottom:1px_solid_#e3e9e3] [&_button[aria-selected=true]]:!border-[#19664f] [&_button[aria-selected=true]]:!text-[#064d3e]"
            role="tablist"
            aria-label="How EvenShare works"
          >
            {steps.map((item, index) => (
              <button
                className="cursor-pointer bg-[transparent] border-0 [border-bottom:2px_solid_transparent] p-[16px] text-[#8a958b] font-['Instrument_Serif',_Georgia,_serif] text-[25px] max-[701px]:text-[21px] max-[701px]:py-[13px] max-[701px]:px-[5px]"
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
            className="grid [grid-template-columns:1fr_1fr] gap-[100px] items-center pt-[40px] max-[1001px]:gap-[45px] max-[701px]:[grid-template-columns:1fr] max-[701px]:gap-[28px] max-[701px]:pt-[30px]"
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-${step}`}
          >
            <div>
              <span className="text-[#638975]">
                <Users size={27} />
              </span>
              <h3 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[43px] max-w-[370px] my-[19px] mx-[0] max-[701px]:text-[37px] max-[701px]:my-[13px] max-[701px]:mx-[0]">
                {steps[step].title}
              </h3>
              <p className="m-[0] text-[#68736e] text-[15px] max-w-[400px] max-[701px]:text-[14px]">
                {steps[step].description}
              </p>
              <Link
                className="no-underline inline-flex gap-[7px] items-center text-[13px] text-[#064d3e] mt-[24px] [border-bottom:1px_solid_#b9c9be] pb-[4px]"
                to="/signup"
              >
                Create your first group <ArrowUpRight size={17} />
              </Link>
            </div>
            <TabletPreview
              view={step === 0 ? "group" : step === 1 ? "expense" : "settle"}
            />
          </div>
        </section>
        <section
          className="max-w-[1344px] mx-auto rounded-[30px] bg-[#064d3e] [padding:72px_clamp(40px,_6vw,_100px)] grid [grid-template-columns:minmax(0,_1.1fr)_minmax(0,_1fr)] gap-[70px] items-center text-white scroll-mt-[24px] max-[1001px]:gap-[45px] max-[1001px]:py-[55px] max-[1001px]:px-[35px] max-[701px]:rounded-[22px] max-[701px]:py-[42px] max-[701px]:px-[24px] max-[701px]:[grid-template-columns:1fr] max-[701px]:gap-[40px]"
          id="features"
          data-reveal
        >
          <div>
            <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#b9d8cb] max-[701px]:text-[9px]">
              EVERYONE ON THE SAME PAGE
            </span>
            <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(40px,_4.6vw,_61px)] mt-[22px] mx-[0] mb-[32px] max-[701px]:text-[43px]">
              Shared expenses.
              <br />A clearer picture.
            </h2>
            <div className="grid [grid-template-columns:1fr_1fr] gap-[25px] max-[701px]:gap-[25px_18px]">
              {[
                [
                  Users,
                  "Keep groups organised",
                  "Keep trips, household bills, and everyday costs in separate groups.",
                ],
                [
                  Plus,
                  "Keep track of who paid",
                  "Add an expense and choose the group member who covered it.",
                ],
                [
                  Wallet,
                  "Know where you stand",
                  "See what you owe and what you're owed.",
                ],
                [
                  CheckCheck,
                  "Make settling simple",
                  "Pay outside the app, then record your group’s settlement.",
                ],
              ].map(([Icon, title, description]) => {
                const FeatureIcon = Icon as typeof Users;
                return (
                  <div key={String(title)}>
                    <FeatureIcon className="text-[#91c9b0]" size={21} />
                    <h3 className="m-[0] [font:500_13px/1.4_'DM_Sans',_sans-serif] mt-[10px] mx-[0] mb-[5px]">
                      {String(title)}
                    </h3>
                    <p className="m-[0] text-[#a5c7ba] text-[12px]">
                      {String(description)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="p-[30px] bg-white text-[#23483a] rounded-[16px] shadow-[0_0_0_24px_#ffffff06] [transform:none] max-[701px]:p-[23px] max-[701px]:[transform:none] max-[701px]:shadow-[0_0_0_10px_#ffffff06]">
            <span className="text-[9px] tracking-[0.1em] text-[#809389]">
              THE WEEKEND, AT A GLANCE
            </span>
            <div className="flex justify-between items-center mt-[15px]">
              <h3 className="m-[0] text-[22px] font-medium">Lisbon weekend</h3>
              <Plane size={23} />
            </div>
            <p className="m-[0] text-[11px] text-[#8d9991] mt-[5px] mx-[0] mb-[22px]">
              Who owes what, all in one place.
            </p>
            {[
              ["J", "Jamie", "is owed €84.50", "positive"],
              ["A", "Alex", "owes €32.00", ""],
              ["M", "Mia", "owes €28.50", ""],
              ["S", "Sam", "owes €24.00", ""],
            ].map(([initial, name, amount, className]) => (
              <div
                className="flex gap-[12px] items-center [border-top:1px_solid_#e9eee8] py-[14px] px-[0] text-[12px] [&:nth-of-type(3)_i]:!bg-[#f2e1c9] [&:nth-of-type(4)_i]:!bg-[#eed5c9] [&_>_.positive]:!text-[#25704f]"
                key={name}
              >
                <i className="grid place-items-center rounded-full w-[30px] h-[30px] bg-[#e2eade] not-italic">
                  {initial}
                </i>
                <strong className="font-medium">{name}</strong>
                <span className={className}>{amount}</span>
              </div>
            ))}
            <small className="text-[9px] text-[#87948b]">
              Illustrative group balances
            </small>
          </div>
        </section>
        <section
          className="max-w-[1120px] mx-auto py-[108px] px-[0] scroll-mt-[25px] grid [grid-template-columns:1fr_1fr] gap-[100px] items-center max-[1001px]:max-w-[870px] max-[1001px]:gap-[45px] max-[701px]:py-[65px] max-[701px]:px-[4px] max-[701px]:[grid-template-columns:1fr] max-[701px]:gap-[30px] max-[701px]:[&_>_div:last-child]:!order-[-1]"
          data-reveal
        >
          <TabletPreview view="settle" />
          <div>
            <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#427263] max-[701px]:text-[9px]">
              CLOSE THE TAB, NOT THE CONVERSATION
            </span>
            <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[51px] my-[20px] mx-[0] max-[701px]:text-[43px]">
              Less “who owes who?”
              <br />
              More “same again?”
            </h2>
            <p className="m-[0] text-[#68736e] text-[15px] max-w-[400px] max-[701px]:text-[14px]">
              See who needs to pay whom without piecing together receipts and
              messages. Make the payments your usual way, then record the
              group’s settlement in EvenShare.
            </p>
            <Link
              className="mt-7 no-underline inline-flex items-center justify-center rounded-full py-[15px] px-[25px] text-white bg-[#064d3e] text-[14px] font-medium border border-solid border-[#064d3e] [transition:transform_0.2s,_background_0.2s] hover:bg-[#11644f] hover:[transform:translateY(-2px)] max-[701px]:py-[13px] max-[701px]:px-[17px] max-[701px]:text-[12px]"
              to="/signup"
            >
              Start sharing expenses
            </Link>
          </div>
        </section>
        <section
          className="max-w-[1120px] mx-auto text-center pt-[10px] px-[0] pb-[110px] scroll-mt-[30px] max-[1001px]:max-w-[870px] max-[701px]:pt-[5px] max-[701px]:px-[4px] max-[701px]:pb-[65px]"
          id="faq"
          data-reveal
        >
          <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#427263] max-[701px]:text-[9px]">
            A LITTLE MORE CLARITY
          </span>
          <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[clamp(40px,_4.6vw,_61px)] mt-[19px] mx-[0] mb-[14px] max-[701px]:text-[45px]">
            Frequently asked questions.
          </h2>
          <p className="m-[0] text-[#68736e] text-[14px]">
            A few things to know before you get started.
          </p>
          <div className="text-left max-w-[700px] mt-[48px] mx-[auto] mb-[0] [&_summary::-webkit-details-marker]:!hidden [&_details[open]_summary_svg]:![transform:rotate(45deg)] max-[701px]:mt-[30px]">
            {faqs.map(([question, answer]) => (
              <details
                className="[border-bottom:1px_solid_#e3e9e3]"
                key={question}
              >
                <summary className="[padding:22px_0] text-[14px] cursor-pointer list-none flex items-center justify-between gap-[20px] max-[701px]:text-[13px]">
                  {question}
                  <Plus size={18} />
                </summary>
                <p className="m-[0] text-[#68736e] text-[14px] [padding:0_35px_24px_0]">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="max-w-[1344px] mx-auto rounded-[30px] bg-[#064d3e] text-white [padding:65px_clamp(30px,_6vw,_100px)_24px] overflow-hidden max-[701px]:rounded-[22px] max-[701px]:pt-[42px] max-[701px]:px-[24px] max-[701px]:pb-[10px]">
        <div className="flex justify-between items-center gap-[35px] pb-[52px] max-[701px]:block max-[701px]:pb-[35px] max-[701px]:[&_>_div:last-child]:!mt-[25px]">
          <div>
            <span className="inline-flex items-center gap-[9px] [font:11px/1.4_'DM_Sans',_sans-serif] tracking-[0.1em] text-[#9ec4b5] max-[701px]:text-[9px]">
              GOOD PLANS START HERE
            </span>
            <h2 className="m-[0] font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.02] text-[58px] mt-[20px] max-[701px]:text-[46px]">
              Life’s better shared.
              <br />
              So is the bill.
            </h2>
          </div>
          <div>
            <p className="m-[0] text-[14px] text-[#b2cdc2] mb-[23px]">
              Make room for more memories.
              <br />
              Let EvenShare keep track of the expenses.
            </p>
            <Link
              className="no-underline inline-flex items-center justify-center rounded-full py-[15px] px-[25px] text-[#064d3e] bg-white text-[14px] font-medium border border-solid border-white [transition:transform_0.2s,_background_0.2s] hover:bg-[#e4efe6] hover:[transform:translateY(-2px)] max-[701px]:py-[13px] max-[701px]:px-[17px] max-[701px]:text-[12px]"
              to="/signup"
            >
              Get started with EvenShare
            </Link>
          </div>
        </div>
        <div className="[border-top:1px_solid_#ffffff20] py-[28px] px-[0] flex items-center justify-between gap-[20px] flex-wrap max-[701px]:items-start max-[701px]:flex-wrap max-[701px]:gap-[20px]">
          <Brand footer />
          <nav
            className="flex gap-[25px] text-[12px] max-[701px]:gap-[16px] max-[701px]:flex-wrap"
            aria-label="Footer navigation"
          >
            <a className="no-underline text-[#c1d6cc]" href="#how-it-works">
              How it works
            </a>
            <a className="no-underline text-[#c1d6cc]" href="#features">
              Features
            </a>
            <a className="no-underline text-[#c1d6cc]" href="#faq">
              FAQs
            </a>
            <Link className="no-underline text-[#c1d6cc]" to="/login">
              Log in
            </Link>
          </nav>
          <span className="text-[11px] text-[#98b9aa] max-[701px]:w-full">
            Made for life, together.
          </span>
        </div>
      </footer>
    </div>
  );
}
