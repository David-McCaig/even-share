import { CheckCheck } from "lucide-react";

export default function Manifesto() {
  return (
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
        <span className="text-[#64796c]">shouldn’t feel like one either.</span>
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
  );
}
