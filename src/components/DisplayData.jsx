import React from "react";

function DisplayData({ emiResult }) {
  if (!emiResult) {
    return (
      <div className="w-full max-w-md bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center text-slate-400 min-h-[280px]">
        <p className="text-sm font-medium">No calculation yet</p>
        <p className="text-xs mt-1">
          Enter loan details and click Calculate EMI to see your breakdown.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-800 pb-3 border-b border-slate-200">
          Repayment Summary
        </h2>

       
        <div className="my-5 p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
          <p className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
            Monthly EMI
          </p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            ₹ {emiResult.emi.toFixed(2)}
          </p>
        </div>

        
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Principal Amount</span>
            <span className="font-medium text-slate-800">
              ₹ {emiResult.amount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Interest Rate</span>
            <span className="font-medium text-slate-800">
              {emiResult.rate}% p.a.
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Loan Tenure</span>
            <span className="font-medium text-slate-800">
              {emiResult.tenure} Months
            </span>
          </div>

          <hr className="border-slate-200 my-2" />

          <div className="flex justify-between text-slate-600">
            <span>Total Interest Payable</span>
            <span className="font-semibold text-amber-600">
              ₹ {emiResult.totalInterest.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-slate-800 font-semibold text-base pt-1">
            <span>Total Payment</span>
            <span>₹ {emiResult.totalPayment.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DisplayData;
