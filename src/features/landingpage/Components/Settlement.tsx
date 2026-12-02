import { Link } from "react-router-dom";
import TabletPreview from "../TabletPreview";

export default function Settlement() {
  return (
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
          messages. Make the payments your usual way, then record the group’s
          settlement in EvenShare.
        </p>
        <Link
          className="mt-7 no-underline inline-flex items-center justify-center rounded-full py-[15px] px-[25px] text-white bg-[#064d3e] text-[14px] font-medium border border-solid border-[#064d3e] [transition:transform_0.2s,_background_0.2s] hover:bg-[#11644f] hover:[transform:translateY(-2px)] max-[701px]:py-[13px] max-[701px]:px-[17px] max-[701px]:text-[12px]"
          to="/signup"
        >
          Start sharing expenses
        </Link>
      </div>
    </section>
  );
}
