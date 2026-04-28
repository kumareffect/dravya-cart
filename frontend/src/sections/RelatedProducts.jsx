import { ChevronLeft, ChevronRight } from 'lucide-react';

const audioProducts = [
  {
    id: 1,
    name: "Sonic Carry Pro",
    category: "Portable Speaker",
    price: 189.00,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
  {
    id: 2,
    name: "AirLink Buds V2",
    category: "In-Ear Wireless",
    price: 129.00,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600",
  },
  {
    id: 3,
    name: "Wave Studio Mic",
    category: "Broadcast Mic",
    price: 249.00,
    image: "https://images.unsplash.com/photo-1583394838339-ac0c3c8d3e5e?w=600",
  },
  {
    id: 4,
    name: "Classic Spin LP",
    category: "Turntable",
    price: 415.00,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
  },
];

const RelatedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-semibold text-[#001F3F]">Elevate Your Audio</h2>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-50 transition-colors bg-[#FF8C00] text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {audioProducts.map((product) => (
            <div 
              key={product.id}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 mb-5 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="px-2">
                <h3 className="font-semibold text-xl text-gray-900 group-hover:text-[#FF8C00] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{product.category}</p>
                
                <p className="text-2xl font-semibold text-gray-900 mt-4">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
