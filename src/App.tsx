import { useState } from "react";
import { CrosswordGrid } from "./components/CrosswordGrid";
import Clues from "./components/Clues";

export default function App() {
  const [isGridComplete, setIsGridComplete] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const correctPassword = "NTnatanwlee";
  const [showLetter, setShowLetter] = useState(false);

  if (unlocked && !showLetter) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#1f2333] text-white relative">

        <div className="text-5xl font-bold mb-4">
          🎉 HAPPY BIRTHDAY 🎉
        </div>

        <div className="text-2xl relative">
          God Bless You
          {/* Hidden Dot */}
          <span
            onClick={() => setShowLetter(true)}
            className="
              inline-block
              w-2 h-2
              bg-white
              rounded-full
              ml-1
              cursor-pointer
              transition-all
              duration-300
              hover:w-4
              hover:h-4
              hover:bg-blue-300
            "
          />
        </div>

      </div>
    );
  }
if (showLetter) {
  return (
    <div className="h-screen relative overflow-hidden bg-[#1f2333]">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-800/30 via-[#1f2333] to-blue-900/40"></div>

      {/* ================= PAPER ================= */}
      <div
        className="
          absolute
          left-[306px]
          -translate-x-1/2
          bottom-[40px]
          w-[650px]
          h-[650px]
          bg-white
          rounded-sm
          shadow-[0_40px_120px_rgba(0,0,0,0.6)]
          p-16
          text-black
          animate-letterRise
          z-10
        "
      >
        <div className="text-center font-semibold text-2xl">
          Hello,
        </div>

        <div className="mt-10 text-sm text-gray-700 leading-relaxed whitespace-pre-line text-justify">
          <p>Happy Birthday! Keren juga bisa sampe sini wkwkkwk.</p> 
          <p>Tapi kamu bilang makanan aku ga enak y... ak gmw msk lg lh</p>
          <br />
          <p>Anywayyy, dah 21 taun nihh. Semoga yang kamu inginkan, yang kamu semogakan dan kamu harapkan bisa tersemogakan, terwujud dan jadi nyata. 
          Jujur biingung tulis apa makanya intinya sama tapi ku ganti aja kata-katanya WKKWK.</p>
          <br />
          <p>Terimakasih ya sudah jadi Natan yang sabar, yang selalu maafin, yang selalu mau berusaha lebih lagi.</p>
          <br />
          <p>Kamu keren mau berusaha jadi lebih baik.</p>
          <p>Di tahun ini dan di umur yang besar ini ayo jadi better version of ourselves!</p>
          <br />
          <p>God Bless You, Nat.</p>
        </div>
      </div>

        {/* Body bawah */}
        <div className="
          absolute bottom-0
          w-[821px] h-[280px]
          left-1/2 -translate-x-1/2
          bg-[#AFCBE1]
          rounded-t-[40px]
          shadow-[0_30px_80px_rgba(0,0,0,0.7)]
        "></div>

        {/* Flap atas */}
        <div className="
          absolute bottom-[180px] left-1/2
          -translate-x-1/2
          -translate-y-[65px]
          w-[820px] h-[220px]
          bg-[#C7DEED]
          rounded-t-[380px]
          z-0
        "></div>

      {/* ================= ENVELOPE ================= */}
      <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 w-[820px] h-[420px] z-20">

        {/* Lipatan kiri */}
        <div className="
          absolute bottom-[30px] left-0
          w-0 h-0
          border-t-[280px]
          border-t-transparent
          border-r-[410px]
          border-r-[#B8D3E8]
          rotate-270
          scale-x-[-1]
          z-30
        "></div>

        {/* Lipatan kanan */}
        <div className="
          absolute bottom-[30px] right-0
          w-0 h-0
          border-t-[280px]
          border-t-transparent
          border-r-[410px]
          border-r-[#B8D3E8]
          rotate-270
          z-30
        "></div>

        {/* FRONT FLAP (HARUS DI ATAS BODY TAPI DI BAWAH PAPER) */}
        <div className="
          absolute
          bottom-[20px]   /* ini bikin flap naik dikit */
          left-1/2
          -translate-x-1/2
          w-0 h-0
          border-l-[400px]
          border-l-transparent
          border-r-[400px]
          border-r-transparent
          border-t-[200px]
          border-t-[#9FC4E3]
          z-20
        "></div>

      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-[#1f2333] text-white px-8 pt-10 pb-20">

      {/* TITLE */}
      <h1 className="text-4xl mb-8 italic ml-44 text-white">
        well, can you
      </h1>
      
      <div className="absolute top-12 left-1/3 translate-x-[30px]">
        <h1 className="text-7xl font-guess text-white glow-text leading-none">
          Guess
        </h1>
      </div>

      <div className="absolute top-25 left-1/3 translate-x-[90px]">
        <p className="text-2xl italic text-white">
          The Password?
        </p>
      </div>

      {/* CROSSWORD (DI NAIKIN & DI CENTER) */}
      <div className="flex justify-center -mt-14 mb-14">
        <CrosswordGrid onFilled={(status) => setIsGridComplete(status)} />      </div>

      {/* 3 COLUMN FLEX SECTION */}
      <div className="flex justify-center items-start gap-16 max-w-7xl mx-auto -mt-24">
        
        {/* LEFT - MENDATAR */}
        <div className="w-1/3 max-w-md min-w-0">
          <Clues type="mendatar" />
        </div>

        {/* CENTER - PASSWORD */}
        <div className="w-80 flex flex-col items-center gap-4 shrink-0">

          <input
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="password"
            className="
              w-60
              px-6
              py-2
              mt-5
              rounded-full
              bg-sky-100
              text-black
              text-center
              outline-none
              focus:ring-2
              focus:ring-purple-400
            "
          />

          <button
            onClick={() => {
              if (!isGridComplete) {
                alert("Isi semua dulu lah kocakkk");
                return;
              }

              if (passwordInput === correctPassword) {
                setUnlocked(true);
                return;
              }

              if (
                passwordInput.toLowerCase() ===
                correctPassword.toLowerCase()
              ) {
                alert("DUH! gmn si teliti cuyy");
                return;
              }
              alert("SALAHH! km gtw ttng kt y");
            }}
            className="
              mt-0
              px-6
              py-2
              rounded-full
              bg-gradient-to-r
              from-blue-500
              to-indigo-600
              text-white
              font-semibold
              hover:scale-105
              transition
            "
          >
            Submit
          </button>

          <p className="text-gray-400 text-sm text-center">
            hint: nice try 🧢🧢🧢
          </p>
        </div>

        {/* RIGHT - MENURUN */}
        <div className="w-1/3 max-w-md min-w-0">
          <Clues type="menurun" />
        </div>

      </div>
    </div>
  );
}