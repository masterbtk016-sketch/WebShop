import React, { useState } from "react";

function UserLogin({ handleLogin }) {
  const [username, setUsername] = useState("");
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { name: username };
    handleLogin(userData);
  };

  return (
    <div className="container">
    <div className="login-container">
      <form onSubmit={handleSubmit}>
      <h2>Đăng Nhập</h2>
      <div className="input-container">
      <i className="fa fa-user"></i>
        <input type="text" placeholder="Họ và Tên" value={username} onChange={(e) => setUsername(e.target.value)}required/>
      </div>
      <div className="input-container">
      <i className="fa fa-envelope"></i>
        <input type="text" placeholder="Email" value={email} onChange={(e) => setemail(e.target.value)}required/>
      </div>
      <div className="input-container">
      <i className="fa fa-lock"></i>
        <input type="password"placeholder="Mật Khẩu"value={password}onChange={(e) => setPassword(e.target.value)}required/>
      </div>
        
        <button type="submit">ĐĂNG NHẬP</button>
      </form>
    </div>
    </div>
  );
}
export default UserLogin;

 