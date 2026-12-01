import { Link } from "react-router-dom";
import Brand from "./Brand";

export default function LandingFooter() {
  return (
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
  );
}
