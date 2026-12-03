
import { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Recipes");

  const recipes = [
    {
      title: "Classic Chocolate Cake",
      description: "Rich and moist chocolate cake perfect for any occasion",
      category: "desserts",
    },
    {
      title: "Spaghetti Carbonara",
      description: "Traditional Italian pasta with creamy egg sauce",
      category: "dinner",
    },
    {
      title: "Greek Salad",
      description: "Fresh Mediterranean salad with feta cheese",
      category: "lunch",
    },
    {
      title: "Breakfast Smoothie Bowl",
      description: "Healthy and colorful breakfast bowl",
      category: "breakfast",
    },
  ];

  const filteredRecipes =
    active === "Categories"
      ? recipes
      : recipes;

  return (
    <div className="app">
      <header className="navbar">
        <h2>Recipe Book</h2>

        <nav>
          {["Home", "Recipes", "Categories"].map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <main className="content">
        <h1>
          {active === "Home"
            ? "Welcome to Recipe Book"
            : active === "Categories"
            ? "Recipe Categories"
            : "All Recipes"}
        </h1>

        <div className="recipe-grid">
          {filteredRecipes.map((recipe, index) => (
            <div className="recipe-card" key={index}>
              <h2>{recipe.title}</h2>
              <p>{recipe.description}</p>
              <span>{recipe.category}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
