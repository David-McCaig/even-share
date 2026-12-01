import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Users } from "lucide-react";
import TabletPreview from "../TabletPreview";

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
export default function HowItWorks() {
  const [step, setStep] = useState(0);
  return (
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
  );
}
