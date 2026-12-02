import { Link } from "react-router-dom";
import { Check, Coffee, Home, Plane, Plus, Users } from "lucide-react";
import EvenShareLogo from "../../../Components/EvenShareLogo";

export default function Hero() {
  return (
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
        <br className="max-[701px]:hidden" /> Track who paid and what you owe,
        all in one place.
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
              <span className="block text-[10px] text-[#698075]">You owe</span>
              <strong className="text-[25px] font-medium">€32.00</strong>
            </div>
          </div>
          <div className="flex justify-between text-[11px] mt-[22px] mx-[0] mb-[8px]">
            <strong>Recent expenses</strong>
            <span className="text-[9px] text-[#7c8982]">Lisbon weekend</span>
          </div>
          {[
            ["☕", "Coffee & pastel de nata", "Alex paid · 4 people", "€18.00"],
            ["⌂", "Our home for the weekend", "You paid · 4 people", "€240.00"],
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
  );
}
