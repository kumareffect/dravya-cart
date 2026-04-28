import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Premium Wireless Headphones",
      category: "AUDIO • CHARCOAL",
      price: 299.00,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    },
    {
      id: 2,
      name: "Minimalist Leather Watch",
      category: "ACCESSORIES • TAN",
      price: 145.00,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    },
    {
      id: 3,
      name: "Vintage Instant Camera",
      category: "PHOTOGRAPHY • LEMON",
      price: 89.00,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300",
    },
  ]);

  const updateQuantity = (id, newQuantity) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-semibold text-[#001F3F]">Your Shopping Bag</h1>
          <p className="text-gray-600 mt-2">You have {cartItems.length} items in your cart.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Cart Items */}
          <div className="lg:col-span-7 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 flex gap-6 shadow-sm">
                {/* Product Image */}
                <div className="w-28 h-28 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.category}</p>

                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 text-sm flex items-center gap-1 mt-4 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>

                {/* Price & Quantity */}
                <div className="text-right flex flex-col justify-between">
                  <div>
                    <p className="text-xl font-semibold text-gray-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center border border-gray-300 rounded-2xl">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-4 py-2 hover:bg-gray-100 rounded-l-2xl"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="px-6 font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100 rounded-r-2xl"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <a href="/" className="inline-flex items-center gap-2 text-[#FF8C00] hover:text-orange-700 font-medium mt-6">
              <ArrowLeft size={18} />
              Continue Shopping
            </a>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 sticky top-6">
              <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <hr className="my-6" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {/* Promo Code */}
              <div className="mt-8 flex gap-3">
                <input 
                  type="text" 
                  placeholder="Promo code" 
                  className="flex-1 px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-violet-500"
                />
                <button className="px-8 bg-gray-900 text-white rounded-2xl font-medium hover:bg-black transition-colors">
                  APPLY
                </button>
              </div>

              {/* Checkout Button */}
              <button className="mt-8 w-full bg-[#FF8C00] hover:bg-orange-600 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg">
                Proceed to Checkout →
              </button>

              {/* Trust Badges */}
              <div className="mt-6 text-xs text-gray-500 space-y-2">
                <div className="flex items-center gap-2">
                  <span>🔒</span>
                  Secure 256-bit SSL encrypted checkout
                </div>
                <div className="flex items-center gap-2">
                  🌱
                  Free carbon-neutral shipping
                </div>
              </div>

              {/* Member Reward */}
              <div className="mt-8 bg-orange-50 border border-[#FF8C00] rounded-2xl p-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <p className="font-semibold text-[#FF8C00]">Earn Rewards</p>
                    <p className="text-gray-700">Get 672 points on this purchase!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
