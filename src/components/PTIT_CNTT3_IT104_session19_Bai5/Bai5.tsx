import React, {useState} from 'react'

const quotes: string[] = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
];

export default function Bai5() {
    const [quote, setQuote] = useState<string>("Không gì là không thể.");

    const getRandomQuote = () => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setQuote(quotes[randomIndex]);
    };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h2>
        <span role="img" aria-label="inspire">
        </span>{" "}
        Câu nói truyền cảm hứng hôm nay:
      </h2>
      <blockquote
        style={{
          fontStyle: "italic",
          margin: "20px 0",
          fontSize: "18px",
          color: "#333"
        }}
      >
        “{quote}”
      </blockquote>
      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#007bff",
          color: "white",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  )
}
