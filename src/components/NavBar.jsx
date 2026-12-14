import React from "react";

function NavBar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 shadow-sm">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          Loan EMI Calculator
        </h1>
      </div>
    </nav>
  );
}

export default NavBar;
