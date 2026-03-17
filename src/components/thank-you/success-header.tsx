
"use client";

import { Check } from "lucide-react";
import React from "react";

export function SuccessHeader() {
  return (
    <div className="flex flex-col items-center text-center pt-12 pb-8 px-4">
      <div className="relative mb-8">
        {/* Animated Particles/Brilho background effect */}
        <div className="absolute inset-0 animate-ping opacity-20 bg-green-400 rounded-full scale-150"></div>
        <div className="absolute -top-4 -left-4 w-4 h-4 bg-yellow-400 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute -bottom-2 -right-6 w-3 h-3 bg-blue-400 rounded-full animate-pulse opacity-60"></div>
        
        {/* Success Circle Icon */}
        <div className="relative z-10 w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-xl shadow-green-200 animate-pop-in border-4 border-white">
          <Check className="w-12 h-12 text-white stroke-[4px]" />
        </div>
      </div>

      <h1 className="font-headline text-3xl md:text-5xl font-bold text-[#0D3073] mb-4 leading-tight">
        🎉 Parabéns, Professora! <br /> Sua compra foi aprovada.
      </h1>
      
      <p className="font-body text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
        Você acaba de dar o melhor passo para simplificar sua rotina escolar, recuperar o seu tempo livre e ter mais segurança em sala de aula.
      </p>
    </div>
  );
}
