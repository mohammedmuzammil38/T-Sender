import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";


export default function AppHeader() {
  return (
    <header className="flex items-center justify-between w-full px-4 py-3 bg-white shadow-sm">
      {/* Left section - Logo/Title */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center justify-center w-10 h-10 bg-pink-100 rounded-full">
          <span className="font-bold text-gray-800">T</span>
        </div>
        <h1 className="text-xl font-bold text-gray-800">tsender</h1>
      </div>

      {/* Right section - GitHub + ConnectButton */}
      <div className="flex items-center space-x-4">
        <a 
          href="https://github.com/muzammil/tsender" 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 text-gray-600 transition-colors duration-200 rounded-full hover:bg-gray-100 hover:text-gray-900"
          aria-label="GitHub Repository"
        >
          <FaGithub size={24} />
        </a>
        <ConnectButton />
      </div>
    </header>
  );
}