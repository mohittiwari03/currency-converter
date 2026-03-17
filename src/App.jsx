import { useState } from "react";
import LightPillar from "./ReactBitBG/LightPillars";
import InputBox from "./Components/InputBox";
import SplitText from "./ReactBitBG/splitText";
import useCurrrencyInfo from "./hooks/useCurrencyInfo";

// Adjust the import path as needed

function App() {

  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrrencyInfo(from);

  const option = currencyInfo ? Object.keys(currencyInfo) : [] ;

  const swap = (e) => {
    e.preventDefault();
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = (e) => {
    e.preventDefault();
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <>
      {/* Inline style for our custom keyframe animation */}
      <style>{`
        @keyframes slideDown {
          0% { background-position: 0px 0px; }
          100% { background-position: 0px 80px; }
        }
      `}</style>

      {/* Main wrapper must have relative positioning to contain the absolute LightPillar */}
      <div className="relative w-full h-screen bg-black overflow-hidden sm:bg-slate-500">
        <LightPillar
          topColor="#fe398e"
          bottomColor="#2afef0"
          intensity={1}
          rotationSpeed={1.5}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0}
          pillarRotation={45}
          interactive={true}
          mixBlendMode="screen"
          quality="high"
        />

        {/* Foreground Content: Needs relative positioning and a z-index to sit above the background */}
        <div className="relative  flex flex-col items-center justify-center h-full text-black z-10">
          {/* 3D Glassmorphic wet card */}
          <div className="relative p-8  from-white/20 to-white/5 backdrop-blur-md rounded-2xl border border-white/20 border-t-white/40 border-l-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            {/* 3D Water Drops Layer */}
            <SplitText
              text="Currency Converter"
              className=" relative z-10 text-5xl  font-bold mb-8 drop-shadow-lg text-center"
              delay={50}
              animationFrom={{ opacity: 0, transform: "translate3d(0,50px,0)" }}
              animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
              easing="easeOutCubic"
              threshold={0.4}
              rootMargin="-50px"
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 30%, rgba(225, 255, 255, 0.7) 2px, transparent 3px),
                  radial-gradient(circle at 70% 10%, rgba(225, 255, 255, 0.6) 1px, transparent 2px),
                  radial-gradient(circle at 40% 80%, rgba(225, 255, 255, 0.8) 2.5px, transparent 4px),
                  radial-gradient(circle at 80% 60%, rgba(225, 255, 255, 0.5) 1.5px, transparent 2.5px),
                  radial-gradient(circle at 10% 90%, rgba(225, 255, 255, 0.7) 2px, transparent 3px),
                  radial-gradient(circle at 90% 90%, rgba(225, 255, 255, 0.6) 1px, transparent 2px),
                  radial-gradient(circle at 50% 50%, rgba(225, 255, 255, 0.4) 1.5px, transparent 2.5px)
                `,
                backgroundSize: "80px 80px",
                animation: "slideDown 3s linear infinite",
                filter: "drop-shadow(0px -4px 4px rgba(1, 1, 1, 10))",
              }}
            />

            <div className="relative z-10 text-white">
              <form >
                <div className="w-full mb-1">
                  <InputBox 
                  label="from"
                  amount={amount}
                  currencyOption={option}
                  selectCurrency={from}
                  onAmountChange={(amount) => setAmount(amount)}
                  onCurrencyChange={ (currency) => setAmount(amount)}
                  amountDisable={false}
                  />
                </div>
                <div className="relative w-full h-0.5">
                  <button
                    className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white rounded-md bg-white/95 font-sans font-bold text-black px-3 py-1.5 z-10 shadow-md"
                    onClick={swap}
                    type="button"
                  >
                    Swap
                  </button>
                </div>
                <div className="w-full mt-1">
                  <InputBox 
                  label="to"
                  amount={convertedAmount}
                  currencyOption={option}
                  selectCurrency={to}
                  onCurrencyChange={(currency) => setTo(currency)}
                  amountDisable={true}
                   />
                </div>
                <button className="w-full mt-4 bg-pink-500 hover:bg-cyan-400 text-black font-bold py-2 px-4 rounded-lg"
                type="submit" 
                onClick={convert}
                >
                  Convet {from} to {to}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
