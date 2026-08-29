// import { useState } from "react";
// import { FaSun, FaMoon } from "react-icons/fa";

// function ThemeToggle() {
//   const [theme, setTheme] = useState("light");

//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

//   return (
//     <div className="div">
//       <h2>{theme === "light" ? "Light" : "Dark"}</h2>

//       {theme === "light" && <FaSun />}
//       {theme === "dark" && <FaMoon />}

//       <button onClick={toggleTheme}>Toggle</button>
//     </div>
//   );
// }

// export default ThemeToggle;        


import { useState } from "react";


function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="container">
      <div className={theme === "light" ? "card light" : "card dark"}>
        <div className="icon">
          {theme === "light" ? "☀️" : "🌙"}
        </div>

        <h2>{theme === "light" ? "Light Mode" : "Dark Mode"}</h2>

        <button onClick={toggleTheme}>
          Toggle Theme
        </button>
      </div>
    </div>
  );
}

export default ThemeToggle;