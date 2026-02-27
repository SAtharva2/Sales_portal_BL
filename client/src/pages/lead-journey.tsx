import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

// Steps
import BasicDetailsForm from "@/components/lead-flow/basic-details";
import ConsentStep from "@/components/lead-flow/consent-step";
import BusinessDetailsStep from "@/components/lead-flow/business-details";
import OfferDisplay from "@/components/lead-flow/offer-display";
import BrpDetailsForm from "@/components/lead-flow/brp-details";

const steps = [
  { id: 1, title: "Basic Details" },
  { id: 2, title: "Consent" },
  { id: 3, title: "GST/Udyam" },
  { id: 4, title: "Offer" },
  { id: 5, title: "BRP Details" },
];

export default function LeadJourneyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const [showBrp, setShowBrp] = useState(false);

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  
  const handleNext = (data: any) => {
    setFormData({ ...formData, ...data });
    nextStep();
  };

  const handleOfferComplete = (requiresBrp: boolean) => {
    if (requiresBrp) {
      setShowBrp(true);
      setCurrentStep(5);
    } else {
      window.location.href = "/dashboard";
    }
  };

  const activeSteps = showBrp ? steps : steps.slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header / Stepper */}
      <div className="mb-8">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-[#004499]">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold font-heading text-slate-900">
            New Loan Application
          </h1>
          <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Application ID: #NEW-{Math.floor(Math.random()*10000)}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 left-0 h-1 bg-[#004499] -translate-y-1/2 transition-all duration-500 ease-out" 
            style={{ width: `${((currentStep - 1) / (activeSteps.length - 1)) * 100}%` }}
          />
          
          <div className="relative flex justify-between">
            {activeSteps.map((s) => (
              <div 
                key={s.id}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 z-10 
                  ${s.id <= currentStep 
                    ? "bg-[#004499] border-[#004499] text-white" 
                    : "bg-white border-slate-300 text-slate-400"
                  }`}
              >
                {s.id}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs font-medium text-slate-500">
            {activeSteps.map((s) => (
              <span key={s.id} className={currentStep >= s.id ? "text-[#004499]" : ""}>{s.title}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[500px]">
        {currentStep === 1 && <BasicDetailsForm onComplete={handleNext} />}
        {currentStep === 2 && (
          <ConsentStep 
            mobileNumber="9876543210" // Mock
            onConsentApproved={nextStep}
            onConsentRejected={() => alert("Consent Rejected - Journey Ends")}
          />
        )}
        {currentStep === 3 && <BusinessDetailsStep onComplete={handleNext} />}
        {currentStep === 4 && <OfferDisplay onComplete={handleOfferComplete} />}
        {currentStep === 5 && <BrpDetailsForm onComplete={() => window.location.href = "/dashboard"} />}
      </div>
    </div>
  );
}
