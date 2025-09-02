import React, { useState,useEffect } from 'react'

export default function Bai4() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isValid, setIsValid] = useState(false);

  const validateForm = () => {
    let valid = true;

    if (name.trim() === "") {
      setNameError(" Trường này là bắt buộc");
      valid = false;
    } else {
      setNameError("");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() === "") {
      setEmailError(" Trường này là bắt buộc");
      valid = false;
    } else if (!emailPattern.test(email)) {
      setEmailError(" Email không hợp lệ");
      valid = false;
    } else {
      setEmailError("");
    }

    setIsValid(valid);
  };

  // Gọi validate mỗi khi name hoặc email thay đổi
  useEffect(() => {
    validateForm();
  }, [name, email]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      alert("Gửi thành công!");
    }
  };

  return (
    <div>
        <h1>Đăng kí thông tin</h1>
        <form onSubmit={handleSubmit}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
              width: "300px",
            }}
        >

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="name" style={{ fontWeight: "bold" }}>
            Họ tên
          </label>
          <input
            type="text"
            id="name"
            placeholder="Nhập họ tên..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              marginTop: "5px",
            }}
          />
          {nameError && (
            <div style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {nameError}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="email" style={{ fontWeight: "bold" }}>
            Email
          </label>
          <input
            type="text"
            id="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              marginTop: "5px",
            }}
          />
          {emailError && (
            <div style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              {emailError}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            background: isValid ? "#007bff" : "#aaa",
            color: "white",
            fontWeight: "bold",
            cursor: isValid ? "pointer" : "not-allowed",
          }}
        >
          Gửi
        </button>
      </form>
    </div>
  )
}
