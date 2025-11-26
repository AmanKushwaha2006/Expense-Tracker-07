/*import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
   


    <div className="flex min-h-screen">*/
      {/* Left Side - Image & Welcome Section */}
    /*  <div
        className="hidden lg:flex w-1/2 bg-cover bg-center relative items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80')",
        }}
      >*/
        {/* Overlay gradient */}
    //    <div className="absolute inset-0 bg-gradient-to from-black/70 via-black/40 to-transparent" />

        {/* Text content */}
       /* <div className="relative z-10 max-w-md px-8">
          <h1 className="text-4xl font-bold mb-4">Welcome to Squid 🦑</h1>
          <p className="text-gray-200 mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Eligendi nam dolorum aliquam, quibusdam aperiam voluptatum.
          </p>
          <p className="text-gray-400 text-sm">
            Your journey to smarter expense tracking starts here.
          </p>
        </div>
      </div>
 <SignIn />*/
      {/* Right Side - Signup Form */}
     /* <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md border border-gray-200 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Create your account
          </h2>

         
        </div>
      </div>
    </div>
  );
}*/


import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 p-4">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md">

        <h1 className="text-3xl font-extrabold text-white text-center mb-6">
          Welcome Back 👋
        </h1>

        <SignIn
          appearance={{
            elements: {
              card: "bg-transparent shadow-none",
              formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-700 text-white w-full rounded-xl py-3 font-semibold transition",
              formFieldInput:
                "bg-white/20 border border-white/30 text-white placeholder-white/70 rounded-xl",
              formFieldLabel: "text-white",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 transition rounded-xl",
            },
            layout: {
              logoImageUrl: "/logo.svg",
              socialButtonsPlacement: "bottom",
            },
          }}
          layout="card"
        />
      </div>
    </div>
  );
}

 
