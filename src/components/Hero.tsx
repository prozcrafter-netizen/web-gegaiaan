export function Hero() {
  return (
    <section className="relative h-[600px] bg-gray-100">
      <img 
        src="https://images.unsplash.com/photo-1620777888789-0ee95b57a277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjU0ODU1ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Hero"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
        <div className="text-center text-white max-w-3xl px-4">
          <h2 className="mb-4">Winter Collection 2025</h2>
          <p className="mb-8 text-lg">
            Discover the latest trends in fashion. Elevate your style with our curated collection of premium clothing.
          </p>
          <button className="bg-white text-black px-8 py-3 hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}
