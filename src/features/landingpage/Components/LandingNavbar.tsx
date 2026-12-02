import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";

export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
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
  );
}
