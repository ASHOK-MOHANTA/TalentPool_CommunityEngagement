import { useState } from "react";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function Home() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 flex items-center justify-center p-4 relative overflow-hidden">

      {/* Background abstract shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-300 rounded-full opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/4 right-1/3 w-80 h-80 bg-green-200 rounded-full opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Main Card */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl flex overflow-hidden z-10">
        
        {/* Left side with tabs */}
        <div className="w-1/2 bg-blue-600 text-white p-8 flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold mb-6 text-center">TalentPool</h1>
          <div className="flex space-x-4">
            <button
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === "login" ? "bg-white text-blue-600" : "bg-blue-500 hover:bg-blue-400"
              }`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === "signup" ? "bg-white text-blue-600" : "bg-blue-500 hover:bg-blue-400"
              }`}
              onClick={() => setActiveTab("signup")}
            >
              Signup
            </button>
          </div>
          <p className="mt-6 text-center text-blue-200">
            Join TalentPool and start collaborating on projects!
          </p>
        </div>

        {/* Right side with forms */}
        <div className="w-1/2 p-8">
          {activeTab === "login" ? <Login hideWrapper /> : <Register hideWrapper />}
        </div>
      </div>
    </div>
  );
}
