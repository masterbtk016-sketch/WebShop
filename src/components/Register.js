import React, { useState } from 'react';
import axios from 'axios';
const Register = ({ handleLogin }) => {
    const [Name, setName] = useState('');
    const [Date, setDate] = useState('');
    const [Sex, setSex] = useState('');
    const [Mail, setMail] = useState('');
    const [Phonenumber, setPhonenumber] = useState('');
    const [Address, setAddress] = useState('');
    const [Password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await axios.post('http://localhost:3001/Register', { Name, Date, Sex, Mail, Phonenumber, Address, Password});
            handleLogin(response.data); 
            console.log('Đăng ký thành công:', response.data);
            
        } catch (error) {
            setError('Lỗi khi đăng ký người dùng.Vui lòng thử lại.');
            console.error('Đã xảy ra lỗi khi đăng ký!', error);
            setIsLoading(false);
            
        }
        
      
    };

    return (
        <div className='container'>
        <div className="login-container">
            <form onSubmit={handleSubmit}>
                <h2>Đăng Ký Tài Khoản</h2>
                {error && <p className="error">{error}</p>}
                <div className="input-container">
                <i className="fa fa-user"></i>
                    <input type="text" placeholder="Họ và Tên" value={Name} onChange={(e) => setName(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-calendar"></i>
                    <input type="text" placeholder="Ngày Sinh" value={Date} onChange={(e) => setDate(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-genderless"></i>
                     <input type="text" placeholder="Giới Tính" value={Sex} onChange={(e) => setSex(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-envelope"></i>
                     <input type="text" placeholder="Địa Chỉ Email" value={Mail} onChange={(e) => setMail(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-phone"></i>
                    <input type="text" placeholder="Số Điện Thoại" value={Phonenumber} onChange={(e) => setPhonenumber(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-home"></i>
                     <input type="text" placeholder="Địa Chỉ" value={Address} onChange={(e) => setAddress(e.target.value)}/>
                </div>
                <div className="input-container">
                <i className="fa fa-lock"></i>
                    <input type="password" placeholder="Mật Khẩu" value={Password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                
                <button type="submit">{isLoading ? 'Đang đăng ký...' : 'Đăng ký'}</button>
            </form>
        </div>
        </div>
    );
};

export default Register;

