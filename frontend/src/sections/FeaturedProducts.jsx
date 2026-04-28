import { ShoppingCart } from 'lucide-react';

const featuredProducts = [
  {
    id: 1,
    name: "Aero-Core Performance",
    category: "Technical Footwear",
    price: 180.00,
    oldPrice: 240.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    badge: "SALE",
    bgColor: "bg-red-100",
  },
  {
    id: 2,
    name: "Chronos Series 4",
    category: "Personal Tech",
    price: 329.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    badge: null,
    bgColor: "bg-gray-100",
  },
  {
    id: 3,
    name: "Aura Wireless Over-Ear",
    category: "Audio Engineering",
    price: 295.00,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    badge: null,
    bgColor: "bg-yellow-100",
  },
  {
    id: 4,
    name: "Verve Studio Reference",
    category: "Professional Audio",
    price: 450.00,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    badge: "NEW",
    bgColor: "bg-amber-100",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>

          {/* Tabs */}
          <div className="flex gap-6 mt-4 md:mt-0 text-sm font-medium">
            <span className="text-[#FF8C00] border-b-2 border-[#FF8C00] pb-2 cursor-pointer">Trending</span>
            <span className="text-gray-500 hover:text-gray-900 cursor-pointer pb-2">Newest</span>
            <span className="text-gray-500 hover:text-gray-900 cursor-pointer pb-2">Limited</span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              
              {/* Image Container */}
              <div className={`relative h-64 rounded-2xl overflow-hidden mb-4 flex items-center justify-center ${product.bgColor}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-3 left-3 ${product.badge === 'SALE' ? 'bg-red-600' : 'bg-blue-600'} text-white text-xs font-bold px-3 py-1 rounded`}>
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div>
                <h3 className="font-semibold text-sm text-gray-900">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-xs mt-1">{product.category}</p>

                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through ml-2">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                    <ShoppingCart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
