import { useRegister } from "./RegisterContext";
import EmailInput from "./EmailInput";
import UsernameInput from "./UsernameInput";
import PasswordInput from "./PasswordInput";
import NextButton from "./NextButton";
import PreviousButton from "./PreviousButton";

function RegisterForm() {
  const { step } = useRegister();

  return (
    // <div style={{ maxWidth: "400px", margin: "50px auto" }}>
    <div className="min-w-screen flex items-center justify-center">
      <div className="w-full max-w-md rounded-xl mt-14 p-10 border border-amber-300 bg-gray-800 shadow-2xl shadow-amber-400/50">
        {step === 1 && <EmailInput />}
        {step === 2 && <UsernameInput />}
        {step === 3 && <PasswordInput />}

        <div style={{ marginTop: "20px" }} className="flex items-center justify-between">
          <PreviousButton />
          <NextButton />
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
