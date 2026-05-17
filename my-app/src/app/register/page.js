import { Register } from "@/components/register";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <div className="dark flex min-h-screen bg-black text-zinc-100">
      {/* Left side: Form */}
      <div className="flex w-full lg:w-3/5 flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8 bg-white/5 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-white/10">
          <div>
            <h2 className="mt-6 text-center text-4xl font-bold tracking-tight text-white">
              Create your account
            </h2>
            <p className="mt-2 text-center text-sm text-zinc-400">
              Join us to get started with your journey
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <Register />
          </div>
        </div>
      </div>

      {/* Right side: Image */}
      <div className="hidden lg:block lg:w-2/5 relative bg-black">
        <Image 
          src="/bcc3b828c7a38b1c9dacea7bdc2ebf66.jpg" 
          alt="Register background" 
          fill 
          className="object-cover object-center opacity-80 grayscale"
          priority
        />
      </div>
    </div>
  );
}
