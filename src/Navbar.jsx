import { Link } from "react-router-dom";


export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">💰 ExpenseTracker</h1>
        <ul className="flex space-x-6"> {/* space-x-20 adds horizontal spacing between links */}
          <li>
            <Link
              to="/wallet"
              className="hover:text-gray-200 px-5 py-1 rounded transition"
            >
              Wallet
            </Link>
          </li>
          <li>
            <Link
              to="/expenses"
              className="hover:text-gray-200 px-5 py-1 rounded transition"
            >
              Expenses
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className="hover:text-gray-200 px-5 py-1 rounded transition"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="hover:text-gray-200 px-5 py-1 rounded transition"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/register"
              className="hover:text-gray-200 px-5 py-1 rounded transition"
            >
              Register
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}










