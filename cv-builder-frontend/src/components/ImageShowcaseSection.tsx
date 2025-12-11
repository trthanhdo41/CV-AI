
import React from "react";

const ImageShowcaseSection = () => {
  return (
    <section className="w-full pt-0 pb-8 sm:pb-12 bg-white" id="showcase">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-gray-900 mb-3 sm:mb-4">
            Trải Nghiệm Tương Lai Ngay Hôm Nay
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Công nghệ AI tiên tiến được thiết kế để thay đổi cách bạn tạo CV 
            và tìm kiếm công việc trong thời đại số.
          </p>
        </div>
        
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant mx-auto max-w-4xl animate-on-scroll">
          <div className="w-full">
            <img 
              src="/modernresumes.webp" 
              alt="CV Builder AI - Tạo CV chuyên nghiệp với AI" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="bg-white p-4 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-display font-semibold mb-3 sm:mb-4">Công Nghệ AI Thế Hệ Mới</h3>
            <p className="text-gray-700 text-sm sm:text-base">
              Được xây dựng với công nghệ AI tiên tiến và giao diện thân thiện, CV Builder AI 
              giúp bạn tạo CV chuyên nghiệp một cách dễ dàng, từ sinh viên đến chuyên gia, 
              mọi người đều có thể tạo CV ấn tượng trong vài phút.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcaseSection;
