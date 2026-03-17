
import { Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import React from "react";

export function SecurityFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-8">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 text-sm">
            <Lock className="w-4 h-4" />
            <span>Ambiente 100% Seguro</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>Dados Protegidos</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Compra Verificada</span>
          </div>
        </div>
        
        <div className="text-center text-sm space-y-2">
          <p>© {new Date().getFullYear()} Professora Sucesso - Todos os direitos reservados.</p>
          <p className="text-xs">Este site não faz parte do Google ou Facebook. Além disso, este site NÃO é endossado pelo Google ou Facebook de nenhuma maneira.</p>
        </div>
      </div>
    </footer>
  );
}
