import { Plus } from "lucide-react";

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

export default function FAQ() {
  return (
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
          <details className="[border-bottom:1px_solid_#e3e9e3]" key={question}>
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
  );
}
