import Navbar from "../components/Navbar";
import BestSeller from "../sections/BestSeller";
import Categories from "../sections/Categories";
import FeaturedProducts from "../sections/FeaturedProducts";
import Hero from "../sections/Hero";
import Promobanner from "../sections/Promobanner";
// import { Facebook, X, Instagram, Youtube } from "lucide-react";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <BestSeller />
      <Promobanner />

      {/* Footer */}

      <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span className="text-2xl">🛒</span>
                <span className="text-[#FF8C00]">Dravya</span><span className="text-black">Cart</span>
              </h2>

              <p className="mt-4 text-gray-600 leading-relaxed max-w-sm">
                All you need, in one cart. Shop premium essentials curated with soul, 
                delivered with precision.
              </p>

              <div className="flex gap-4 mt-8">
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center  hover:text-blue-600 transition-all"
                >
                  f
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center   hover:text-black transition-all"
                >
                  𝕏
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center  hover:text-pink-600 transition-all"
                >
                  📷
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center hover:text-red-600 transition-all"
                >
                  ▶︎
                </a>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-5">Quick Links</h3>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold text-gray-900 mb-5">
                Customer Care
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Return & Exchange
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#FF8C00] transition-colors"
                  >
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-semibold text-gray-900 mb-5">Newsletter</h3>
              <p className="text-gray-600 mb-6">
                Join for early access to curated collections and special events.
              </p>

              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-[#FF8C00] placeholder-gray-400"
                />
                <button className="w-full bg-[#FF8C00] hover:bg-orange-600 transition-colors text-white font-medium py-4 rounded-2xl">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2024 DravyaCart. All rights reserved.</p>

            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-700">
                Privacy
              </a>
              <a href="#" className="hover:text-gray-700">
                Terms
              </a>
              <a href="#" className="hover:text-gray-700">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
