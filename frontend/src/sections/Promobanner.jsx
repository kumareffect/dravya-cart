const Promobanner = () => {
  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Don't Miss Out Latest</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Trends & Offers</h3>
            <p className="text-base opacity-90">Register to receive special offers & discount codes</p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-full text-gray-900 placeholder-gray-500 flex-1 md:flex-initial outline-none min-w-64"
            />
            <button className="bg-white text-orange-500 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promobanner;
