import React, {useContext} from 'react'
import { ThemeContext } from "./ThemeContext";

export default function Content() {
    const { theme } = useContext(ThemeContext);
  return (
    <div>
        <main style={{ textAlign: "center" }}>
            <p>Đây là phần nội dung chính của ứng dụng.</p>
            <p>
                Theme hiện tại: <strong>{theme.toUpperCase()}</strong>
            </p>
      </main>
    </div>
  )
}
