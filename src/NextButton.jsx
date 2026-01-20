import { useRegister } from "./RegisterContext";

function NextButton() {
  const { step, nextStep, register } = useRegister(); // Access step, nextStep, and register from context

  if (step === 3) { // If on the last step
    return (
      <button
        onClick={register}
        className="px-4 py-2 rounded-md border border-amber-300 text-amber-300 hover:bg-orange-500 hover:text-gray-800 hover:text- hover:border-none hover:scale-110 "
      >
        Register
      </button>
    ); // Show Register button
  }

  return <button 
    onClick={nextStep} 
    className="px-4 py-2 rounded-md border border-amber-300 text-amber-300 hover:bg-amber-300 hover:text-gray-800">Next</button>; // Otherwise, show Next button
}

export default NextButton;
