import React, { createContext, useContext, useState } from 'react';
import { ShoppingCart, Search, Menu } from 'lucide-react';

// Cart Context
const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return sum + price * item.quantity;
    }, 0).toFixed(2);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

// Main Store Component
function AcmeStore() {
  const { getTotalItems, setIsCartOpen, cart, isCartOpen, removeFromCart, updateQuantity, getTotalPrice, addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  
  const products = [
    {
      id: 1,
      name: 'Acme Circles T-Shirt',
      price: '$20.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965',
      href: '/product/acme-geometric-circles-t-shirt',
      large: true
    },
    {
      id: 2,
      name: 'Acme Drawstring Bag',
      price: '$12.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/bag-1-dark.png?v=1689796304',
      href: '/product/acme-drawstring-bag'
    },
    {
      id: 3,
      name: 'Acme Cup',
      price: '$15.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/cup-black.png?v=1690003088',
      href: '/product/acme-cup'
    },
  ];

  const carouselProducts = [
    {
      id: 4,
      name: 'Acme Mug',
      price: '$15.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/mug-1.png?v=1690003527',
      href: '/product/acme-mug'
    },
    {
      id: 5,
      name: 'Acme Hoodie',
      price: '$50.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/hoodie-1.png?v=1690003482',
      href: '/product/acme-hoodie'
    },
    {
      id: 6,
      name: 'Acme Baby Onesie',
      price: '$10.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/baby-onesie-beige-1.png?v=1690002632',
      href: '/product/acme-baby-onesie'
    },
    {
      id: 7,
      name: 'Acme Baby Cap',
      price: '$10.00',
      image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/baby-cap-black.png?v=1690002570',
      href: '/product/acme-baby-cap'
    }
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes carousel {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-carousel {
          animation: carousel 30s linear infinite;
        }
        .animate-carousel:hover {
          animation-play-state: paused;
        }
      `}</style>
      <nav className="relative flex items-center justify-between p-4 lg:px-6">
        <div className="block flex-none md:hidden">
          <button aria-label="Open mobile menu" className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-700 text-white">
            <Menu className="h-4" />
          </button>
        </div>
        
        <div className="flex w-full items-center">
          <div className="flex w-full md:w-1/3">
            <a href="/" className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6">
              <div className="flex flex-none items-center justify-center border border-neutral-700 bg-black h-10 w-10 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" aria-label="Acme Store logo" viewBox="0 0 32 28" className="h-4 w-4 fill-white">
                  <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z"></path>
                  <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z"></path>
                </svg>
              </div>
              <div className="ml-2 flex-none text-sm font-medium uppercase md:hidden lg:block">Acme Store</div>
            </a>
            
            <ul className="hidden gap-6 text-sm md:flex md:items-center">
              <li><a href="/all" className="text-neutral-400 underline-offset-4 hover:text-neutral-300 hover:underline">All</a></li>
              <li><a href="/shirts" className="text-neutral-400 underline-offset-4 hover:text-neutral-300 hover:underline">Shirts</a></li>
              <li><a href="/stickers" className="text-neutral-400 underline-offset-4 hover:text-neutral-300 hover:underline">Stickers</a></li>
            </ul>
          </div>
          
          <div className="hidden justify-center md:flex md:w-1/3">
            <div className="relative w-full lg:w-80 xl:w-full">
              <input 
                type="text" 
                placeholder="Search for products..." 
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-neutral-800 bg-transparent px-4 py-2 text-white placeholder:text-neutral-400" 
              />
              <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
                <Search className="h-4" />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end md:w-1/3">
            <button aria-label="Open cart" onClick={() => setIsCartOpen(true)}>
              <div className="relative flex h-11 w-11 items-center justify-center rounded-md border border-neutral-700 text-white">
                <ShoppingCart className="h-4 transition-all ease-in-out hover:scale-110" />
                {getTotalItems() > 0 && (
                  <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {getTotalItems()}
                  </div>
                )}
              </div>
            </button>
          </div>
        </div>
      </nav>
      {isCartOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsCartOpen(false)}></div>
          <div className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col border-l border-neutral-700 bg-black p-6 text-white md:w-96 z-50 overflow-y-auto">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold">My Cart</p>
              <button onClick={() => setIsCartOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-700">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {cart.length === 0 ? (
              <div className="mt-20 flex w-full flex-col items-center justify-center">
                <ShoppingCart className="h-16" />
                <p className="mt-6 text-center text-2xl font-bold">Your cart is empty.</p>
              </div>
            ) : (
              <>
                <div className="mt-8 flex flex-col gap-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b border-neutral-700 pb-4">
                      <img src={item.image} alt={item.name} className="h-24 w-24 object-contain rounded border border-neutral-700" />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-neutral-400">{item.price}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                            className="px-2 py-1 border border-neutral-700 rounded hover:bg-neutral-800"
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                            className="px-2 py-1 border border-neutral-700 rounded hover:bg-neutral-800"
                          >
                            +
                          </button>
                          <button 
                            onClick={() => removeFromCart(item.id)} 
                            className="ml-auto text-sm text-red-500 hover:text-red-400"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-6 border-t border-neutral-700">
                  <div className="flex justify-between text-lg font-semibold mb-4">
                    <span>Total</span>
                    <span>${getTotalPrice()}</span>
                  </div>
                  <button className="w-full rounded-full bg-blue-600 p-3 text-white hover:bg-blue-700 transition">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
      <section className="mx-auto grid max-w-screen-2xl gap-4 px-4 pb-4 md:grid-cols-6 md:grid-rows-2">
        <div className="md:col-span-4 md:row-span-2">
          <div className="relative block aspect-square h-full w-full cursor-pointer" onClick={() => handleAddToCart(products[0])}>
            <div className="group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-800 bg-black hover:border-blue-600">
              <img 
                alt={products[0].name}
                src={products[0].image}
                className="relative h-full w-full object-contain transition duration-300 ease-in-out group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 flex w-full px-4 pb-4 lg:px-20 lg:pb-[10%]">
                <div className="flex items-center rounded-full border border-neutral-800 bg-black/70 p-1 text-xs font-semibold text-white backdrop-blur-md">
                  <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">
                    {products[0].name}
                  </h3>
                  <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                    {products[0].price} <span className="ml-1">USD</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {products.slice(1).map((product) => (
          <div key={product.id} className="md:col-span-2 md:row-span-1">
            <div className="relative block aspect-square h-full w-full cursor-pointer" onClick={() => handleAddToCart(product)}>
              <div className="group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-800 bg-black hover:border-blue-600">
                <img 
                  alt={product.name}
                  src={product.image}
                  className="relative h-full w-full object-contain transition duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 flex w-full px-4 pb-4">
                  <div className="flex items-center rounded-full border border-neutral-800 bg-black/70 p-1 text-xs font-semibold text-white backdrop-blur-md">
                    <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">
                      {product.name}
                    </h3>
                    <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                      {product.price} <span className="ml-1">USD</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
      <div className="w-full overflow-hidden pb-6 pt-1">
        <ul className="flex animate-carousel gap-4" style={{ width: 'max-content' }}>
          {[...carouselProducts, ...carouselProducts].map((product, index) => (
            <li key={index} className="relative aspect-square h-64 w-64 flex-none">
              <div className="relative h-full w-full cursor-pointer" onClick={() => handleAddToCart(product)}>
                <div className="group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-800 bg-black hover:border-blue-600">
                  <img 
                    alt={product.name}
                    loading="lazy"
                    src={product.image}
                    className="relative h-full w-full object-contain transition duration-300 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 flex w-full px-4 pb-4">
                    <div className="flex items-center rounded-full border border-neutral-800 bg-black/70 p-1 text-xs font-semibold text-white backdrop-blur-md">
                      <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">
                        {product.name}
                      </h3>
                      <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                        {product.price} <span className="ml-1">USD</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <footer className="text-sm text-neutral-400">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 border-t border-neutral-700 px-6 py-12 md:flex-row md:gap-12">
          <div>
            <a href="/" className="flex items-center gap-2 text-white">
              <span className="uppercase">Acme Store</span>
            </a>
          </div>
          <nav>
            <ul>
              <li><a href="/home" className="block p-2 hover:underline">Home</a></li>
              <li><a href="/about" className="block p-2 hover:underline">About</a></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-neutral-700 py-6">
          <div className="mx-auto max-w-7xl px-4">
            <p>© 2023-2025 ACME, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// App wrapper with Cart Provider
export default function App() {
  return (
    <CartProvider>
      <AcmeStore />
    </CartProvider>
  );
}