import { ShoppingBag, BookOpen } from 'lucide-react';
import hero from "../assets/hero.png"

const Hero = () => {
  return (
    <section className="relative bg-gray-100 pt-12 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          
          {/* Left Content */}
          <div className="space-y-6 z-10">
            
            <div className="flex items-center gap-2 text-[#FF8C00] font-bold text-sm">
              <span className="text-lg">◆</span>
              NEW SEASON 2024
            </div>

            <h1 className="text-5xl md:text-6xl font-black leading-tight text-gray-900">
              All You Need,<br />
              <span className="text-[#FF8C00]">In One Cart</span>
            </h1>

            <p className="text-gray-700 text-base leading-relaxed max-w-md">
              Experience premium shopping with DravyaCart's curated collection. From lifestyle essentials to exclusive finds, everything is delivered with unmatched precision and care.
            </p>

            <div className="flex gap-4 pt-4">
              <button className="bg-[#FF8C00] hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 transition-colors">
                <ShoppingBag className="w-5 h-5" />
                Shop Now
              </button>

              <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 transition-colors">
                <BookOpen className="w-5 h-5" />
                Explore Collections
              </button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-50 to-orange-50">
            <img 
              src={hero}
              alt="Modern living space"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* Info Cards Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="text-3xl">👑</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Curated Quality</p>
              <p className="text-gray-500 text-xs">Handpicked by experts</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-3xl">🚚</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Fast & Reliable</p>
              <p className="text-gray-500 text-xs">Speedy delivery you can trust</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-3xl">↩️</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Easy Returns</p>
              <p className="text-gray-500 text-xs">Hassle-free return policy</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-3xl">🔒</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Secure Payments</p>
              <p className="text-gray-500 text-xs">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
