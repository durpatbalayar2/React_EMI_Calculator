import React, { useState } from "react";
import DisplayData from "./DisplayData";

function EMI_Calculator() {
  const [inputs, setInputs] = useState({
    amount: "",
    rate: "",
    tenure: "",
  });

  const [errors, setErrors] = useState({});
  const [emiResult, setEmiResult] = useState(null);

  function handleInputs(e) {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));

    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const newErrors = {};
    const amount = Number(inputs.amount);
    const rate = Number(inputs.rate);
    const tenure = Number(inputs.tenure);

    if (!inputs.amount || amount <= 0) {
      newErrors.amount = "Enter a valid loan amount greater than 0";
    }
    if (inputs.rate === "" || rate < 0 || rate > 100) {
      newErrors.rate = "Enter a valid interest rate (0% - 100%)";
    }
    if (!inputs.tenure || tenure <= 0 || !Number.isInteger(tenure)) {
      newErrors.tenure = "Enter a valid tenure in whole months";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const p = Number(inputs.amount);
    const rateCon = Number(inputs.rate);
    const n = Number(inputs.tenure);
    const r = rateCon / 12 / 100;

    const emi =
      r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    setEmiResult({
      emi,
      totalInterest,
      totalPayment,
      amount: p,
      rate: rateCon,
      tenure: n,
    });
  }

  function handleReset() {
    setInputs({ amount: "", rate: "", tenure: "" });
    setErrors({});
    setEmiResult(null);
  }

  return (
    <div className="w-full max-w-4xl flex flex-col md:flex-row gap-6 items-stretch justify-center">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6">
        <form
          onSubmit={handleFormSubmit}
          className="flex flex-col gap-4"
          noValidate
        >
          <h2 className="text-lg font-semibold text-slate-800 pb-3 border-b border-slate-200">
            Loan Details
          </h2>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="amount"
              className="text-sm font-medium text-slate-700"
            >
              Loan Amount (INR)
            </label>
            <input
              value={inputs.amount}
              onChange={handleInputs}
              id="amount"
              name="amount"
              type="number"
              placeholder="e.g. 100000"
              className={`w-full p-2.5 border rounded-lg focus:outline-none transition ${
                errors.amount
                  ? "border-red-500 focus:border-red-500"
                  : "border-slate-300 focus:border-blue-600"
              }`}
            />
            {errors.amount && (
              <p className="text-xs text-red-600">{errors.amount}</p>
            )}
          </div>

          
          <div className="flex flex-col gap-1">
            <label
              htmlFor="rate"
              className="text-sm font-medium text-slate-700"
            >
              Annual Interest Rate (%)
            </label>
            <input
              value={inputs.rate}
              onChange={handleInputs}
              name="rate"
              id="rate"
              type="number"
              placeholder="e.g. 10.5"
              className={`w-full p-2.5 border rounded-lg focus:outline-none transition ${
                errors.rate
                  ? "border-red-500 focus:border-red-500"
                  : "border-slate-300 focus:border-blue-600"
              }`}
            />
            {errors.rate && (
              <p className="text-xs text-red-600">{errors.rate}</p>
            )}
          </div>

          
          <div className="flex flex-col gap-1">
            <label
              htmlFor="tenure"
              className="text-sm font-medium text-slate-700"
            >
              Loan Tenure (Months)
            </label>
            <input
              value={inputs.tenure}
              onChange={handleInputs}
              name="tenure"
              id="tenure"
              type="number"
              placeholder="e.g. 12"
              className={`w-full p-2.5 border rounded-lg focus:outline-none transition ${
                errors.tenure
                  ? "border-red-500 focus:border-red-500"
                  : "border-slate-300 focus:border-blue-600"
              }`}
            />
            {errors.tenure && (
              <p className="text-xs text-red-600">{errors.tenure}</p>
            )}
          </div>

          
          <div className="flex gap-3 mt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition active:scale-95 cursor-pointer"
            >
              Calculate EMI
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="py-2.5 px-4 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium transition cursor-pointer"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

     
      <DisplayData emiResult={emiResult} />
    </div>
  );
}

export default EMI_Calculator;
