import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { ArrowRight, Zap, Code, Brain } from "lucide-react";
import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
      <div className="relative">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="space-y-8">
            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight">
                AI Agent Assistant
              </h1>

              {/* Subtitle */}
              <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Meet your new AI chat companion that goes beyond conversation -
                it can actually get things done!
              </p>

              {/* Powered by text */}
              <p className="text-sm text-gray-400 font-medium tracking-wide">
                Powered by IBM's Watsonx & your favourite LLMs
              </p>
            </div>

            {/* CTA Button */}
            <SignedIn>
              <Link href="/dashboard">
                <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-900/20 to-gray-800/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Link>
            </SignedIn>
            <SignedOut>
              <SignInButton
                mode="modal"
                fallbackRedirectUrl={"/dashboard"}
                forceRedirectUrl={"/dashboard"}
              >
                <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  Sign Up
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-900/20 to-gray-800/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Fast Feature */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="flex justify-center mb-6">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <Zap className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Fast</h3>
                <p className="text-gray-600 leading-relaxed">
                  Real-time streamed responses
                </p>
              </div>
            </div>

            {/* Modern Feature */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="flex justify-center mb-6">
                  <div className="p-3 bg-green-50 rounded-full">
                    <Code className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Modern
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Next.js 15, Tailwind CSS, Convex, Clerk
                </p>
              </div>
            </div>

            {/* Smart Feature */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="flex justify-center mb-6">
                  <div className="p-3 bg-purple-50 rounded-full">
                    <Brain className="h-8 w-8 text-purple-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart</h3>
                <p className="text-gray-600 leading-relaxed">
                  Powered by Your Favourite LLMs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom spacing */}
        <div className="h-20" />
      </div>
    </div>
  );
}
