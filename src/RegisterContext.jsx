import { createContext, useContext, useState } from "react";

const RegisterContext = createContext(); // Step 1: Create the context

export function RegisterProvider({ children }) { // Step 2: Create the provider
  const [step, setStep] = useState(1); // Step 3: Track the current step

  const [formData, setFormData] = useState({ // Track form data
    email: "",
    username: "",
    password: "",
  });

  const updateField = (e) => { // Update form data
    const { name, value } = e.target; // Extract name and value from event target
    setFormData((prev) => ({ ...prev, [name]: value })); // Update the specific field
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3)); // Go to the next step
  const prevStep = () => setStep((s) => Math.max(s - 1, 1)); // Go to the previous step
  const register = () => { // Register the user
    console.log("Registered:", formData);
    alert("Registered successfully!");
  };

  return (
    <RegisterContext.Provider value={{ step, formData, updateField, nextStep, prevStep, register,}}> {/* Step 4: Provide context value */}
      {children}
    </RegisterContext.Provider>
  );
}

export function useRegister() {
  return useContext(RegisterContext);
}
