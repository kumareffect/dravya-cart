import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    id: 1,
    title: "Televisions",
    icon: "📺",
    slug: "televisions"
  },
  {
    id: 2,
    title: "Laptop & PC",
    icon: "💻",
    slug: "laptop-pc"
  },
  {
    id: 3,
    title: "Mobile & Tablets",
    icon: "📱",
    slug: "mobile-tablets"
  },
  {
    id: 4,
    title: "Games & Videos",
    icon: "🎮",
    slug: "games-videos"
  },
  {
    id: 5,
    title: "Home Appliances",
    icon: "🏠",
    slug: "home-appliances"
  },
  {
    id: 6,
    title: "Health & Sports",
    icon: "⚽",
    slug: "health-sports"
  },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/category/${category.slug}`);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[#FF8C00] font-bold text-sm mb-2 flex items-center gap-2">
              <span className="text-xl">◆</span> Categories
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Grid - Icon Based */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleClick(category)}
              className="flex flex-col items-center gap-4 cursor-pointer group"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-4xl group-hover:bg-orange-50 transition-colors">
                {category.icon}
              </div>
              <p className="text-sm font-medium text-gray-900 text-center group-hover:text-[#FF8C00] transition-colors">
                {category.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
