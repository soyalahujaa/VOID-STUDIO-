import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ArrowRight, Instagram, Twitter, Facebook, Search, ChevronRight } from 'lucide-react';
import { PRODUCTS, COLLECTIONS } from './constants';
import { Product } from './types';

// --- Components ---

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-brand-border py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden">
            <Menu size={24} />
          </button>
          <div className="hidden lg:flex gap-6 text-xs font-medium tracking-widest uppercase">
            <a href="#shop" className="hover:opacity-50 transition-opacity">Shop</a>
            <a href="#collections" className="hover:opacity-50 transition-opacity">Collections</a>
            <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
          </div>
        </div>

        <a href="/" className="text-2xl font-display font-bold tracking-tighter">VOID STUDIO</a>

        <div className="flex items-center gap-6">
          <button className="hidden md:block hover:opacity-50 transition-opacity">
            <Search size={20} />
          </button>
          <button onClick={onOpenCart} className="relative hover:opacity-50 transition-opacity">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-4xl font-display font-bold uppercase tracking-tighter">
              <a href="#shop" onClick={() => setIsMenuOpen(false)}>Shop</a>
              <a href="#collections" onClick={() => setIsMenuOpen(false)}>Collections</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard: React.FC<{ product: Product, onAddToCart: (p: Product) => void, onQuickView: (p: Product) => void }> = ({ product, onAddToCart, onQuickView }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="aspect-[3/4] overflow-hidden bg-zinc-100 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        {/* Quick View Button */}
        <button 
          onClick={() => onQuickView(product)}
          className="absolute bottom-4 left-4 right-4 bg-white text-black py-3 text-xs font-bold uppercase tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          Quick View
        </button>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-xs font-bold tracking-tight uppercase">{product.name}</h3>
          <p className="text-xs text-brand-muted mt-1 uppercase">{product.category}</p>
        </div>
        <p className="text-sm font-medium">${product.price}</p>
      </div>
      <button 
        onClick={() => onAddToCart(product)}
        className="mt-4 w-full border border-black py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
      >
        Add to Cart
      </button>
    </motion.div>
  );
};

const CartDrawer = ({ isOpen, onClose, cart, onRemove }: { isOpen: boolean, onClose: () => void, cart: Product[], onRemove: (id: string) => void }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[80] p-8 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-display font-bold uppercase tracking-tighter">Your Bag ({cart.length})</h2>
              <button onClick={onClose}><X size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-brand-muted">
                  <ShoppingBag size={48} strokeWidth={1} className="mb-4 opacity-20" />
                  <p className="text-sm uppercase tracking-widest">Your bag is empty</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="flex gap-4 border-b border-brand-border pb-6">
                    <div className="w-20 h-24 bg-zinc-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs font-bold uppercase">{item.name}</h3>
                        <p className="text-xs text-brand-muted mt-1">${item.price}</p>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-[10px] uppercase font-bold tracking-widest text-red-500 text-left"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-8 pt-8 border-t border-brand-border">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest">Subtotal</span>
                  <span className="text-xl font-display font-bold">${total}</span>
                </div>
                <button className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const QuickViewModal = ({ product, isOpen, onClose, onAddToCart }: { product: Product | null, isOpen: boolean, onClose: () => void, onAddToCart: (p: Product) => void }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[90]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-white z-[100] overflow-hidden shadow-2xl md:flex h-[90vh] md:h-auto"
          >
            <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full"><X size={20} /></button>
            
            <div className="md:w-1/2 bg-zinc-100 h-64 md:h-auto">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-2">{product.category}</p>
              <h2 className="text-3xl font-display font-bold uppercase tracking-tighter mb-4 leading-none">{product.name}</h2>
              <p className="text-2xl font-display mb-6">${product.price}</p>
              <p className="text-sm text-brand-muted mb-8 leading-relaxed">
                {product.description}
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button key={size} className="w-12 h-12 border border-brand-border flex items-center justify-center text-xs font-bold hover:border-black transition-colors">
                      {size}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const index = prev.findIndex(item => item.id === id);
      if (index !== -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-900">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1558191053-8edcb01e1da3?q=80&w=2000&auto=format&fit=crop" 
              alt="Hero" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="relative z-10 text-center px-6">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-6"
            >
              New Collection 2026
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-white text-6xl md:text-9xl font-display font-bold tracking-tighter uppercase leading-[0.85] mb-8"
            >
              The Void <br /> <span className="text-outline text-transparent">Archive</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <a 
                href="#shop" 
                className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300"
              >
                Shop Now <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold rotate-90">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </section>

        {/* Featured Collections */}
        <section id="collections" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] text-brand-muted uppercase mb-2">Categories</h2>
              <p className="text-4xl font-display font-bold uppercase tracking-tighter">Collections</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLLECTIONS.map((collection, idx) => (
              <motion.div 
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
              >
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl font-display font-bold uppercase tracking-tighter mb-1">{collection.name}</h3>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest font-medium flex items-center gap-2">
                    Explore <ChevronRight size={12} />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Shop Section */}
        <section id="shop" className="py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-xs font-bold tracking-[0.2em] text-brand-muted uppercase mb-2">Our Essentials</h2>
              <p className="text-5xl font-display font-bold uppercase tracking-tighter">Shop the Drop</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {PRODUCTS.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                  onQuickView={(p: Product) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-zinc-100 relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop" 
                  alt="Brand Story" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 w-2/3 aspect-square border-2 border-black -z-0 hidden md:block" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs font-bold tracking-[0.2em] text-brand-muted uppercase mb-6">Our Story</h2>
              <h3 className="text-5xl font-display font-bold uppercase tracking-tighter mb-8 leading-[0.9]">
                Born in the Void, <br /> Made for the Bold.
              </h3>
              <div className="space-y-6 text-brand-muted leading-relaxed max-w-lg">
                <p>
                  VOID STUDIO was established in 2026 with a singular vision: to redefine the modern T-shirt. We believe that the most basic garment in your wardrobe should be the most considered.
                </p>
                <p>
                  Our designs are inspired by brutalist architecture, digital subcultures, and the raw energy of urban life. Every piece is crafted with premium heavyweight cotton and a meticulous attention to fit.
                </p>
                <p>
                  We don't just make clothes; we create a uniform for those who navigate the space between the digital and the physical.
                </p>
              </div>
              <button className="mt-12 flex items-center gap-4 text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-2 hover:gap-6 transition-all">
                Read the Manifesto <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>
        </section>

        {/* Social / Newsletter */}
        <section className="py-24 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-xs font-bold tracking-[0.4em] uppercase mb-8 opacity-50">Join the Void</h2>
            <p className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-12 max-w-3xl mx-auto leading-none">
              Get exclusive access to limited drops and archive pieces.
            </p>
            <form className="max-w-md mx-auto flex gap-4">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="flex-1 bg-transparent border-b border-white/30 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-black px-8 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-white py-24 px-6 border-t border-brand-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <a href="/" className="text-2xl font-display font-bold tracking-tighter mb-6 block">VOID STUDIO</a>
            <p className="text-xs text-brand-muted leading-relaxed max-w-xs uppercase tracking-wider">
              Premium streetwear essentials crafted for the modern era. Designed in the void.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Navigation</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest">
              <li><a href="#shop" className="hover:opacity-50 transition-opacity">Shop All</a></li>
              <li><a href="#collections" className="hover:opacity-50 transition-opacity">Collections</a></li>
              <li><a href="#about" className="hover:opacity-50 transition-opacity">Our Story</a></li>
              <li><a href="#" className="hover:opacity-50 transition-opacity">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Support</h4>
            <ul className="space-y-4 text-xs font-medium uppercase tracking-widest">
              <li><a href="#" className="hover:opacity-50 transition-opacity">Shipping & Returns</a></li>
              <li><a href="#" className="hover:opacity-50 transition-opacity">Size Guide</a></li>
              <li><a href="#" className="hover:opacity-50 transition-opacity">Contact Us</a></li>
              <li><a href="#" className="hover:opacity-50 transition-opacity">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Social</h4>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-50 transition-opacity"><Instagram size={20} /></a>
              <a href="#" className="hover:opacity-50 transition-opacity"><Twitter size={20} /></a>
              <a href="#" className="hover:opacity-50 transition-opacity"><Facebook size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">
            © 2026 VOID STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-brand-muted">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={removeFromCart}
      />
      <QuickViewModal 
        product={quickViewProduct} 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      <style>{`
        .text-outline {
          -webkit-text-stroke: 1px white;
        }
        @media (max-width: 768px) {
          .text-outline {
            -webkit-text-stroke: 0.5px white;
          }
        }
      `}</style>
    </div>
  );
}
