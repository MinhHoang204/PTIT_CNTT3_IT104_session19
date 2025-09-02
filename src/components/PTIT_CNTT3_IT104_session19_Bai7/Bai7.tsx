import React, {useRef} from 'react'

export default function Bai7() {
    const sectionRef = useRef<HTMLDivElement | null>(null);

    const handleScroll = () => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <div
        style={{
          height: "100vh",
          backgroundColor: "#0d6efd",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "40px" }}>
          <span role="img" aria-label="compass">
          </span>{" "}
          Cuộn tới nội dung
        </h1>
        <button
          onClick={handleScroll}
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            borderRadius: "8px",
            border: "2px solid black",
            backgroundColor: "white",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      <div style={{ padding: "40px", background: "#f2f2f2" }}>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
      </div>

      <div
        ref={sectionRef}
        style={{
          height: "300px",
          backgroundColor: "#e9ecef",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Đây là phần mục tiêu!
      </div>
    </div>
  )
}
