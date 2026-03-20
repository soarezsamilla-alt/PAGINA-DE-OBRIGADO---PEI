
import { Mail, MessageCircle, CloudDownload, ChevronRight, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";

export function InstructionCard() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 mb-16">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="p-8 md:p-12 space-y-10">
          <h2 className="text-xl font-bold text-[#0D3073] flex items-center gap-2 mb-2">
            Como acessar seus materiais:
          </h2>
          
          <div className="grid gap-8">
            {/* Step 1 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0D3073] group-hover:bg-[#0D3073] group-hover:text-white transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">1. Verifique seu E-mail</h3>
                <p className="text-gray-600 leading-relaxed">
                  Enviamos o link de acesso exclusivo para o e-mail cadastrado. Confira também sua caixa de <strong>Spam</strong> ou <strong>Promoções</strong>.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">2. Link via WhatsApp</h3>
                <p className="text-gray-600 leading-relaxed">
                  Para sua comodidade, também enviamos os detalhes do seu acesso direto no seu WhatsApp. Fique de olho na nossa mensagem!
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                <CloudDownload className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">3. Download Imediato</h3>
                <p className="text-gray-600 leading-relaxed">
                  Você já pode baixar seus <strong>+200 Modelos de PEI</strong> e todos os seus Bônus Exclusivos clicando no botão abaixo.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col gap-4">
            <Button 
              asChild
              className="w-full h-16 text-lg font-bold bg-[#10B981] hover:bg-[#059669] text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <a href="https://drive.google.com/drive/folders/1q_XzsCTr054EatiDTze4gnPF20EB3maQ?usp=sharing" target="_blank" rel="noopener noreferrer">
                ACESSAR MEUS MATERIAIS AGORA
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>

            <Button 
              asChild
              variant="outline"
              className="w-full h-16 text-lg font-bold border-2 border-[#25D366] text-[#128C7E] hover:bg-[#25D366] hover:text-white rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-sm"
            >
              <a href="https://chat.whatsapp.com/J4PECHWBFet6ZdJCws791T" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6" />
                ACESSE O GRUPO DO WHATSAPP
              </a>
            </Button>
          </div>
        </div>

        {/* Product Benefit Section (Lifetime Access) */}
        <div className="bg-amber-50 p-6 md:p-8 border-t border-amber-100 flex flex-col md:flex-row items-center justify-center gap-4">
          <Infinity className="w-8 h-8 text-amber-600" />
          <p className="text-gray-700 text-center max-w-xl">
            <strong>Seu Acesso é Vitalício!</strong> Não se preocupe com prazos ou expirações. Você poderá baixar e consultar seus modelos de PEI sempre que precisar, para o resto da vida.
          </p>
        </div>
      </div>
    </div>
  );
}
