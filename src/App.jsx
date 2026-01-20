import { RegisterProvider } from "./RegisterContext";
import RegisterForm from "./RegisterForm";

function App() {
  return (
    <>
      <h1 className="min-w-screen flex items-center justify-center text-amber-300"> Welcome to my Wizard Form </h1>

      <RegisterProvider>
        <RegisterForm />
      </RegisterProvider>
    </>
  );
}

export default App;
