import { ShoppingBag, Search, Menu, User } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button className="lg:hidden">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="tracking-wider">GEGAIAAN</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="hover:text-gray-600 transition-colors">New Arrivals</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Men</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Women</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Accessories</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Sale</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-gray-600 transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={onCartClick}
              className="relative hover:text-gray-600 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
