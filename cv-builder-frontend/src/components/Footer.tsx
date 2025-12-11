
import React from "react";
const Footer = () => {
  return <footer className="w-full bg-white py-8">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo-main.png" alt="CV Builder AI" className="h-8 w-auto" />
              <h3 className="font-bold text-xl">
                <span className="text-[#F2A9B9]">CV Builder</span> AI
              </h3>
            </div>
            <p className="text-gray-600 text-sm">
              Tạo CV chuyên nghiệp với trợ lý AI thông minh. Nhanh chóng, dễ dàng và hiệu quả.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="/" className="hover:text-[#F2A9B9]">Trang chủ</a></li>
              <li><a href="#features" className="hover:text-[#F2A9B9]">Tính năng</a></li>
              <li><a href="/login" className="hover:text-[#F2A9B9]">Đăng nhập</a></li>
              <li><a href="/register" className="hover:text-[#F2A9B9]">Đăng ký</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <p className="text-gray-600 text-sm">
              Email: contact@cvbuilder.ai<br/>
              Hỗ trợ: support@cvbuilder.ai
            </p>
          </div>
        </div>
        
        <div className="border-t pt-6">
          <p className="text-center text-gray-600 text-sm">
            &copy; 2025 CV Builder AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;
