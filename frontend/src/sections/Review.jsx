import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Marcus Sterling",
    role: "Sound Engineer, Audiolabs",
    rating: 5,
    comment: "The soundstage on the Lumina Ultra is exceptionally wide for closed-back headphones. I use them for monitoring on the go, and the ANC is scary good – it creates a complete vacuum even in a busy terminal.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Elena J.",
    role: "",
    rating: 5,
    comment: "Best battery life I've ever experienced. I charge them once a week and use them for 6+ hours a day.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    initial: "EJ"
  },
  {
    id: 3,
    name: "Thomas K.",
    role: "",
    rating: 5,
    comment: "The materials feel incredibly premium. No squeaking, just solid high-end craftsmanship.",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    initial: "TK"
  },
  {
    id: 4,
    name: "Sarah M.",
    role: "",
    rating: 5,
    comment: "Surprisingly light for their size. The memory foam pads are like pillows for your ears.",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    initial: "SM"
  }
];

const Review = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="text-4xl font-semibold text-[#001F3F]">Customer Perspectives</h2>
            <p className="text-gray-600 mt-3 text-lg max-w-2xl">
              Hear from the community of professionals and enthusiasts who have 
              integrated Lumina into their workflow.
            </p>
          </div>
          <button className="mt-6 md:mt-0 text-[#FF8C00] font-medium hover:text-orange-600 transition-colors">
            Write a Review →
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Main Review */}
          <div className="lg:col-span-7 bg-gray-50 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <img 
                src={reviews[0].avatar} 
                alt={reviews[0].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-900">{reviews[0].name}</h4>
                <p className="text-sm text-gray-500">{reviews[0].role}</p>
              </div>
              <div className="ml-auto flex text-amber-400">
                {[...Array(reviews[0].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
            </div>
            
            <p className="text-gray-700 leading-relaxed text-lg">
              “{reviews[0].comment}”
            </p>
          </div>

          {/* Overall Rating Card */}
          <div className="lg:col-span-5 bg-[#FF8C00] text-white rounded-3xl p-8 flex flex-col shadow-lg">
            <div>
              <div className="text-6xl font-bold">4.8</div>
              <p className="text-lg mt-1">Overall Rating</p>
              <p className="text-orange-100 text-sm mt-1">Based on 1,248 reviews</p>
            </div>

            <div className="mt-auto space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm w-4">5★</span>
                <div className="flex-1 h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="w-[90%] h-full bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm w-4">4★</span>
                <div className="flex-1 h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="w-[10%] h-full bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Small Reviews */}
          <div className="lg:col-span-12 grid md:grid-cols-3 gap-6">
            {reviews.slice(1).map((review) => (
              <div key={review.id} className="bg-gray-50 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  {review.avatar ? (
                    <img 
                      src={review.avatar} 
                      alt={review.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-orange-100 text-[#FF8C00] rounded-full flex items-center justify-center font-semibold">
                      {review.initial}
                    </div>
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">{review.name}</h4>
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed">
                  “{review.comment}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Review;
