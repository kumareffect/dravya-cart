const newArrivals = [
  {
    id: 1,
    name: "Havit HV-G69 USB Gamepad",
    price: 29.00,
    oldPrice: 59.00,
    rating: 5,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600",
  },
  {
    id: 2,
    name: "iPhone 14 Plus, 6/128GB",
    price: 99.00,
    oldPrice: 699.00,
    rating: 4,
    reviews: 5,
    image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=600",
  },
  {
    id: 3,
    name: "Apple iMac M1 24-inch 2021",
    price: 299.00,
    oldPrice: 599.00,
    rating: 5,
    reviews: 5,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
  },
  {
    id: 4,
    name: "MacBook Air M1 chip, 8/256GB",
    price: 29.00,
    oldPrice: 599.00,
    rating: 4,
    reviews: 4,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
  },
];

const BestSeller = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="text-xl">📦</span>
            <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
          </div>
          <button className="text-[#FF8C00] font-medium text-sm hover:underline">View All</button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              
              {/* Image Container */}
              <div className="h-56 bg-gray-100 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Product Info */}
              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex text-orange-400">
                    {[...Array(product.rating)].map((_, i) => <span key={i} className="text-sm">★</span>)}
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews})</span>
                </div>

                <h3 className="font-medium text-sm text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
