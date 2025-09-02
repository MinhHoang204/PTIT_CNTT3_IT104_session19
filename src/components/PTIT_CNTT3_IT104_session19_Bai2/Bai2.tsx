import React from 'react'
import { ThemeProvider } from "./ThemeContext";
import Header from "./Header";
import Content from "./Content";

export default function Bai2() {
  return (
    <div>
        <ThemeProvider>
           <Header />
           <Content />
        </ThemeProvider>
    </div>
  )
}
