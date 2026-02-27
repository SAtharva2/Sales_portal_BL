import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { PartyPopper, ExternalLink, Calculator, Calendar, Banknote } from "lucide-react";
import confetti from "canvas-confetti";

export default function OfferDisplay() {
  const [amount, setAmount] = useState([100000]);
  const [tenure, setTenure] = useState([12]);
  const [showFinalOffer, setShowFinalOffer] = useState(false);
  const [breFlag, setBreFlag] = useState(true);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const calculateEMI = (p: number, n: number) => {
    const r = 12 / 12 / 100; // Mock 12% annual interest
    const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  const handleGenerateOffer = () => {
    setShowFinalOffer(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#004499', '#fbbf24', '#10b981']
    });
  };

  if (showFinalOffer) {
    return (
      <div className="max-w-3xl mx-auto py-8 animate-in zoom-in-95 duration-700">
        <Card className="border-0 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-emerald-500" />
          
          <CardHeader className="text-center pt-12 pb-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PartyPopper className="text-emerald-600 h-8 w-8" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-slate-900">Offer Generated!</h2>
            <p className="text-slate-500 mt-2">Your customized loan offer is ready for acceptance.</p>
          </CardHeader>

          <CardContent className="text-center pb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Loan Amount</p>
                <div className="text-2xl font-bold text-[#004499]">{formatCurrency(amount[0])}</div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Tenure</p>
                <div className="text-2xl font-bold text-[#004499]">{tenure[0]} Months</div>
              </div>
            </div>

            <div className="py-8 mb-8 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-sm font-semibold text-emerald-700 uppercase tracking-widest mb-2">Estimated Monthly EMI</p>
              <div className="text-5xl font-bold text-emerald-800">
                {formatCurrency(calculateEMI(amount[0], tenure[0]))}
              </div>
              <p className="text-xs text-emerald-600 mt-4 font-medium">Interest Rate: 12% p.a. (Fixed)</p>
            </div>

            <div className="space-y-4">
               <div className="flex items-center justify-center gap-2 mb-6">
                <label className="text-[10px] text-slate-400 font-mono uppercase">Internal: BRE Toggle</label>
                <Button variant="outline" size="sm" onClick={() => setBreFlag(!breFlag)} className="h-5 text-[10px] px-2">
                  {breFlag ? 'BRE: YES' : 'BRE: NO'}
                </Button>
              </div>

              {breFlag ? (
                <div className="animate-in fade-in slide-in-from-bottom-2">
                   <Button className="h-12 px-8 text-lg bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
                    Accept Offer
                    <ExternalLink className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="text-xs text-slate-500 mt-3 italic">Redirecting to BRP for final documentation...</p>
                </div>
              ) : (
                <div className="p-4 bg-slate-100 rounded-lg text-sm text-slate-500">
                  Standard offer applied. No enhancement available.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        <Button variant="ghost" onClick={() => setShowFinalOffer(false)} className="mt-4 w-full text-slate-400">
          Modify Selection
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-0 shadow-xl overflow-hidden">
        <CardHeader className="bg-[#004499] text-white p-8">
          <h2 className="text-2xl font-heading font-bold">Configure Loan Offer</h2>
          <p className="text-blue-100 text-sm mt-1">Adjust the sliders to find the perfect plan for the customer.</p>
        </CardHeader>
        
        <CardContent className="p-8 space-y-12">
          {/* Loan Amount Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Banknote className="h-5 w-5 text-[#004499]" />
                <label className="font-bold text-slate-700">Loan Amount</label>
              </div>
              <div className="text-2xl font-black text-[#004499] bg-blue-50 px-4 py-1 rounded-lg border border-blue-100">
                {formatCurrency(amount[0])}
              </div>
            </div>
            <Slider
              value={amount}
              onValueChange={setAmount}
              min={100000}
              max={500000}
              step={1000}
              className="py-4"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              <span>Min: ₹1,00,000</span>
              <span>Max: ₹5,00,000</span>
            </div>
          </div>

          {/* Tenure Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#004499]" />
                <label className="font-bold text-slate-700">Loan Tenure</label>
              </div>
              <div className="text-2xl font-black text-[#004499] bg-blue-50 px-4 py-1 rounded-lg border border-blue-100">
                {tenure[0]} <span className="text-sm font-medium">Months</span>
              </div>
            </div>
            <Slider
              value={tenure}
              onValueChange={setTenure}
              min={12}
              max={60}
              step={6}
              className="py-4"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              <span>12 Months</span>
              <span>60 Months (6m Steps)</span>
            </div>
          </div>

          {/* Real-time EMI Preview */}
          <div className="pt-6 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Calculator className="h-5 w-5 text-[#004499]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Estimated EMI</p>
                  <p className="text-xs text-slate-400 italic">@ 12% Fixed Interest</p>
                </div>
              </div>
              <div className="text-3xl font-black text-slate-900">
                {formatCurrency(calculateEMI(amount[0], tenure[0]))}
                <span className="text-xs font-medium text-slate-400 ml-1">/mo</span>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleGenerateOffer}
            className="w-full h-14 bg-[#004499] hover:bg-[#003377] text-lg font-bold shadow-lg shadow-blue-100 group transition-all"
          >
            Generate Offer
            <PartyPopper className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
