import { useState, useEffect, useMemo } from 'react';

// ========== SEARCH BAR COMPONENT ==========
function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search menu..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        width: "100%",
        maxWidth: "300px",
        marginBottom: "20px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        fontSize: "16px"
      }}
    />
  );
}

// ========== CATEGORY FILTER COMPONENT ==========
function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          style={{
            padding: "8px 16px",
            backgroundColor: selectedCategory === category ? "#007bff" : "#f0f0f0",
            color: selectedCategory === category ? "white" : "#333",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => {
            if (selectedCategory !== category) {
              e.target.style.backgroundColor = "#e0e0e0";
            }
          }}
          onMouseLeave={(e) => {
            if (selectedCategory !== category) {
              e.target.style.backgroundColor = "#f0f0f0";
            }
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

// ========== FOOD CARD COMPONENT ==========
function FoodCard({ item }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px",
        width: "250px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        transition: "transform 0.2s"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
      }}
    >
      <h3 style={{ margin: "0 0 10px 0" }}>{item.name}</h3>
      <p style={{ color: "#666", margin: "5px 0" }}>{item.category}</p>
      <p style={{ fontSize: "14px", color: "#888" }}>{item.description}</p>
      <p style={{ fontSize: "18px", fontWeight: "bold", color: "#28a745" }}>
        ${item.price}
      </p>
    </div>
  );
}

// ========== LOADER COMPONENT ==========
function Loader() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <div
        style={{
          display: "inline-block",
          width: "50px",
          height: "50px",
          border: "3px solid #f3f3f3",
          borderTop: "3px solid #3498db",
          borderRadius: "50%",
          animation: "spin 1s linear infinite"
        }}
      />
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <p>Loading menu...</p>
    </div>
  );
}

// ========== MAIN RESTAURANT MENU COMPONENT ==========
export default function RestaurantMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Sample menu data (replace with your API call)
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const sampleData = [
        { id: 1, name: "Margherita Pizza", category: "Pizza", description: "Fresh mozzarella, tomato, basil", price: 12.99 },
        { id: 2, name: "Pepperoni Pizza", category: "Pizza", description: "Pepperoni, mozzarella, tomato sauce", price: 14.99 },
        { id: 3, name: "Caesar Salad", category: "Salads", description: "Romaine, parmesan, croutons, caesar dressing", price: 8.99 },
        { id: 4, name: "Greek Salad", category: "Salads", description: "Feta, olives, cucumber, tomato, red onion", price: 9.99 },
        { id: 5, name: "Cheeseburger", category: "Burgers", description: "Beef patty, cheddar, lettuce, tomato, pickles", price: 11.99 },
        { id: 6, name: "Vegan Burger", category: "Burgers", description: "Plant-based patty, avocado, sprouts", price: 13.99 },
        { id: 7, name: "Chocolate Cake", category: "Desserts", description: "Rich chocolate layer cake", price: 6.99 },
        { id: 8, name: "Ice Cream", category: "Desserts", description: "Vanilla bean ice cream", price: 4.99 }
      ];
      setMenuItems(sampleData);
      setLoading(false);
    }, 1000);
  }, []);

  // Compute filtered items directly (no separate state needed)
  const filteredItems = useMemo(() => {
    let result = menuItems;

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (search.trim() !== "") {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [menuItems, selectedCategory, search]);

  // Get unique categories
  const categories = useMemo(() => {
    if (!menuItems.length) return ["All"];
    return ["All", ...new Set(menuItems.map((item) => item.category))];
  }, [menuItems]);

  if (loading) return <Loader />;

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>
        🍽️ Restaurant Menu
      </h1>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {filteredItems.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
            😕 No items found. Try adjusting your filters.
          </p>
        ) : (
          filteredItems.map((item) => <FoodCard key={item.id} item={item} />)
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "30px", color: "#666" }}>
        Showing {filteredItems.length} of {menuItems.length} items
      </div>
    </div>
  );
}