import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PartyPopper, ArrowRight, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function OfferDisplay() {
  const [breFlag, setBreFlag] = useState(true); // Default YES for demo

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#004499', '#fbbf24', '#10b981']
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-8 animate-in zoom-in-95 duration-700">
      <Card className="border-0 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-emerald-500" />
        
        <CardHeader className="text-center pt-12 pb-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <PartyPopper className="text-emerald-600 h-8 w-8" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-slate-900">Congratulations!</h2>
          <p className="text-slate-500 mt-2">Based on the business profile, the customer is eligible for a pre-approved offer.</p>
        </CardHeader>

        <CardContent className="text-center pb-12">
          <div className="py-8 my-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">Approved Loan Amount</p>
            <div className="text-5xl font-bold text-[#004499]">
              ₹ 5,00,000
            </div>
            <p className="text-xs text-slate-400 mt-4">*Subject to final verification</p>
          </div>

          {/* Conditional BRP Section */}
          <div className="space-y-4 mt-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <label className="text-xs text-slate-400 font-mono">DEBUG: BRE Flag</label>
              <Button variant="outline" size="sm" onClick={() => setBreFlag(!breFlag)} className="h-6 text-xs">
                Toggle BRE: {breFlag ? 'YES' : 'NO'}
              </Button>
            </div>

            {breFlag ? (
              <div className="animate-in fade-in slide-in-from-bottom-2">
                 <Button className="h-12 px-8 text-lg bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
                  Want More Amount? 
                  <ExternalLink className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-xs text-slate-500 mt-3">Redirects to Business Rule Policy (BRP) Check</p>
              </div>
            ) : (
              <div className="p-4 bg-slate-100 rounded-lg text-sm text-slate-500">
                Standard offer applied. No enhancement available.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
