import React from "react";
import EMI_Calculator from "./components/EMI_Calculator";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <NavBar />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <EMI_Calculator />
      </main>
    </div>
  );
}

export default App;
