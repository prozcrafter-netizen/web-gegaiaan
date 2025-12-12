import { ProductCard } from './ProductCard';
import { Product } from '../types';

interface ProductGridProps {
  selectedCategory: string;
  onAddToCart: (product: Product) => void;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Premium Hoodie',
    price: 89.99,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1632682582909-2b3a2581eef7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwaG9vZGllfGVufDF8fHx8MTc2NTQ2MjA3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Comfortable cotton blend hoodie perfect for casual wear'
  },
  {
    id: '2',
    name: 'Denim Jacket',
    price: 129.99,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1587155471946-9e8d4d1132fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGphY2tldCUyMGZhc2hpb258ZW58MXx8fHwxNzY1NTAzMzE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Classic denim jacket with modern fit'
  },
  {
    id: '3',
    name: 'Essential T-Shirt',
    price: 34.99,
    category: 'tops',
    image: 'https://images.unsplash.com/photo-1485920784995-d65789b1c3af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHRzaGlydCUyMG1pbmltYWx8ZW58MXx8fHwxNzY1NDg0MDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Premium cotton t-shirt in classic white'
  },
  {
    id: '4',
    name: 'Slim Fit Trousers',
    price: 79.99,
    category: 'bottoms',
    image: 'https://images.unsplash.com/photo-1604136172384-b2e9c43271ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHBhbnRzJTIwdHJvdXNlcnN8ZW58MXx8fHwxNzY1NDAzMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Tailored black trousers for any occasion'
  },
  {
    id: '5',
    name: 'Classic Sneakers',
    price: 119.99,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1650320079970-b4ee8f0dae33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjU1MDMzMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Versatile sneakers with premium leather finish'
  },
  {
    id: '6',
    name: 'Oversized Hoodie',
    price: 99.99,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1632682582909-2b3a2581eef7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwaG9vZGllfGVufDF8fHx8MTc2NTQ2MjA3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Trendy oversized fit for street style'
  },
];

export function ProductGrid({ selectedCategory, onAddToCart }: ProductGridProps) {
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
