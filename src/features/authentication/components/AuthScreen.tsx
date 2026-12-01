import { Link } from "react-router-dom";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import EvenShareLogo from "../../../Components/EvenShareLogo";
import { AuthValues } from "../../../types";
import "./auth.css";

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
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="auth-brand" aria-label="EvenShare home">
          <EvenShareLogo />
        </Link>
      </header>
      <main className="auth-main">
        <section className="auth-form-panel" aria-labelledby="auth-heading">
          <span className="auth-eyebrow">
            {signup ? "GOOD PLANS START HERE" : "PICK UP WHERE YOU LEFT OFF"}
          </span>
          <h1 id="auth-heading">
            {signup ? "Your next shared chapter." : "Welcome back."}
          </h1>
          <p className="auth-intro">
            {signup
              ? "Create an account. Bring your people. We'll help keep the expenses clear."
              : "A clear view of what’s shared, and what’s settled. Log in to your EvenShare account."}
          </p>
          <button
            type="button"
            className="auth-button auth-google"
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
          <div className="auth-divider">
            <span>or continue with email</span>
          </div>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            {({ errors, touched }) => (
              <Form className="auth-form" aria-busy={busy}>
                <div className="auth-field">
                  <label htmlFor="email">Email address</label>
                  <Field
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
                    <p className="auth-error" id="email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="auth-field">
                  <label htmlFor="password">Password</label>
                  <Field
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
                    <p className="auth-error" id="password-error">
                      {errors.password}
                    </p>
                  )}
                </div>
                {error && (
                  <p className="auth-error auth-server-error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="auth-button auth-primary"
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
                    className="auth-button auth-guest"
                    disabled={busy}
                    onClick={onGuest}
                  >
                    Explore with a guest account
                  </button>
                )}
              </Form>
            )}
          </Formik>
          <p className="auth-switch">
            {signup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link to={signup ? "/login" : "/signup"}>
              {signup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </section>
      </main>
      <footer className="auth-footer">
        <span>Made for life, together.</span>
        <Link to="/">Back to EvenShare</Link>
      </footer>
    </div>
  );
}
