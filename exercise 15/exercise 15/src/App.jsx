
import { useState } from "react";

function App() {
  const [language, setLanguage] = useState("Spanish");

  const toggleLanguage = () => {
    setLanguage(language === "Spanish" ? "English" : "Spanish");
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={toggleLanguage}>
        {language === "Spanish"
          ? "Switch to English"
          : "Cambiar a Español"}
      </button>

      <h1 style={{ fontSize: "60px" }}>
        {language === "Spanish" ? "¡Hola!" : "Hello!"}
      </h1>
    </div>
  );
}

export default App;
