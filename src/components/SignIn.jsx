import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { User, Lock, Mail } from "lucide-react";
import gsap from "gsap";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);

  // wrappers (we animate their widths)
  const shellRef = useRef(null);
  const leftWrap = useRef(null);
  const rightWrap = useRef(null);

  // content refs (we slide/fade these)
  const leftForm = useRef(null);
  const rightForm = useRef(null);

  // images (we show/hide by alpha)
  const leftImg = useRef(null);
  const rightImg = useRef(null);

  // initial layout (Sign In active)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(leftWrap.current,  { width: "65%" });
      gsap.set(rightWrap.current, { width: "35%" });

      gsap.set(leftForm.current,  { x: 0,   autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(rightForm.current, { x: 40,  autoAlpha: 0, pointerEvents: "none" });

      gsap.set(leftImg.current,   { autoAlpha: 0 }); // active side hides image
      gsap.set(rightImg.current,  { autoAlpha: 1 }); // inactive shows image
    }, shellRef);
    return () => ctx.revert();
  }, []);

  // toggle animation
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 0.7, ease: "power3.inOut" } });

    if (isSignUp) {
      // activate RIGHT (Sign Up)
      tl.to(leftForm.current,  { x: -40, autoAlpha: 0, pointerEvents: "none" }, 0)
        .to(rightForm.current, { x: 0,   autoAlpha: 1, pointerEvents: "auto"  }, 0.15)
        .to(leftWrap.current,  { width: "35%" }, 0)
        .to(rightWrap.current, { width: "65%" }, 0)
        .to(leftImg.current,   { autoAlpha: 1 }, 0)     // left shows image
        .to(rightImg.current,  { autoAlpha: 0 }, 0);    // right hides image
    } else {
      // activate LEFT (Sign In)
      tl.to(rightForm.current, { x: 40,  autoAlpha: 0, pointerEvents: "none" }, 0)
        .to(leftForm.current,  { x: 0,   autoAlpha: 1, pointerEvents: "auto"  }, 0.15)
        .to(leftWrap.current,  { width: "65%" }, 0)
        .to(rightWrap.current, { width: "35%" }, 0)
        .to(leftImg.current,   { autoAlpha: 0 }, 0)     // left hides image
        .to(rightImg.current,  { autoAlpha: 1 }, 0);    // right shows image
    }
  }, [isSignUp]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 p-6">
      <div
        ref={shellRef}
        className="relative w-full max-w-6xl h-[620px] rounded-3xl overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] bg-white/5 border border-white/10"
      >
        <div className="absolute inset-0 flex">
          {/* LEFT SIDE (Sign In active by default) */}
          <section
            ref={leftWrap}
            className="relative h-full overflow-hidden flex items-stretch"
          >
            {/* image (visible when this side is INACTIVE) */}
            <img
              ref={leftImg}
              alt="left visual"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 to-fuchsia-700/40 pointer-events-none" />

            {/* form */}
            <div
              ref={leftForm}
              className="relative z-10 w-full flex flex-col justify-center px-12 py-10 backdrop-blur-xl"
            >
              <h1 className="text-4xl font-bold text-white mb-4">Sign In</h1>
              <p className="text-white/80 mb-10">Welcome back, login to continue!</p>

              <div className="space-y-6 max-w-md">
                <div>
                  <label className="block text-white/70 mb-2">Username</label>
                  <div className="flex items-center bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                    <User className="text-white/60 mr-3" />
                    <input
                      type="text"
                      placeholder="Enter username"
                      className="bg-transparent outline-none text-white w-full"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/70 mb-2">Password</label>
                  <div className="flex items-center bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                    <Lock className="text-white/60 mr-3" />
                    <input
                      type="password"
                      placeholder="Enter password"
                      className="bg-transparent outline-none text-white w-full"
                    />
                  </div>
                </div>

                <button className="w-full py-4 mt-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl text-white font-semibold text-lg shadow-lg transition-transform hover:scale-[1.02]">
                  Sign In
                </button>

                <p className="text-white/70 text-sm">
                  New here?{" "}
                  <button
                    type="button"
                    onClick={() => setIsSignUp(true)}
                    className="text-pink-300 hover:text-white underline underline-offset-4"
                  >
                    Create an account
                  </button>
                </p>
              </div>
            </div>
          </section>

          {/* RIGHT SIDE */}
          <section
            ref={rightWrap}
            className="relative h-full overflow-hidden flex items-stretch ml-auto"
          >
            {/* image (visible when this side is INACTIVE) */}
            <img
              ref={rightImg}
              alt="right visual"
              className="absolute inset-0 w-full h-full object-cover"
              src="/images/backgroundImgs/Consult1.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-700/50 to-purple-900/60 pointer-events-none" />

            {/* form */}
            <div
              ref={rightForm}
              className="relative z-10 w-full flex flex-col justify-center items-start px-12 py-10 backdrop-blur-xl"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Create Account</h2>
              <p className="text-white/80 mb-10">Join us and start your journey!</p>

              <div className="space-y-6 w-full max-w-md">
                <div className="flex items-center bg-white/10 border border-white/10 rounded-xl px-4 py-3">
                  <User className="text-white/70 mr-3" />
                  <input
                    type="text"
                    placeholder="Username"
                    className="bg-transparent outline-none text-white w-full placeholder-white/70"
                  />
                </div>
                <div className="flex items-center bg-white/10 border border-white/10 rounded-xl px-4 py-3">
                  <Mail className="text-white/70 mr-3" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-transparent outline-none text-white w-full placeholder-white/70"
                  />
                </div>
                <div className="flex items-center bg-white/10 border border-white/10 rounded-xl px-4 py-3">
                  <Lock className="text-white/70 mr-3" />
                  <input
                    type="password"
                    placeholder="Password"
                    className="bg-transparent outline-none text-white w-full placeholder-white/70"
                  />
                </div>

                <button className="w-full py-4 mt-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-xl text-white font-semibold text-lg shadow-lg transition-transform hover:scale-[1.02]">
                  Sign Up
                </button>

                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  className="text-white/80 mt-4 underline underline-offset-4 hover:text-white"
                >
                  Back to Sign In
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* rounded mask look */}
        <div className="absolute inset-0 ring-1 ring-white/10 rounded-3xl pointer-events-none" />
      </div>
    </div>
  );
}
