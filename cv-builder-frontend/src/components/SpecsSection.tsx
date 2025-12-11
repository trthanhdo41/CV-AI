
import React from "react";

const SpecsSection = () => {
  return (
    <section className="w-full py-6 sm:py-10 bg-white" id="specifications">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Header with badge and line */}
        <div className="flex items-center gap-4 mb-8 sm:mb-16">
          <div className="flex items-center gap-4">
            <div className="pulse-chip">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F2A9B9] text-white mr-2">3</span>
              <span>Về chúng tôi</span>
            </div>
          </div>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>
        
        {/* Main content with text mask image - responsive text sizing */}
        <div className="max-w-5xl pl-4 sm:pl-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display leading-tight mb-8 sm:mb-12">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600">
              CV Builder AI không chỉ là công cụ tạo CV, mà là trợ lý thông minh giúp bạn tạo ra bản CV hoàn hảo. Với công nghệ AI tiên tiến, chúng tôi giúp bạn tiết kiệm thời gian và tăng cơ hội thành công trong việc tìm kiếm công việc mơ ước.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
