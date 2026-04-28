import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Truck, ShieldCheck, Share2, Link2Icon } from 'lucide-react';
import Review from '../sections/Review';
import RelatedProducts from '../sections/RelatedProducts';
import Navbar from '../components/Navbar';
// import { Facebook, Instagram } from 'lucide-react';

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", // main headphones
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600",
    "https://images.unsplash.com/photo-1583394838339-ac0c3c8d3e5e?w=600",
  ];

  const colors = [
    { name: "Carbon Black", color: "#111111" },
    { name: "Matte Grey", color: "#888888" },
    { name: "Deep Purple", color: "#4F46E5" },
  ];

  return (
    <div className="max-w-7xl mx-auto ">

        <Navbar/>
        <div className='px-10 py-6'>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8">
        Shop → Electronics → Lumina Ultra Headphones
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        
        {/* Left: Image Section */}
        <div>
          {/* Main Image */}
          <div className="relative bg-black rounded-3xl overflow-hidden aspect-square mb-6 shadow-2xl">
            <img
              src={images[selectedImage]}
              alt="Lumina Ultra Wireless"
              className="w-full h-full object-cover"
            />
            
            {/* Premium Audio Badge */}
            <div className="absolute bottom-6 left-6 bg-[#FF8C00] text-white text-xs font-medium px-6 py-2 rounded-full">
              PREMIUM AUDIO
            </div>

            {/* Zoom Icon */}
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur p-3 rounded-full cursor-pointer hover:bg-white transition-colors">
              🔍
            </div>
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-4">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                  selectedImage === index 
                    ? 'border-[#FF8C00] scale-105' 
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img 
                  src={img} 
                  alt="" 
                  className="w-full h-full object-cover" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Information */}
        <div>
          {/* Badges */}
          <div className="flex items-center gap-3 mb-3">
            <span className="bg-emerald-100 text-emerald-700 px-4 py-1 text-xs font-medium rounded-full">
              EDITOR'S CHOICE
            </span>
            <span className="bg-emerald-100 text-emerald-700 px-4 py-1 text-xs font-medium rounded-full">
              In Stock
            </span>
          </div>

          {/* Product Title */}
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Lumina Ultra Wireless
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex text-amber-400 text-2xl">★★★★☆</div>
            <span className="text-gray-600 font-medium">4.8 (1.2k Reviews)</span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-4xl font-semibold text-gray-900">$299.00</span>
            <span className="text-2xl text-gray-400 line-through">$349.00</span>
            <span className="bg-orange-100 text-orange-700 px-4 py-1 text-sm font-medium rounded-full">
              SAVE 15%
            </span>
          </div>

          {/* Description */}
          <p className="mt-8 text-gray-600 leading-relaxed text-lg">
            Experience sound in its purest form. The Lumina Ultra features adaptive active noise 
            cancellation, custom-tuned spatial audio, and an industry-leading 40-hour battery life. 
            Designed for those who refuse to compromise on clarity and comfort.
          </p>

          {/* Features */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-emerald-500">✔</span>
              <span>Premium Titanium Drivers</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-emerald-500">✔</span>
              <span>Hybrid ANC Technology</span>
            </div>
          </div>

          {/* Color Selection */}
          <div className="mt-10">
            <p className="text-sm font-medium text-gray-700 mb-3">COLOR: CARBON BLACK</p>
            <div className="flex gap-4">
              {colors.map((col, index) => (
                <button
                  key={index}
                  className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-gray-900 transition-all"
                  style={{ backgroundColor: col.color }}
                />
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="mt-10 flex items-center gap-6">
            <div className="flex items-center border border-gray-300 rounded-2xl">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="px-6 py-4 hover:bg-gray-100 rounded-l-2xl transition-colors"
              >
                <Minus size={18} />
              </button>
              <span className="px-10 font-semibold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="px-6 py-4 hover:bg-gray-100 rounded-r-2xl transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>

            <button className="flex-1 bg-[#FF8C00] hover:bg-orange-600 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors shadow-lg">
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>

          <button className="mt-4 w-full border-2 border-[#001F3F] hover:bg-[#001F3F] hover:text-white font-semibold py-4 rounded-2xl transition-all">
            Buy Now
          </button>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-10 mt-12 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Truck size={20} />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} />
              <span>2 Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
      </div>

      <Review/>
      <RelatedProducts/>

      <footer className="bg-[#f8f9fa] py-12 ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* DravyaCart Brand */}
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold">
              <span className="text-[#FF8C00]">Dravya</span><span className="text-[#001F3F]">Cart</span>
            </h2>
            
            <p className="mt-4 text-gray-600 leading-relaxed max-w-sm">
              All you need, in one cart. Premium essentials curated with soul, delivered with precision.
            </p>
          </div>

          {/* DISCOVER */}
          <div className="md:col-span-2">
            <h3 className="font-semibold text-gray-900 mb-5">DISCOVER</h3>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">Featured Collections</a></li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div className="md:col-span-3">
            <h3 className="font-semibold text-gray-900 mb-5">SUPPORT</h3>
            <ul className="space-y-3 text-gray-600">
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-[#FF8C00] transition-colors">Shipping Info</a></li>
            </ul>
          </div>

          {/* STAY CONNECTED */}
          <div className="md:col-span-3">
            <h3 className="font-semibold text-gray-900 mb-5">STAY CONNECTED</h3>
            
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-white transition-colors"
              >
            <Link2Icon className="w-5 h-5 text-gray-600" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-white transition-colors"
              >
                <Share2 className="w-5 h-5 text-gray-600" />
              </a>
            </div>

            <p className="text-xs text-gray-500 mt-8">
              © 2024 DravyaCart. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
    </div>
  );
};

export default ProductDetails;
