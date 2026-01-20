import { useRegister } from "./RegisterContext";

function PreviousButton() {
  const { step, prevStep } = useRegister();

  if (step === 1) return null;

  return <button 
    onClick={prevStep} 
    className="px-4 py-2 rounded-md border border-amber-300 text-amber-300 hover:bg-amber-300 hover:text-gray-800"> Previous </button>;
}

export default PreviousButton;
