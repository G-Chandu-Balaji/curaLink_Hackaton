// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowRight,
//   Users,
//   Microscope,
//   Heart,
//   TrendingUp,
//   Shield,
// } from "lucide-react";

// export default function LandingPage() {
//   const [selectedRole, setSelectedRole] = useState(null);
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-900">
//       {/* Navbar */}
//       <nav className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-200 sticky top-0 z-10">
//         <div className="flex items-center gap-2">
//           <div className="w-9 h-9 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold">
//             C
//           </div>
//           <span className="text-xl font-semibold text-gray-800">CuraLink</span>
//         </div>
//         <div className="flex gap-6 text-sm font-medium text-gray-600">
//           <a href="#features" className="hover:text-indigo-600 transition">
//             Features
//           </a>
//           <a href="#about" className="hover:text-indigo-600 transition">
//             About
//           </a>
//           <a href="#contact" className="hover:text-indigo-600 transition">
//             Contact
//           </a>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="text-center py-20 px-6 max-w-5xl mx-auto">
//         <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
//           Connect Patients with Clinical Trials
//         </h1>
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
//           CuraLink bridges the gap between patients seeking treatment options
//           and researchers advancing medical science. Discover trials, join
//           communities, and shape the future of healthcare.
//         </p>

//         {/* Role Cards */}
//         <div className="grid md:grid-cols-2 gap-8 mt-12">
//           {/* Patient Card */}
//           <div
//             onClick={() => setSelectedRole("patient")}
//             className={`p-8 rounded-2xl bg-white border-2 cursor-pointer transition-all shadow-sm hover:shadow-md ${
//               selectedRole === "patient"
//                 ? "border-indigo-600"
//                 : "border-gray-200 hover:border-indigo-400"
//             }`}
//           >
//             <div className="flex justify-center mb-4">
//               <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center">
//                 <Heart className="w-6 h-6 text-indigo-600" />
//               </div>
//             </div>
//             <h3 className="text-2xl font-semibold text-gray-900 mb-3">
//               I’m a Patient
//             </h3>
//             <p className="text-gray-600 mb-6 text-sm leading-relaxed">
//               Search for clinical trials, connect with healthcare experts, and
//               take control of your health journey.
//             </p>
//             <ul className="space-y-2 mb-6 text-sm text-gray-600">
//               <li>• Find trials matching your condition</li>
//               <li>• Connect with health experts</li>
//               <li>• Join supportive communities</li>
//             </ul>
//             <button
//               onClick={() => navigate("/patient/onboarding")}
//               className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
//             >
//               Get Started <ArrowRight className="inline-block ml-2 w-4 h-4" />
//             </button>
//           </div>

//           {/* Researcher Card */}
//           <div
//             onClick={() => setSelectedRole("researcher")}
//             className={`p-8 rounded-2xl bg-white border-2 cursor-pointer transition-all shadow-sm hover:shadow-md ${
//               selectedRole === "researcher"
//                 ? "border-pink-500"
//                 : "border-gray-200 hover:border-pink-400"
//             }`}
//           >
//             <div className="flex justify-center mb-4">
//               <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center">
//                 <Microscope className="w-6 h-6 text-pink-500" />
//               </div>
//             </div>
//             <h3 className="text-2xl font-semibold text-gray-900 mb-3">
//               I’m a Researcher
//             </h3>
//             <p className="text-gray-600 mb-6 text-sm leading-relaxed">
//               Manage clinical trials, recruit participants, and accelerate
//               medical research.
//             </p>
//             <ul className="space-y-2 mb-6 text-sm text-gray-600">
//               <li>• Create and manage trials</li>
//               <li>• Track participant recruitment</li>
//               <li>• Share research findings</li>
//             </ul>
//             <button
//               onClick={() => navigate("/researcher/onboarding")}
//               className="w-full py-3 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600 transition"
//             >
//               Get Started <ArrowRight className="inline-block ml-2 w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section
//         id="features"
//         className="py-20 border-t border-gray-200 bg-white"
//       >
//         <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
//           Why Choose CuraLink?
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
//           <div className="p-6 rounded-xl border border-gray-200 bg-gray-50 hover:shadow-md transition">
//             <div className="w-10 h-10 mb-4 rounded-md bg-indigo-100 flex items-center justify-center">
//               <Users className="w-5 h-5 text-indigo-600" />
//             </div>
//             <h3 className="font-semibold text-gray-900 mb-2">
//               Vibrant Community
//             </h3>
//             <p className="text-sm text-gray-600 leading-relaxed">
//               Join discussions, share experiences, and support others on similar
//               journeys.
//             </p>
//           </div>

//           <div className="p-6 rounded-xl border border-gray-200 bg-gray-50 hover:shadow-md transition">
//             <div className="w-10 h-10 mb-4 rounded-md bg-pink-100 flex items-center justify-center">
//               <Shield className="w-5 h-5 text-pink-500" />
//             </div>
//             <h3 className="font-semibold text-gray-900 mb-2">
//               Secure & Private
//             </h3>
//             <p className="text-sm text-gray-600 leading-relaxed">
//               Your health data is protected with industry-standard security and
//               privacy.
//             </p>
//           </div>

//           <div className="p-6 rounded-xl border border-gray-200 bg-gray-50 hover:shadow-md transition">
//             <div className="w-10 h-10 mb-4 rounded-md bg-blue-100 flex items-center justify-center">
//               <TrendingUp className="w-5 h-5 text-blue-600" />
//             </div>
//             <h3 className="font-semibold text-gray-900 mb-2">
//               Cutting-Edge Research
//             </h3>
//             <p className="text-sm text-gray-600 leading-relaxed">
//               Access the latest clinical trials and participate in
//               groundbreaking studies.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-gray-200 bg-gray-50 py-12 px-6">
//         <div className="max-w-6xl mx-auto">
//           <div className="grid md:grid-cols-4 gap-8 mb-8">
//             <div>
//               <div className="flex items-center gap-2 mb-4">
//                 <div className="w-8 h-8 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold">
//                   C
//                 </div>
//                 <span className="font-semibold text-gray-900">CuraLink</span>
//               </div>
//               <p className="text-sm text-gray-600">
//                 Connecting patients and researchers through clinical trials.
//               </p>
//             </div>
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Features
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Pricing
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Security
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     About
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Blog
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Contact
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
//               <ul className="space-y-2 text-sm text-gray-600">
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Privacy
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Terms
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#" className="hover:text-indigo-600">
//                     Cookies
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>
//           <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
//             © 2025 CuraLink. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Users,
  Microscope,
  Heart,
  TrendingUp,
  Shield,
} from "lucide-react";

export default function LandingPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-pink-50 to-blue-50 text-gray-900 relative overflow-hidden">
      {/* Floating decorative circles */}
      <div className="absolute w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -top-32 -left-32 animate-blob"></div>
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -bottom-32 -right-32 animate-blob animation-delay-2000"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-linear-to-b from-indigo-50 to-blue-50 border-b border-gray-200 sticky top-0 z-20 shadow-md backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
            C
          </div>
          <span className="text-xl font-semibold text-gray-800">CuraLink</span>
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-indigo-600 transition">
            Features
          </a>
          <a href="#about" className="hover:text-indigo-600 transition">
            About
          </a>
          <a href="#contact" className="hover:text-indigo-600 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-28 px-6 max-w-5xl mx-auto relative z-10">
        {/* <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-900 drop-shadow-lg">
          CuraLink
        </h1>  */}
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg gradient-animated">
          CuraLink
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-sm">
          CuraLink bridges the gap between patients seeking treatment options
          and researchers advancing medical science. Discover trials, join
          communities, and shape the future of healthcare.
        </p>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Patient Card */}
          <div
            onClick={() => setSelectedRole("patient")}
            className={`p-8 rounded-3xl backdrop-blur-md bg-white/40 border border-white/30 cursor-pointer transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 ${
              selectedRole === "patient" ? "ring-2 ring-indigo-400" : ""
            }`}
          >
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              I’m a Patient
            </h3>
            <p className="text-gray-700 mb-6 text-sm leading-relaxed">
              Search for clinical trials, connect with healthcare experts, and
              take control of your health journey.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-700">
              <li>• Find trials matching your condition</li>
              <li>• Connect with health experts</li>
              <li>• Join supportive communities</li>
            </ul>
            <button
              onClick={() => navigate("/patient/onboarding")}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold hover:from-indigo-600 hover:to-purple-600 transition shadow-lg hover:shadow-xl"
            >
              Get Started <ArrowRight className="inline-block ml-2 w-4 h-4" />
            </button>
          </div>

          {/* Researcher Card */}
          <div
            onClick={() => setSelectedRole("researcher")}
            className={`p-8 rounded-3xl backdrop-blur-md bg-white/40 border border-white/30 cursor-pointer transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 ${
              selectedRole === "researcher" ? "ring-2 ring-pink-400" : ""
            }`}
          >
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center shadow-lg">
                <Microscope className="w-6 h-6 text-pink-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              I’m a Researcher
            </h3>
            <p className="text-gray-700 mb-6 text-sm leading-relaxed">
              Manage clinical trials, recruit participants, and accelerate
              medical research.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-gray-700">
              <li>• Create and manage trials</li>
              <li>• Track participant recruitment</li>
              <li>• Share research findings</li>
            </ul>
            <button
              onClick={() => navigate("/researcher/onboarding")}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold hover:from-pink-600 hover:to-red-600 transition shadow-lg hover:shadow-xl"
            >
              Get Started <ArrowRight className="inline-block ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 border-t border-gray-200 bg-gradient-to-r from-indigo-50 via-pink-50 to-blue-50"
      >
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16 drop-shadow-lg">
          Why Choose CuraLink?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-50 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mb-4 rounded-full bg-indigo-200 flex items-center justify-center shadow-md">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Vibrant Community</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Join discussions, share experiences, and support others on similar
              journeys.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-100 to-pink-50 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mb-4 rounded-full bg-pink-200 flex items-center justify-center shadow-md">
              <Shield className="w-6 h-6 text-pink-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Secure & Private</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Your health data is protected with industry-standard security and
              privacy.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 mb-4 rounded-full bg-blue-200 flex items-center justify-center shadow-md">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">
              Cutting-Edge Research
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Access the latest clinical trials and participate in
              groundbreaking studies.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-300 bg-gradient-to-r from-indigo-50 via-pink-50 to-blue-50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                  C
                </div>
                <span className="font-semibold text-gray-900">CuraLink</span>
              </div>
              <p className="text-sm text-gray-700">
                Connecting patients and researchers through clinical trials.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-600 transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-6 text-center text-sm text-gray-500">
            © 2025 CuraLink. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Animation */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          .animate-blob {
            animation: blob 8s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
        `}
      </style>
    </div>
  );
}
