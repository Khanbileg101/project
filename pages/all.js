import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, ChevronDown } from 'lucide-react';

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

// Product Data
const allProducts = [
  { 
    id: '1',
    title: 'Acme Circles T-Shirt',
    handle: 'acme-geometric-circles-t-shirt',
    price: '$20.00',
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965',
    alt: 'Acme Circles T-Shirt',
    category: 'shirts',
    description: '60% combed ringspun cotton/40% polyester jersey tee.',
    href: '/product/acme-geometric-circles-t-shirt'
  },
  { 
    id: '2', 
    title: 'Acme T-Shirt', 
    handle: 'acme-t-shirt', 
    price: '$20.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-color-black.png?v=1690003675', 
    alt: 'Acme T-Shirt',
    category: 'shirts',
    description: 'Comfortable cotton t-shirt in classic black. Made from 100% organic cotton.',
    href: '/product/acme-t-shirt'
  },
  { 
    id: '3', 
    title: 'Acme Hoodie', 
    handle: 'acme-hoodie', 
    price: '$50.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/hoodie-1.png?v=1690003482', 
    alt: 'Acme Hoodie',
    category: 'hoodies',
    description: 'Cozy hoodie perfect for any weather.',
    href: '/product/acme-hoodie'
  },
  { 
    id: '4', 
    title: 'Acme Circles T-Shirt', 
    handle: 'acme-geometric-circles-t-shirt-2', 
    price: '$20.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965', 
    alt: 'Acme Circles T-Shirt',
    category: 'shirts',
    description: 'Modern geometric design t-shirt.',
    href: '/product/acme-geometric-circles-t-shirt'
  },
  { 
    id: '5', 
    title: 'Acme Prism T-Shirt', 
    handle: 'acme-rainbow-prism-t-shirt', 
    price: '$25.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-spiral-1.png?v=1690003571', 
    alt: 'Acme Prism T-Shirt',
    category: 'shirts',
    description: 'Vibrant rainbow prism design.',
    href: '/product/acme-rainbow-prism-t-shirt'
  },
  { 
    id: '6', 
    title: 'Acme Cowboy Hat', 
    handle: 'acme-cowboy-hat', 
    price: '$160.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/cowboy-hat-black-1.png?v=1690208765', 
    alt: 'Acme Cowboy Hat',
    category: 'headwear',
    description: 'Classic cowboy hat in premium black leather.',
    href: '/product/acme-cowboy-hat'
  },
  { 
    id: '7', 
    title: 'Acme Slip-On Shoes', 
    handle: 'acme-slip-on-shoes', 
    price: '$45.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/shoes-1.png?v=1690004109', 
    alt: 'Acme Slip-On Shoes',
    category: 'footwear',
    description: 'Comfortable slip-on shoes for everyday wear.',
    href: '/product/acme-slip-on-shoes'
  },
  { 
    id: '8', 
    title: 'Acme Rainbow Sticker', 
    handle: 'acme-rainbow-sticker', 
    price: '$4.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/sticker-rainbow.png?v=1690003602', 
    alt: 'Acme Rainbow Sticker',
    category: 'stickers',
    description: 'Colorful rainbow sticker. Waterproof.',
    href: '/product/acme-rainbow-sticker'
  },
  { 
    id: '9', 
    title: 'Acme Cap', 
    handle: 'acme-cap', 
    price: '$20.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/hat-1.png?v=1690002833', 
    alt: 'Acme Cap',
    category: 'headwear',
    description: 'Stylish cap with Acme branding.',
    href: '/product/acme-cap'
  },
  { 
    id: '10', 
    title: 'Acme Dog Sweater', 
    handle: 'acme-dog-sweater', 
    price: '$20.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/dog-sweater-1.png?v=1690003132', 
    alt: 'Acme Dog Sweater',
    category: 'pets',
    description: 'Cozy sweater for your furry friend.',
    href: '/product/acme-dog-sweater'
  },
  { 
    id: '11', 
    title: 'Acme Cup', 
    handle: 'acme-cup', 
    price: '$15.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/cup-black.png?v=1690003088', 
    alt: 'Acme Cup',
    category: 'drinkware',
    description: 'Sleek black cup for hot or cold beverages.',
    href: '/product/acme-cup'
  },
  { 
    id: '12', 
    title: 'Acme Bomber Jacket', 
    handle: 'acme-bomber-jacket', 
    price: '$50.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/bomber-jacket-army.png?v=1690002722', 
    alt: 'Acme Bomber Jacket',
    category: 'jackets',
    description: 'Classic army style bomber jacket.',
    href: '/product/acme-bomber-jacket'
  },
  { 
    id: '13', 
    title: 'Acme Baby Cap', 
    handle: 'acme-baby-cap', 
    price: '$10.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/baby-cap-black.png?v=1690002570', 
    alt: 'Acme Baby Cap',
    category: 'kids',
    description: 'Adorable cap for babies.',
    href: '/product/acme-baby-cap'
  },
  { 
    id: '14', 
    title: 'Acme Baby Onesie', 
    handle: 'acme-baby-onesie', 
    price: '$10.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/baby-onesie-beige-1.png?v=1690002632', 
    alt: 'Acme Baby Onesie',
    category: 'kids',
    description: 'Soft and comfortable baby onesie.',
    href: '/product/acme-baby-onesie'
  },
  { 
    id: '15', 
    title: 'Acme Sticker', 
    handle: 'acme-sticker', 
    price: '$4.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/sticker.png?v=1690003619', 
    alt: 'Acme Sticker',
    category: 'stickers',
    description: 'Classic Acme logo sticker.',
    href: '/product/acme-sticker'
  },
  { 
    id: '16', 
    title: 'Acme Mug', 
    handle: 'acme-mug', 
    price: '$15.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/mug-1.png?v=1690003527', 
    alt: 'Acme Mug',
    category: 'drinkware',
    description: 'Ceramic mug for your morning coffee.',
    href: '/product/acme-mug'
  },
  { 
    id: '17', 
    title: 'Acme Drawstring Bag', 
    handle: 'acme-drawstring-bag', 
    price: '$12.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/bag-1-dark.png?v=1689796304', 
    alt: 'Acme Drawstring Bag',
    category: 'bags',
    description: 'Practical drawstring bag.',
    href: '/product/acme-drawstring-bag'
  },
  { 
    id: '18', 
    title: 'Acme Pacifier', 
    handle: 'acme-pacifier', 
    price: '$10.00', 
    image: 'https://cdn.shopify.com/s/files/1/0754/3727/7491/files/pacifier-1.png?v=1690003544', 
    alt: 'Acme Pacifier',
    category: 'kids',
    description: 'Safe and comfortable baby pacifier.',
    href: '/product/acme-pacifier'
  }
];

const collections = ['All', 'Bags', 'Drinkware', 'Electronics', 'Footwear', 'Headwear', 'Hoodies', 'Jackets', 'Kids', 'Pets', 'Shirts', 'Stickers'];
const sortOptions = ['Relevance', 'Trending', 'Latest arrivals', 'Price: Low to high', 'Price: High to low'];

// All Products Page Component
function AllProductsPage() {
  const { getTotalItems, setIsCartOpen, cart, isCartOpen, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Relevance');
  const [showCollectionMenu, setShowCollectionMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);

  useEffect(() => {
    let filtered = [...allProducts];
    
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.handle.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCollection !== 'All') {
      filtered = filtered.filter(product =>
        product.category.toLowerCase() === selectedCollection.toLowerCase()
      );
    }
    
    switch (selectedSort) {
      case 'Price: Low to high':
        filtered.sort((a, b) => parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', '')));
        break;
      case 'Price: High to low':
        filtered.sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
        break;
      case 'Trending':
      case 'Latest arrivals':
        filtered.reverse();
        break;
    }
    
    setFilteredProducts(filtered);
  }, [searchQuery, selectedCollection, selectedSort]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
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

      {/* Cart Panel */}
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
                      <img src={item.image} alt={item.title} className="h-24 w-24 object-contain rounded border border-neutral-700" />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-semibold">{item.title}</p>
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

      {/* Main Content */}
      <main className="mx-auto flex max-w-screen-2xl flex-col gap-8 px-4 pb-4 text-white md:flex-row">
        {/* Left Sidebar - Collections */}
        <div className="order-first w-full flex-none md:max-w-[125px]">
          <nav>
            <h3 className="hidden text-xs text-neutral-400 md:block">Collections</h3>
            
            {/* Desktop Collection List */}
            <ul className="hidden md:block">
              {collections.map((collection) => (
                <li key={collection} className="mt-2 flex text-white">
                  <button 
                    onClick={() => setSelectedCollection(collection)} 
                    className={`w-full text-left text-sm underline-offset-4 hover:underline hover:text-neutral-100 ${selectedCollection === collection ? 'underline' : ''}`}
                  >
                    {collection}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Collection Dropdown */}
            <div className="md:hidden relative">
              <button
                onClick={() => setShowCollectionMenu(!showCollectionMenu)}
                className="flex w-full items-center justify-between rounded border border-white/30 px-4 py-2 text-sm"
              >
                <div>{selectedCollection}</div>
                <ChevronDown className="h-4" />
              </button>
              {showCollectionMenu && (
                <div className="absolute top-full left-0 right-0 mt-2 border border-neutral-700 bg-black rounded z-10">
                  {collections.map((collection) => (
                    <button
                      key={collection}
                      onClick={() => {
                        setSelectedCollection(collection);
                        setShowCollectionMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-neutral-800"
                    >
                      {collection}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
        <div className="order-last min-h-screen w-full md:order-none">
          <ul className="grid grid-flow-row gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <li key={product.id} className="aspect-square transition-opacity">
                <a href={`/product/${product.handle}`} className="relative inline-block h-full w-full">
                  <div className="group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-neutral-800 bg-black hover:border-blue-600">
                    <img 
                      alt={product.alt}
                      loading="lazy"
                      src={product.image}
                      className="relative h-full w-full object-contain transition duration-300 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 flex w-full px-4 pb-4">
                      <div className="flex items-center rounded-full border border-neutral-800 bg-black/70 p-1 text-xs font-semibold text-white backdrop-blur-md">
                        <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">
                          {product.title}
                        </h3>
                        <p className="flex-none rounded-full bg-blue-600 p-2 text-white">
                          {product.price}<span className="ml-1">USD</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-none flex-none md:order-last md:w-[125px]">
          <nav>
            <h3 className="hidden text-xs text-neutral-400 md:block">Sort by</h3>
            <ul className="hidden md:block">
              {sortOptions.map((option) => (
                <li key={option} className="mt-2 flex text-sm text-white">
                  <button 
                    onClick={() => setSelectedSort(option)} 
                    className={`w-full text-left hover:underline hover:underline-offset-4 ${selectedSort === option ? 'underline underline-offset-4' : ''}`}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
            <div className="md:hidden relative">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex w-full items-center justify-between rounded border border-white/30 px-4 py-2 text-sm"
              >
                <div>{selectedSort}</div>
                <ChevronDown className="h-4" />
              </button>
              {showSortMenu && (
                <div className="absolute top-full left-0 right-0 mt-2 border border-neutral-700 bg-black rounded z-10">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedSort(option);
                        setShowSortMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-neutral-800"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </main>
      <footer className="text-sm text-neutral-400 mt-12">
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
      <AllProductsPage />
    </CartProvider>
  );
}