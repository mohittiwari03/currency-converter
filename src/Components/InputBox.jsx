import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOption = [],
  selectCurrency = "USD",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div
      className={`bg-white/10 from-white/20 to-white/5 backdrop-blur-md  border border-white/20 border-t-white/40 border-l-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-3 rounded-lg text-sm flex ${className}`}
    >
      <div className="w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-black/40 mb-2 inline-block"
        >
          {label}
        </label>
        <input
          className="no-spinner outline-none w-full  placeholder:text-black text-black  font-serif py-1.5 "
          type="number"
          placeholder="Amount"
          id={amountInputId}
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className=" mb-2 w-full uppercase text-black font-semibold font-serif" >Currency  Type</p>
        <select
          className="rounded-lg px-1 py-1  cursor-pointer outline-none bg-white/10 text-black max-h-10"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {" "}
          {Array.isArray(currencyOption) && currencyOption.map(function(currency) {
            return <option className="bg-pink-500/65 font-semibold " value={currency} key={currency}>
              {currency}
            </option>;
          })}{" "}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
