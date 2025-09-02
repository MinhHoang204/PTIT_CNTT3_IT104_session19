import React, {useState, useReducer} from 'react'

type State = {
  loading: boolean;
  success: boolean;
  error: string | null;
};

type Action =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_ERROR"; payload: string }
  | { type: "RESET" };

export default function Bai8() {
    const loginReducer = (state: State, action: Action): State => {
        switch (action.type) {
            case "LOGIN_START":
               return { loading: true, success: false, error: null };
            case "LOGIN_SUCCESS":
               return { loading: false, success: true, error: null };
            case "LOGIN_ERROR":
               return { loading: false, success: false, error: action.payload };
            case "RESET":
               return { loading: false, success: false, error: null };
            default:
               return state;
        }
    };

    const [state, dispatch] = useReducer(loginReducer, {
       loading: false,
       success: false,
       error: null,
    });

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        dispatch({ type: "LOGIN_START" });

        setTimeout(() => {
            if (username === "admin" && password === "123456") {
               dispatch({ type: "LOGIN_SUCCESS" });
            } else {
               dispatch({ type: "LOGIN_ERROR", payload: "Sai tên đăng nhập hoặc mật khẩu!" });
            }
        }, 2000);
    };
  return (
     <div
      style={{
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>
        <span role="img" aria-label="user">
        </span>{" "}
        Đăng nhập
      </h2>

      <div style={{ marginBottom: "10px", textAlign: "left" }}>
        <label>Tên người dùng</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Nhập tên..."
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div style={{ marginBottom: "10px", textAlign: "left" }}>
        <label>Mật khẩu</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu..."
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "4px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <button
        onClick={handleLogin}
        disabled={state.loading}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#0d6efd",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: state.loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        Đăng nhập
      </button>

      <div style={{ marginTop: "15px" }}>
        {state.loading && (
          <p>
            <span role="img" aria-label="loading">
            </span>{" "}
            Đang đăng nhập...
          </p>
        )}
        {state.success && (
          <p style={{ color: "green", fontWeight: "bold" }}>
             Đăng nhập thành công!
          </p>
        )}
        {state.error && (
          <p style={{ color: "red", fontWeight: "bold" }}>{state.error}</p>
        )}
      </div>
    </div>
  )
}
