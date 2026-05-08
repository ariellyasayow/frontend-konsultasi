import React from "react";
import { AuthenticateWithRedirectCallback } from "@clerk/react";
import { Navigate } from "react-router-dom";

export default function SsoCallback({ clerkEnabled = false }) {
  if (!clerkEnabled) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f0efe6] text-[#405a5c]">
      <div className="bg-white border border-[#c3c1af]/50 rounded-2xl p-8 shadow-xl text-center">
        <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">
          Clerk OAuth
        </p>
        <h1 className="text-2xl font-black mb-2">Menyelesaikan login...</h1>
        <p className="text-sm text-[#405a5c]/60">
          Setelah sesi Google valid, Anda akan dikembalikan ke halaman login.
        </p>
        <AuthenticateWithRedirectCallback
          signInFallbackRedirectUrl="/login"
          signInForceRedirectUrl="/login"
          signUpFallbackRedirectUrl="/login"
          signUpForceRedirectUrl="/login"
        />
      </div>
    </div>
  );
}
