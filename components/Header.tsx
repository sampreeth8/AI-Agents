import { UserButton } from "@clerk/nextjs";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { NavigationContext } from "../lib/NavigationProvider";

function Header() {
  const { setIsMobileNavOpen } = useContext(NavigationContext);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-300 bg-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        {/* Left section */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileNavOpen(true)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-200 transition"
          >
            <HamburgerMenuIcon className="h-5 w-5" />
          </button>

          <h1 className="text-xl  text-gray-800">
            Chat with AI Agent
          </h1>
        </div>

        {/* Right section */}
        <div className="flex items-center">
          <UserButton
            appearance={{
              elements: {
                avatarBox:
                  "h-9 w-9 ring-1 ring-gray-300 ring-offset-1 rounded-full hover:ring-gray-400 transition-all",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
