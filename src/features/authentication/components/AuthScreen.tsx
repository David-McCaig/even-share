import { Link } from "react-router-dom";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import EvenShareLogo from "../../../Components/EvenShareLogo";
import { AuthValues } from "../../../types";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

interface AuthScreenProps {
  signup?: boolean;
  busy: boolean;
  error: string;
  onSubmit: (values: AuthValues) => void;
  onGoogle: () => void;
  onGuest?: () => void;
}

export default function AuthScreen({
  signup = false,
  busy,
  error,
  onSubmit,
  onGoogle,
  onGuest,
}: AuthScreenProps) {
  return (
    <div className="motion-reduce:[&_*]:!transition-none w-full min-h-[100dvh] bg-white text-[#163d34] font-['DM_Sans',sans-serif] text-base leading-[1.6] py-[0] px-[40px] [&_:is(a,_button,_input):focus-visible]:[outline:3px_solid_#74aa96] [&_:is(a,_button,_input):focus-visible]:[outline-offset:4px] max-[901px]:py-[0] max-[901px]:px-[24px]">
      <header className="max-w-[1200px] m-auto min-h-[104px] flex items-center justify-between gap-[24px] max-[701px]:min-h-[85px] max-[701px]:gap-[15px]">
        <Link
          to="/"
          className="!text-[#1e5f52] no-underline inline-flex text-[24px] max-[701px]:text-[22px]"
          aria-label="EvenShare home"
        >
          <EvenShareLogo />
        </Link>
      </header>
      <main className="max-w-[1200px] min-h-[calc(100dvh_-_210px)] mt-[20px] mx-[auto] mb-[45px] flex justify-center items-center max-[701px]:min-h-[calc(100dvh_-_190px)] max-[701px]:mt-[15px] max-[701px]:mx-[auto] max-[701px]:mb-[35px]">
        <section
          className="w-full max-w-[400px] justify-self-center py-[20px] px-[0] max-[701px]:max-w-[420px] max-[701px]:py-[20px] max-[701px]:px-[0]"
          aria-labelledby="auth-heading"
        >
          <span className="text-[10px] tracking-[0.12em] text-[#427263]">
            {signup ? "GOOD PLANS START HERE" : "PICK UP WHERE YOU LEFT OFF"}
          </span>
          <h1
            className="font-['Instrument_Serif',_Georgia,_serif] font-normal tracking-[-0.035em] leading-[1.04] text-[53px] my-[16px] mx-[0] max-[701px]:text-[48px]"
            id="auth-heading"
          >
            {signup ? "Your next shared chapter." : "Welcome back."}
          </h1>
          <p className="text-[14px] text-[#68736e] mt-[0] mx-[0] mb-[28px]">
            {signup
              ? "Create an account. Bring your people. We'll help keep the expenses clear."
              : "A clear view of what’s shared, and what’s settled. Log in to your EvenShare account."}
          </p>
          <button
            type="button"
            className="min-h-[49px] w-full flex items-center justify-center gap-[10px] py-[13px] px-[20px] rounded-full font-['DM_Sans',sans-serif] font-medium text-sm leading-normal cursor-pointer [transition:background_0.2s] disabled:opacity-[0.6] disabled:cursor-wait bg-white text-[#23493b] border border-solid border-[#cddacf] hover:bg-[#f3f7f2]"
            disabled={busy}
            onClick={onGoogle}
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              width="19"
              height="19"
              alt=""
            />{" "}
            Continue with Google
          </button>
          <div className="flex items-center gap-[15px] text-[#7e8a81] text-[11px] my-[24px] mx-[0] before:[content:''] before:h-[1px] before:flex-1 before:bg-[#e3eae2] after:[content:''] after:h-[1px] after:flex-1 after:bg-[#e3eae2]">
            <span>or continue with email</span>
          </div>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            {({ errors, touched }) => (
              <Form className="flex flex-col gap-[19px]" aria-busy={busy}>
                <div>
                  <label
                    className="block text-[13px] font-medium mb-[7px]"
                    htmlFor="email"
                  >
                    Email address
                  </label>
                  <Field
                    className="w-full h-[49px] border border-[#d5dfd5] rounded-[10px] bg-white px-[15px] py-3 text-[#163d34] [font:16px_'DM_Sans',sans-serif] placeholder:text-[#919d94] placeholder:text-sm aria-[invalid=true]:border-[#ad4c3d]"
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    disabled={busy}
                    aria-invalid={Boolean(errors.email && touched.email)}
                    aria-describedby={
                      errors.email && touched.email ? "email-error" : undefined
                    }
                  />
                  {errors.email && touched.email && (
                    <p
                      className="text-[#a33e30] text-[12px] mt-[6px] mx-[0] mb-[0]"
                      id="email-error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="block text-[13px] font-medium mb-[7px]"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <Field
                    className="w-full h-[49px] border border-[#d5dfd5] rounded-[10px] bg-white px-[15px] py-3 text-[#163d34] [font:16px_'DM_Sans',sans-serif] placeholder:text-[#919d94] placeholder:text-sm aria-[invalid=true]:border-[#ad4c3d]"
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={signup ? "new-password" : "current-password"}
                    placeholder={
                      signup ? "Create a password" : "Enter your password"
                    }
                    disabled={busy}
                    aria-invalid={Boolean(errors.password && touched.password)}
                    aria-describedby={
                      errors.password && touched.password
                        ? "password-error"
                        : undefined
                    }
                  />
                  {errors.password && touched.password && (
                    <p
                      className="text-[#a33e30] text-[12px] mt-[6px] mx-[0] mb-[0]"
                      id="password-error"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>
                {error && (
                  <p
                    className="text-[#a33e30] text-[12px] mt-[6px] mx-[0] mb-[0] bg-[#fff3ef] rounded-[9px] p-[12px] [overflow-wrap:anywhere]"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="min-h-[49px] w-full flex items-center justify-center gap-[10px] py-[13px] px-[20px] rounded-full font-['DM_Sans',sans-serif] font-medium text-sm leading-normal cursor-pointer [transition:background_0.2s] disabled:opacity-[0.6] disabled:cursor-wait bg-[#064d3e] text-white border border-solid border-[#064d3e] mt-[5px] hover:bg-[#11644f]"
                  disabled={busy}
                >
                  {busy
                    ? "Please wait…"
                    : signup
                      ? "Create your account"
                      : "Log in"}
                </button>
                {onGuest && (
                  <button
                    type="button"
                    className="min-h-[49px] w-full flex items-center justify-center gap-[10px] py-[13px] px-[20px] rounded-full font-['DM_Sans',sans-serif] font-medium text-sm leading-normal cursor-pointer [transition:background_0.2s] disabled:opacity-[0.6] disabled:cursor-wait bg-[#f1f5f0] text-[#38654e] border border-solid border-[transparent] mt-[-9px] hover:bg-[#e6eee3]"
                    disabled={busy}
                    onClick={onGuest}
                  >
                    Explore with a guest account
                  </button>
                )}
              </Form>
            )}
          </Formik>
          <p className="text-center text-[13px] text-[#68736e] mt-[25px]">
            {signup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              className="text-[#064d3e] font-semibold ml-[4px] underline [text-underline-offset:4px]"
              to={signup ? "/login" : "/signup"}
            >
              {signup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </section>
      </main>
      <footer className="max-w-[1200px] m-auto [border-top:1px_solid_#e8eee6] py-[22px] px-[0] flex justify-between gap-[20px] text-[#7b8a80] text-[12px] max-[701px]:text-[11px]">
        <span>Made for life, together.</span>
        <Link className="text-[inherit] no-underline" to="/">
          Back to EvenShare
        </Link>
      </footer>
    </div>
  );
}
