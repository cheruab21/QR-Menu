function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div>
      <button
        onClick={() =>
          setSelectedCategory("All")
        }
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() =>
            setSelectedCategory(category)
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;