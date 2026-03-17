
import { Mail, MessageCircle, CloudDownload, ChevronRight, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";

export function InstructionCard() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 mb-16">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="p-8 md:p-12 space-y-10">
          <h2 className="text-xl font-bold text-[#0D3073] flex items-center gap-2 mb-2">
            O que acontece agora?
          </h2>
          
          <div className="grid gap-8">
            {/* Step 1 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0D3073] group-hover:bg-[#0D3073] group-hover:text-white transition-colors duration-300">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">Passo 1: Verifique seu E-mail</h3>
                <p className="text-gray-600 leading-relaxed">
                  O link de acesso exclusivo foi enviado para o e-mail que você cadastrou na compra. 
                  <span className="block mt-1 text-sm font-semibold text-gray-400">
                    (Lembre-se de checar a caixa de Spam ou Promoções).
                  </span>
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">Passo 2: Mensagem no WhatsApp</h3>
                <p className="text-gray-600 leading-relaxed">
                  Nossa plataforma também enviou a confirmação e os detalhes do seu acesso direto no seu WhatsApp para sua comodidade.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4 md:gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                <CloudDownload className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-800 text-lg mb-1">Passo 3: Acesso Imediato</h3>
                <p className="text-gray-600 leading-relaxed">
                  Você já pode baixar seus <strong>+200 Modelos de PEI</strong> e seus Bônus Exclusivos clicando no botão abaixo.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button 
              asChild
              className="w-full h-16 text-lg font-bold bg-[#10B981] hover:bg-[#059669] text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <a href="https://drive.google.com/drive/folders/1q_XzsCTr054EatiDTze4gnPF20EB3maQ?usp=sharing" target="_blank" rel="noopener noreferrer">
                ACESSAR MEUS MATERIAIS AGORA
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>

        {/* Support Section inside Card Footer */}
        <div className="bg-blue-50 p-6 md:p-8 border-t border-blue-100 flex flex-col md:flex-row items-center justify-center gap-4">
          <Headphones className="w-6 h-6 text-[#0D3073]" />
          <p className="text-gray-700 text-center">
            Ficou com alguma dúvida ou não encontrou o e-mail? Não se preocupe!{" "}
            <a href="#" className="font-bold text-[#0D3073] underline hover:text-blue-800 transition-colors">
              Clique aqui para falar com o nosso Suporte no WhatsApp.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
