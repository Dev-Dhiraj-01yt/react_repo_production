import { useState, useRef, useEffect } from "react";

export const Login = () => {
  const [formData, setFormData] = useState({});

  // varibles
  const [user, setUser] = useState("");
  const [phone, setPhone] = useState("");
  const [eMail, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [Isloading, setIsLoading] = useState(false);
  {
    /* 

   const [successMessage, setSuccessMessage] = useState(null);
   const [errorMessage, setErrorMessage] = useState(null);

   dom elements
   const registerMod = useRef(null);
   const backToggleBar = useRef(null);
   const username = useRef(null);
   const email = useRef(null);
   const password = useRef(null);
   */
  }
  const makeData = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      ({ ...prev, [name]: value, });
    });
  };

  return (
    <div
      id="login"
      className="bg-(--page) min-h-dvh w-dvw flex flex-col justify-center items-center overflow-hidden"
    >
      <section className="header flex flex-col justify-start items-center gap-2">
        <span
          id="logo"
          className="font-fraunces normal text-xl font-bold text-spicios-green md:text-2xl text-shadow-lg"
        >
          {" "}
          Spicios'{" "}
        </span>
        <span id="tagline" className="font-Inter italic text-sm opacity-55">
          <p>Secure registration system</p>
        </span>
      </section>
      <section
        id="loginToggle"
        className="min-h-4 w-full bg-(--cream-light) p-2 mt-4 flex justify-center items-center"
      >
        <div
          id="toggle"
          className="min-h-2 w-[55%] max-w-145 bg-(--input-bg) rounded-full relative overflow-hidden z-1 flex justify-between items-center gap-5"
        >
          {/* toggle background bar */}
          <div
            id="toggle_board"
            className={`absolute w-[50%] h-full bg-(--forest) z-0 rounded-full ${isLoginMode ? `right-0` : `left-0`}`}
          ></div>

          <button
            type="button"
            className="text-sm h-full w-[49%] pt-2.5 pb-2.5 pl-5 pr-5 z-1 text-lg text-(--saffron)"
            onClick={() => {
              setIsLoginMode(false);
            }}
          >
            Register
          </button>
          <button
            type="button"
            className="text-sm h-full w-[49%] pt-2.5 pb-2.5 pl-4 pr-4 z-1 text-lg text-(--saffron)"
            onClick={() => {
              setIsLoginMode(true);
            }}
          >
            Login
          </button>
        </div>
      </section>
      <div
        id="Form_div"
        className="h-full w-full flex justify-center items-center flex-col"
      >
        {!isLoginMode ? (
          <section className="progressBar w-full bg-(--cream-light) pl-5 pr-5  border-t border-b border-(--input-border) flex nowrap shrink-0 justify-between items-center pt-2 pb-2 shadow-lg">
            <span className="level1 flex nowrap shrink-0 justify-center items-center gap-0.5">
              <div className="h-1.5 w-1.5 border border-yellow-500 rounded-full bg-yellow-500"></div>
              <p className="text-[7px] font-Inter weight-300">1.Details</p>
            </span>

            {/* bg empty here */}

            <div className="h-1 w-10 bg-() rounded-full border-[0.1px] border-(--forest)"></div>
            <span className="level2 flex nowrap shrink-0 justify-center items-center gap-0.5">
              {/* bg empty here */}
              <div className="h-1.5 w-1.5 border border-(--saffron) rounded-full bg-()"></div>
              <p className="text-[7px] font-Inter weight-300">2.Verification</p>
            </span>
            {/* bg empty here */}
            <div className="h-1 w-10 bg-() rounded-full border-[0.1px] border-(--forest)"></div>

            <span className="level3 flex nowrap shrink-0 justify-center items-center gap-0.5">
              {/* bg empty here */}
              <div className="h-1.5 w-1.5 border border-yellow-500 rounded-full bg-()"></div>
              <p className="text-[7px] font-Inter weight-300">3.Verified</p>
            </span>
          </section>
        ) : null}
        <section id="form">
          <form
            action="submit"
            className="w-full min-h-10 bg-(--page) flex flex-col justify-center items-center nowrap gap-4 mt-5"
            onSubmit={(Sub_event) => {
              Sub_event.preventDefault();
            }}
          >
            <h1
              id="Title"
              className="text-lg text-(--forest) font-fraunces weight-500 text-shadow-lg"
            >
              {isLoginMode ? "Login Account" : "Create Account"}
            </h1>
            {/* name */}
            {!isLoginMode ? (
              <input
                type="text"
                name="username"
                className="text-sm w-[90%] max-w-145 text-(--forest) weight-300 font-Inter pb-3 pt-3 pr-5 pl-5 bg-(--input-bg) border border-(--input-border) rounded-lg placeholder-(--placeholder) focus:outline-none"
                id="Name"
                placeholder="Enter your name"
                required
                onChange={(e) => {
                  makeData(e);
                }}
              />
            ) : null}

            {/* phone number */}
            {!isLoginMode ? (
              <input
                name="PhoneNumber"
                type="number"
                className="text-sm w-[90%] max-w-145 text-(--forest) weight-300 font-Inter pb-3 pt-3 pr-5 pl-5 bg-(--input-bg) border border-(--input-border) rounded-lg placeholder-(--placeholder) focus:outline-none"
                id="phoneNo"
                placeholder="Enter your phone number"
                required
                onChange={(e) => {
                  makeData(e);
                }}
              />
            ) : null}
            {/* email */}

            <input
              name="email"
              type="text"
              className="text-sm w-[90%] max-w-145 text-(--forest) weight-300 font-Inter pb-3 pt-3 pr-5 pl-5 bg-(--input-bg) border border-(--input-border) rounded-lg placeholder-(--placeholder) focus:outline-none"
              id="email"
              placeholder="Enter your Email"
              required
              onChange={(e) => {
                makeData(e);
              }}
            />

            {/* password */}
            <input
              name="password"
              type="text"
              className="text-sm w-[90%] max-w-145 text-(--forest) weight-300 font-Inter pb-3 pt-3 pr-5 pl-5 bg-(--input-bg) border border-(--input-border) rounded-lg placeholder-(--placeholder) focus:outline-none"
              id="Password"
              placeholder="Enter your Password"
              required
              onChange={(e) => {
                makeData(e);
              }}
            />
            {isLoginMode ? (
              <div className="w-[90%] max-w-145 font-inter pb-1 pt-1 pr-1 pl-1 text-[11px] weight-500 text-(--forest) tracking-wide">
                <p className="w-max pt-1 pb-1 pr-2 pl-2 border border-(--forest) rounded-[3px]" onClick={() => {
                  // call api for account recovery page
                  alert("gateway to account recovery page")
                }}> forgot Email?</p>
              </div>
            ) : (
               <div className="w-[90%] max-w-145 font-inter pb-1 pt-1 pr-1 pl-1 text-[11px] weight-500 text-(--forest) tracking-wide">
                <p className="w-max pt-1 pb-1 pr-2 pl-2 border border-(--forest) rounded-[3px]" onClick={() => {
                  setIsLoginMode((prev) => (!prev))
                }}>Already have account?</p>
              </div>
            )}
            {/* submit button */}
            <button
              type="submit"
              className="w-[90%] max-w-145 font-Inter pb-3 pt-3 pr-5 pl-5 bg-(--saffron) rounded-full text-(--cream-light) weight-600"
              onClick={() => {
                formData ? Isloading(true) : null;
              }}
            >
              Continue
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
