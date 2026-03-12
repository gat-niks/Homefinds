import React, { useState, useEffect } from 'react';
import { Search, Heart, Share2, ShoppingBag, Moon, Sun, Menu, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

// --- Mock Data ---
const CATEGORIES = ['All', 'Home Gadgets', 'Beauty', 'Tech', 'Kitchen', 'Lifestyle'];

const PRODUCTS = [
  {
    id: 1,
    title: 'Smart LED Desk Lamp with Wireless Charger',
    image: 'https://picsum.photos/seed/lamp/400/500',
    price: 39.99,
    benefits: ['Adjustable brightness', 'Fast wireless charging', 'Eye-caring light'],
    category: 'Tech',
    trending: true,
  },
  {
    id: 2,
    title: 'Aesthetic Ceramic Matcha Bowl Set',
    image: 'https://picsum.photos/seed/matcha/400/300',
    price: 24.50,
    benefits: ['Handcrafted ceramic', 'Includes bamboo whisk', 'Perfect for gifts'],
    category: 'Kitchen',
    trending: false,
  },
  {
    id: 3,
    title: 'Ultrasonic Essential Oil Diffuser',
    image: 'https://picsum.photos/seed/diffuser/400/600',
    price: 29.99,
    benefits: ['7 color LED lights', 'Auto shut-off', 'Whisper quiet'],
    category: 'Home Gadgets',
    trending: true,
  },
  {
    id: 4,
    title: 'Viral Heatless Hair Curler Set',
    image: 'https://picsum.photos/seed/hair/400/400',
    price: 15.99,
    benefits: ['No heat damage', 'Comfortable to sleep in', 'Silk material'],
    category: 'Beauty',
    trending: true,
  },
  {
    id: 5,
    title: 'Minimalist Digital Wall Clock',
    image: 'https://picsum.photos/seed/clock/400/350',
    price: 19.99,
    benefits: ['Auto-dimming', 'Large display', 'Modern design'],
    category: 'Home Gadgets',
    trending: false,
  },
  {
    id: 6,
    title: 'Ergonomic Laptop Stand',
    image: 'https://picsum.photos/seed/laptopstand/400/450',
    price: 34.99,
    benefits: ['Adjustable height', 'Aluminum alloy', 'Improves posture'],
    category: 'Tech',
    trending: false,
  },
  {
    id: 7,
    title: 'Reusable Silicone Storage Bags',
    image: 'https://picsum.photos/seed/bags/400/300',
    price: 22.00,
    benefits: ['Eco-friendly', 'Leakproof', 'Dishwasher safe'],
    category: 'Kitchen',
    trending: false,
  },
  {
    id: 8,
    title: 'Gua Sha & Jade Roller Set',
    image: 'https://picsum.photos/seed/guasha/400/550',
    price: 18.50,
    benefits: ['Reduces puffiness', 'Promotes circulation', 'Real jade stone'],
    category: 'Beauty',
    trending: true,
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedItems, setSavedItems] = useState<number[]>([]);

  // Toggle dark mode class on html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleSave = (id: number) => {
    setSavedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-zinc-950 text-zinc-50' : 'bg-zinc-50 text-zinc-900'}`}>
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <ShoppingBag size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">HomeFinds</h1>
          </div>

          <div className="flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-zinc-400" />
            </div>
            <input
              type="text"
              placeholder="Search trending products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border-transparent focus:bg-white dark:focus:bg-zinc-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none text-sm"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors relative">
              <Heart size={20} />
              {savedItems.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
              )}
            </button>
            <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors sm:hidden">
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto no-scrollbar">
          <div className="flex gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Daily Trending Section */}
        {activeCategory === 'All' && !searchQuery && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-rose-500" size={24} />
              <h2 className="text-2xl font-bold tracking-tight">Daily Trending</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRODUCTS.filter(p => p.trending).slice(0, 2).map((product) => (
                <motion.div
                  key={`trending-${product.id}`}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row h-full"
                >
                  <div className="w-full sm:w-2/5 h-48 sm:h-auto relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <Sparkles size={12} /> Hot Deal
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-2 uppercase tracking-wider">{product.category}</p>
                      <h3 className="text-lg font-bold mb-2 line-clamp-2">{product.title}</h3>
                      <ul className="space-y-1 mb-4">
                        {product.benefits.slice(0, 2).map((benefit, i) => (
                          <li key={i} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-zinc-400"></span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xl font-bold">${product.price}</span>
                      <button className="bg-amber-400 hover:bg-amber-500 text-amber-950 px-5 py-2 rounded-full font-semibold text-sm transition-colors shadow-sm">
                        Buy on Amazon
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Pinterest-style Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="break-inside-avoid bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800 group"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                      <Share2 size={18} />
                    </button>
                    <button
                      onClick={() => toggleSave(product.id)}
                      className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
                    >
                      <Heart size={18} className={savedItems.includes(product.id) ? "fill-rose-500 text-rose-500" : ""} />
                    </button>
                  </div>
                  <button className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300">
                    Buy on Amazon
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold text-sm leading-tight line-clamp-2">{product.title}</h3>
                  <span className="font-bold text-sm whitespace-nowrap">${product.price}</span>
                </div>
                <ul className="space-y-1 mb-3">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="text-xs text-zinc-500 dark:text-zinc-400 flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-600 mt-1.5 shrink-0"></span>
                      <span className="line-clamp-1">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 mb-4">
              <Search size={24} className="text-zinc-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">No products found</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Try adjusting your search or category filter.</p>
          </div>
        )}
      </main>
    </div>
  );
}
