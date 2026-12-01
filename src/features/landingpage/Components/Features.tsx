import { CheckCheck, Plane, Plus, Users, Wallet } from "lucide-react";

export default function Features() {
  return (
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
  );
}
