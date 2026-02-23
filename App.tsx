import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Menu, X, Instagram, Facebook, Phone, Mail, 
  ShoppingBag, Award, Users, TrendingUp, Flower2, CheckCircle, ArrowRight, Heart
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { NAV_ITEMS, FEATURES, PRODUCTS, ROADMAP, GROWTH_DATA } from './constants';
import { Category, ProductItem } from './types';
import { AICoach } from './components/AICoach';

// --- Components ---

const RouteHandler: React.FC<{ onRouteChanged: () => void }> = ({ onRouteChanged }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    onRouteChanged();
  }, [pathname, onRouteChanged]);
  return null;
};

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 w-full z-40 transition-all duration-300" style={{ backgroundColor: 'rgba(11, 11, 13, 0.95)', borderBottom: '1px solid var(--ksb-border-soft)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 select-none group">
            <div className="relative w-10 h-10 flex items-center justify-center">
               <Flower2 className="w-10 h-10 absolute animate-pulse-slow group-hover:scale-110 transition-transform" style={{ color: 'var(--ksb-red)' }} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-white uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Gorgeous<span style={{ color: 'var(--ksb-red)' }}>Fit</span>
              </span>
              <span className="text-[10px] tracking-widest text-[var(--ksb-gold)] uppercase font-semibold">
                Train Gorgeous
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'text-[var(--ksb-red)]' 
                        : 'text-[var(--ksb-text-secondary)] hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--ksb-bg-secondary)] border-b border-[var(--ksb-border-strong)]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-[var(--ksb-bg-tertiary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--ksb-bg-secondary)] border-t border-[var(--ksb-border-soft)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
             <div className="flex items-center gap-2 mb-4">
              <Flower2 className="w-6 h-6" style={{ color: 'var(--ksb-red)' }} />
              <span className="text-xl font-bold text-white">
                Gorgeous<span style={{ color: 'var(--ksb-red)' }}>Fit</span>
              </span>
            </div>
            <p className="text-[var(--ksb-text-secondary)]">
              The intersection of fitness, fashion, and identity. 
              Proudly Rwandan.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-[var(--ksb-text-secondary)]">
                <Mail size={16} className="mr-2" />
                info@gorgeousfit.com
              </li>
              <li className="flex items-center text-[var(--ksb-text-secondary)]">
                <Instagram size={16} className="mr-2" />
                @GorgeousFit
              </li>
              <li className="flex items-center text-[var(--ksb-text-secondary)]">
                <Phone size={16} className="mr-2" />
                <a href="https://wa.me/250788921037" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ksb-red)] transition-colors">
                  +250 788 921 037 (WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map(item => (
                <Link key={item.label} to={item.href} className="text-[var(--ksb-text-secondary)] hover:text-[var(--ksb-red)] transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[var(--ksb-border-soft)] pt-8 text-center">
          <p className="text-[var(--ksb-text-muted)] text-sm">
            &copy; {new Date().getFullYear()} Gorgeous Fit. All rights reserved. Built for confidence.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Page Components ---

const HomePage: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="relative flex items-center justify-center min-h-[90vh] bg-[var(--ksb-bg-primary)]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=1920&auto=format&fit=crop" 
            alt="Fitness Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ksb-bg-primary)] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            <span className="block text-white">Look Strong.</span>
            <span className="block text-white">Feel Confident.</span>
            <span className="block" style={{ color: 'var(--ksb-red)' }}>Train Gorgeous.</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl" style={{ color: 'var(--ksb-text-secondary)' }}>
            Rwanda’s premier social commerce sportswear brand. Built for performance, designed for identity.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/products"
              className="px-8 py-4 rounded-lg font-bold text-lg transition-transform hover:scale-105 shadow-lg flex items-center justify-center"
              style={{ backgroundColor: 'var(--ksb-red)', color: 'white' }}
            >
              Shop The Drop
            </Link>
            <Link 
              to="/community"
              className="px-8 py-4 rounded-lg font-bold text-lg border-2 transition-colors hover:bg-white/10 flex items-center justify-center"
              style={{ borderColor: 'var(--ksb-gold)', color: 'var(--ksb-gold)' }}
            >
              Join Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[var(--ksb-bg-primary)]">
      <div className="bg-[var(--ksb-bg-secondary)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <div className="h-1 w-20 mx-auto" style={{ backgroundColor: 'var(--ksb-gold)' }}></div>
            <p className="mt-4 text-[var(--ksb-text-secondary)] max-w-2xl mx-auto leading-relaxed">
              Gorgeous Fit isn't just about clothes; it's about a mindset. We believe that when you look strong, you feel confident. 
              Our mission is to empower the Rwandan fitness community with high-quality, fashion-forward activewear that celebrates our identity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-xl border transition-all hover:-translate-y-2 hover:shadow-xl"
                style={{ 
                  backgroundColor: 'var(--ksb-bg-tertiary)',
                  borderColor: 'var(--ksb-border-soft)'
                }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(244, 196, 48, 0.1)' }}>
                  <CheckCircle className="w-6 h-6" style={{ color: 'var(--ksb-gold)' }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-[var(--ksb-text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductsPage: React.FC<{ 
  wishlist: string[]; 
  toggleWishlist: (e: React.MouseEvent, id: string) => void;
  selectedProduct: ProductItem | null;
  setSelectedProduct: (p: ProductItem | null) => void;
}> = ({ wishlist, toggleWishlist, selectedProduct, setSelectedProduct }) => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.WOMEN);

  return (
    <div className="pt-20 min-h-screen bg-[var(--ksb-bg-primary)]">
      <div className="py-12 bg-[var(--ksb-bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white">Latest Collections</h2>
              <p className="text-[var(--ksb-text-muted)] mt-2">Performance meets style.</p>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-6 md:mt-0">
              <button
                onClick={() => setActiveCategory(Category.WOMEN)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeCategory === Category.WOMEN ? 'text-black' : 'text-white border border-[var(--ksb-border-strong)]'}`}
                style={{ backgroundColor: activeCategory === Category.WOMEN ? 'var(--ksb-gold)' : 'transparent' }}
              >
                Women
              </button>
              <button
                onClick={() => setActiveCategory(Category.MEN)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeCategory === Category.MEN ? 'text-white' : 'text-white border border-[var(--ksb-border-strong)]'}`}
                style={{ backgroundColor: activeCategory === Category.MEN ? 'var(--ksb-red)' : 'transparent' }}
              >
                Men
              </button>
              <button
                onClick={() => setActiveCategory(Category.ACCESSORIES)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeCategory === Category.ACCESSORIES ? 'text-black' : 'text-white border border-[var(--ksb-border-strong)]'}`}
                style={{ backgroundColor: activeCategory === Category.ACCESSORIES ? '#fff' : 'transparent' }}
              >
                Accessories
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => p.category === activeCategory).map((product) => {
              const isInWishlist = wishlist.includes(product.id);
              return (
                <div 
                  key={product.id} 
                  className="group relative cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[var(--ksb-bg-secondary)] border border-[var(--ksb-border-soft)] relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Wishlist Button (Card) */}
                    <button
                      onClick={(e) => toggleWishlist(e, product.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-[var(--ksb-bg-secondary)] transition-all z-20 backdrop-blur-sm"
                      aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart 
                        size={18} 
                        className={`transition-colors ${isInWishlist ? "fill-[var(--ksb-red)] text-[var(--ksb-red)]" : "text-white"}`}
                      />
                    </button>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none group-hover:pointer-events-auto">
                       <button className="px-6 py-2 bg-white text-black font-bold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-xl">
                         View Item
                       </button>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ksb-text-secondary)]">{product.price}</p>
                    </div>
                    <p className="text-xs font-medium px-2 py-1 rounded bg-[var(--ksb-bg-tertiary)] border border-[var(--ksb-gold)]" style={{ color: 'var(--ksb-gold)' }}>In Stock</p>
                  </div>
                </div>
              );
            })}
            {PRODUCTS.filter(p => p.category === activeCategory).length === 0 && (
              <div className="col-span-full text-center py-10">
                <p className="text-[var(--ksb-text-secondary)]">No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div 
            className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
            style={{ backgroundColor: 'var(--ksb-bg-secondary)', border: '1px solid var(--ksb-border-strong)' }}
          >
             <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-[var(--ksb-red)] transition-colors"
              >
                <X size={24} />
              </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
              <span className="text-[var(--ksb-gold)] font-bold text-sm tracking-widest mb-2">{selectedProduct.category}</span>
              <h2 className="text-3xl font-bold text-white mb-2">{selectedProduct.name}</h2>
              <p className="text-2xl font-bold mb-6" style={{ color: 'var(--ksb-red)' }}>{selectedProduct.price}</p>
              
              <p className="text-[var(--ksb-text-secondary)] mb-8 leading-relaxed">
                {selectedProduct.description}
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 mb-4">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button key={size} className="w-10 h-10 rounded border border-[var(--ksb-border-soft)] hover:border-[var(--ksb-gold)] hover:text-[var(--ksb-gold)] text-[var(--ksb-text-secondary)] transition-colors">
                      {size}
                    </button>
                  ))}
                </div>

                <a 
                  href={`https://wa.me/250788921037?text=Hi! I am interested in buying the ${selectedProduct.name} for ${selectedProduct.price}.`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-transform hover:scale-105"
                  style={{ backgroundColor: '#25D366', color: 'white' }}
                >
                  <Phone size={20} />
                  Order on WhatsApp
                </a>

                <button
                  onClick={(e) => toggleWishlist(e, selectedProduct.id)}
                  className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all border-2 ${
                    wishlist.includes(selectedProduct.id)
                      ? 'border-[var(--ksb-red)] text-[var(--ksb-red)] bg-[var(--ksb-red)]/10'
                      : 'border-[var(--ksb-border-soft)] text-[var(--ksb-text-secondary)] hover:border-[var(--ksb-gold)] hover:text-[var(--ksb-gold)]'
                  }`}
                >
                  <Heart 
                    size={20} 
                    className={wishlist.includes(selectedProduct.id) ? "fill-current" : ""}
                  />
                  {wishlist.includes(selectedProduct.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </button>
                
                <p className="text-center text-xs text-[var(--ksb-text-muted)] mt-2">
                  Instant order processing. Pay via MoMo or Cash on Delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CommunityPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[var(--ksb-bg-primary)]">
      {/* Community Section */}
      <section className="py-20 bg-[var(--ksb-bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Social Commerce First</h2>
              <p className="text-[var(--ksb-text-secondary)] mb-8 text-lg">
                Gorgeous Fit is built for the digital generation. We meet you where you already are.
                Join our live sessions, shop directly on Instagram, or chat with us on WhatsApp.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[var(--ksb-bg-tertiary)] flex items-center gap-3">
                  <Instagram className="text-[#E1306C]" />
                  <span className="text-white font-medium">Instagram Shop</span>
                </div>
                <div className="p-4 rounded-lg bg-[var(--ksb-bg-tertiary)] flex items-center gap-3">
                  <span className="font-bold text-white text-lg">TikTok</span>
                  <span className="text-white font-medium">Live Drops</span>
                </div>
                <div className="p-4 rounded-lg bg-[var(--ksb-bg-tertiary)] flex items-center gap-3">
                  <Facebook className="text-[#1877F2]" />
                  <span className="text-white font-medium">Marketplace</span>
                </div>
                <a 
                  href="https://wa.me/250788921037"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-lg bg-[var(--ksb-bg-tertiary)] flex items-center gap-3 hover:bg-[var(--ksb-border-soft)] transition-colors cursor-pointer"
                >
                  <Phone className="text-[#25D366]" />
                  <span className="text-white font-medium">WhatsApp Direct</span>
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl blur-lg opacity-30" style={{ backgroundColor: 'var(--ksb-red)' }}></div>
              <div className="relative rounded-xl overflow-hidden border border-[var(--ksb-border-soft)] bg-[var(--ksb-bg-tertiary)] p-8">
                <div className="text-center mb-8">
                  <Users className="w-12 h-12 mx-auto mb-4 text-[var(--ksb-gold)]" />
                  <h3 className="text-2xl font-bold text-white">Join the Movement</h3>
                  <p className="text-[var(--ksb-text-muted)]">Train with confidence. Train with us.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded bg-[var(--ksb-bg-secondary)]">
                    <span className="text-[var(--ksb-text-secondary)]">Active Customers</span>
                    <span className="text-white font-bold">1,000+</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded bg-[var(--ksb-bg-secondary)]">
                    <span className="text-[var(--ksb-text-secondary)]">Partner Gyms</span>
                    <span className="text-white font-bold">15+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap & Growth */}
      <section className="py-20 bg-[var(--ksb-bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Growth Roadmap</h2>
            <p className="mt-2 text-[var(--ksb-text-secondary)]">Our journey to becoming East Africa's #1.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {ROADMAP.map((phase, idx) => (
              <div key={idx} className="relative p-6 rounded-lg border border-[var(--ksb-border-soft)] bg-[var(--ksb-bg-tertiary)]">
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-bold bg-[var(--ksb-red)] text-white">
                  {phase.phase}
                </div>
                <h3 className="mt-4 text-xl font-bold text-white mb-4">{phase.title}</h3>
                <ul className="space-y-2">
                  {phase.items.map((item, i) => (
                    <li key={i} className="flex items-center text-[var(--ksb-text-secondary)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--ksb-gold)] mr-2"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Growth Chart */}
          <div className="bg-[var(--ksb-bg-secondary)] p-6 rounded-xl border border-[var(--ksb-border-soft)]">
             <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-[var(--ksb-green)]" />
                <h3 className="text-lg font-bold text-white">Active Customer Growth</h3>
             </div>
             <div style={{ width: '100%', height: 300, minWidth: 0, position: 'relative' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={GROWTH_DATA}>
                    <defs>
                      <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C4161C" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#C4161C" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2E2E33" />
                    <XAxis dataKey="month" stroke="#7A7A7A" />
                    <YAxis stroke="#7A7A7A" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1C1C20', border: '1px solid #2E2E33', color: '#fff' }}
                      itemStyle={{ color: '#F4C430' }}
                    />
                    <Area type="monotone" dataKey="customers" stroke="#C4161C" fillOpacity={1} fill="url(#colorCustomers)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[var(--ksb-bg-primary)]">
      <div className="py-20 bg-[var(--ksb-bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
            <p className="mt-2 text-[var(--ksb-text-secondary)]">We'd love to hear from you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 rounded-xl bg-[var(--ksb-bg-tertiary)] border border-[var(--ksb-border-soft)]">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--ksb-bg-secondary)] flex items-center justify-center text-[var(--ksb-red)]">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <p className="text-[var(--ksb-text-secondary)]">info@gorgeousfit.com</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--ksb-bg-secondary)] flex items-center justify-center text-[var(--ksb-green)]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">WhatsApp</p>
                      <p className="text-[var(--ksb-text-secondary)]">+250 788 921 037</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--ksb-bg-secondary)] flex items-center justify-center text-[var(--ksb-gold)]">
                      <ShoppingBag size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">Location</p>
                      <p className="text-[var(--ksb-text-secondary)]">Kigali, Rwanda<br/>Online Only (Showroom Coming Soon)</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="p-8 rounded-xl bg-[var(--ksb-bg-tertiary)] border border-[var(--ksb-border-soft)]">
              <h3 className="text-xl font-bold text-white mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-[var(--ksb-text-secondary)] mb-1">Name</label>
                  <input type="text" className="w-full p-3 rounded-lg bg-[var(--ksb-bg-secondary)] border border-[var(--ksb-border-soft)] text-white focus:border-[var(--ksb-red)] outline-none transition-colors" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--ksb-text-secondary)] mb-1">Email</label>
                  <input type="email" className="w-full p-3 rounded-lg bg-[var(--ksb-bg-secondary)] border border-[var(--ksb-border-soft)] text-white focus:border-[var(--ksb-red)] outline-none transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--ksb-text-secondary)] mb-1">Message</label>
                  <textarea rows={4} className="w-full p-3 rounded-lg bg-[var(--ksb-bg-secondary)] border border-[var(--ksb-border-soft)] text-white focus:border-[var(--ksb-red)] outline-none transition-colors" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full py-3 rounded-lg font-bold text-white bg-[var(--ksb-red)] hover:bg-[#A51217] transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  
  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ksb_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load wishlist", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ksb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col relative overflow-x-hidden">
        <RouteHandler onRouteChanged={() => setSelectedProduct(null)} />
        <Navigation />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route 
            path="/products" 
            element={
              <ProductsPage 
                wishlist={wishlist} 
                toggleWishlist={toggleWishlist}
                selectedProduct={selectedProduct}
                setSelectedProduct={setSelectedProduct}
              />
            } 
          />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>

        <Footer />
        <AICoach />
      </div>
    </HashRouter>
  );
};

export default App;