
import { SuccessHeader } from "@/components/thank-you/success-header";
import { InstructionCard } from "@/components/thank-you/instruction-card";
import { SecurityFooter } from "@/components/thank-you/security-footer";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F9]">
      <main className="flex-grow">
        {/* Subtle top gradient decoration */}
        <div className="h-2 bg-gradient-to-r from-blue-900 via-green-500 to-blue-900 w-full" />
        
        <div className="container mx-auto max-w-5xl">
          <SuccessHeader />
          <InstructionCard />
        </div>
      </main>
      
      <SecurityFooter />
    </div>
  );
}
