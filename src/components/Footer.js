import React from "react";
const Footer =()=>{
    return (
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Thông Tin Liên Hệ</h4>
              <ul>
                <li>Email: +phanminhtri15042004@gmail.com <br></br>
                +masterbtk016@gmail.com</li>
                <li>Điện thoại: +0362 977 916 <br></br>
                +0769 844 837</li>
                <li>Địa chỉ: Đại học Nguyễn Tất Thành, Quận 12, An Phú Đông</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Về chúng tôi</h4>
              <ul>
                <li><a href="/about">Giới thiệu</a></li>
                <li><a href="/contact">Liên hệ</a></li>
                <li><a href="/terms">Điều khoản sử dụng</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Theo dõi chúng tôi</h4>
              <ul className="social-media">
                <li><a href="https://facebook.com" target="_blank" rel="1">Facebook</a></li>
                <li><a href="https://instagram.com" target="_blank" rel="1">Instagram</a></li>
                <li><a href="https://tiktok.com" target="_blank" rel="1">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; MTShop. Tất cả quyền được bảo vệ.</p>
          </div>
        </footer>
      );
};
export default Footer;
