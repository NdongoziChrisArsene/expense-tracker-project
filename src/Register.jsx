import React, { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    // TODO: Add Firebase auth or other registration logic here
    console.log("Registering:", email, password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Create Account
        </h2>
        <input
          type="email"
          className="border rounded w-full p-2 mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="border rounded w-full p-2 mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}



























// export default function Register() {
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form onSubmit={register} className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">Create Account</h2>
//         <input
//           className="border rounded w-full p-2 mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
//           placeholder="Email"
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           className="border rounded w-full p-2 mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
//           Register
//         </button>
//       </form>
//     </div>
//   );
// }