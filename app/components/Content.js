"use client";
import { useState } from "react";

export default function Contnet() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // Fixed: Proper initialization

  const handleSubmit = async () => {
    if (!email) return;
    setStatus("loading");

    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (res.ok) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
  };

  return (
    <main className="flex flex-col min-h-dvh w-screen px-8 items-center">
      <div className="flex flex-col pt-[5vh]">
        <h1 className="trim-leading font-canela tracking-[-0.085em] text-center text-[clamp(4rem,15vw,10rem)]">
          RIVERGOD
        </h1>
        <div className="trim-leading font-ultralight font-bold opacity-85 text-center text-[clamp(0.8rem,2.75vw,1.45rem)] mt-2 max-lg:mt-[-4] tracking-wider">
          for dreamers & game changers
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center w-full pt-[12vh] max-md:pt-[5vh]">
        <div className="flex flex-col gap-2 w-full max-w-lg max-md:max-w-md">
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              className="w-full bg-transparent border border-neutral/50 px-4 py-2 placeholder:text-neutral transition-all duration-300 ease-out hover:border-neutral focus:border-neutral focus:outline-none text-center font-helvetica text-lg max-md:text-base"
            />
            <button
              onClick={handleSubmit}
              disabled={status === "loading"}
              className="w-full border bg-neutral py-2 text-lg max-md:text-base text-base-100 font-helvetica transition-colors duration-300 ease-out hover:bg-base-100 hover:text-[#f4f3ef] disabled:opacity-50"
            >
              {status === "loading" ? "Joining..." : "Join the waitlist"}
            </button>
            {status === "error" && (
              <div className="text-center font-regular text-0.8rem opacity-60">
                Something went wrong. Please try again.
              </div>
            )}
            {status === "success" && (
              <div className="text-center font-regular text-0.8rem opacity-60">
                You&apos;re in.
              </div>
            )}
          </>
          <div className="text-lg max-md:text-sm opacity-60 font-helvetica uppercase text-center mt-5 max-md:mt-2">
            FIRST COLLECTION COMING SOON
          </div>
        </div>
      </div>
      <div className="flex items-center gap-16 pb-[7vh]">
        <a
          href="https://www.instagram.com/rvrgod"
          aria-label="Instagram"
          className="opacity-50 transition-all duration-300 ease-out hover:opacity-100 p-1"
          target="_blank"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
          </svg>
        </a>
        <a
          href="mailto:rivergodclo@gmail.com"
          aria-label="Email"
          className="opacity-50 transition-all duration-300 ease-out hover:opacity-100"
          target="_blank"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.6}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </a>
      </div>
    </main>
  );
}

// ADDING A COMMENT FOR GIT
