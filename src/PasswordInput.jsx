import { useRegister } from "./RegisterContext";

function PasswordInput() {
  const { formData, updateField } = useRegister();

  return (
    <input
      type="password"
      name="password"
      placeholder="Password"
      value={formData.password}
      onChange={updateField}
      className="w-full p-3 rounded-md border border-amber-300 bg-gray-700 text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
    />
  );
}

export default PasswordInput;
