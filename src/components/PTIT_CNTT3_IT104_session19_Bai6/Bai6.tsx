import React, {useState, useEffect} from 'react'

export default function Bai6() {
    const [lastKey, setLastKey] = useState<string>("");

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
           setLastKey(event.key.toUpperCase());
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
           window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>
        <span role="img" aria-label="keyboard">
        </span>{" "}
        Phím bạn vừa nhấn:
      </h2>
      <div
        style={{
          marginTop: "20px",
          border: "2px dashed black",
          borderRadius: "8px",
          padding: "20px 40px",
          fontSize: "36px",
          fontWeight: "bold",
          backgroundColor: "#f9f9f9",
        }}
      >
        {lastKey ? `[ ${lastKey} ]` : "Chưa nhấn phím nào"}
      </div>
    </div>
  )
}
