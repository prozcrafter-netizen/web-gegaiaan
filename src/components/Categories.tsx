interface CategoriesProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categories = [
  { id: 'all', name: 'All' },
  { id: 'outerwear', name: 'Outerwear' },
  { id: 'tops', name: 'Tops' },
  { id: 'bottoms', name: 'Bottoms' },
  { id: 'footwear', name: 'Footwear' },
];

export function Categories({ selectedCategory, onSelectCategory }: CategoriesProps) {
  return (
    <section className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 overflow-x-auto py-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`whitespace-nowrap pb-2 border-b-2 transition-colors ${
                selectedCategory === category.id
                  ? 'border-black'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
