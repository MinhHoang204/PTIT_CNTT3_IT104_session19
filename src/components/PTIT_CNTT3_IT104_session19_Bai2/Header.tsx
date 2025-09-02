import React, {useContext} from 'react'
import { ThemeContext } from './ThemeContext';

export default function Header() {
    const { toggleTheme } = useContext(ThemeContext);
  return (
    <div>
        <header style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1>My Themed App</h1>
          <button
            onClick={toggleTheme}
            style={{
               padding: "8px 16px",
               borderRadius: "5px",
               border: "none",
               background: "black",
               color: "white",
               cursor: "pointer",
            }}
          >
          Toggle Theme
         </button>
        </header>
    </div>
  )
}
