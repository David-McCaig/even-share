import { Link } from "react-router-dom";
import EvenShareLogo from "../../../Components/EvenShareLogo";

export default function Brand({ footer = false }: { footer?: boolean }) {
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
