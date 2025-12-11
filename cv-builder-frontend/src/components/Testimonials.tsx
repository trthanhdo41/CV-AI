
import React, { useRef } from "react";

interface TestimonialProps {
  content: string;
  author: string;
  role: string;
  gradient: string;
  backgroundImage?: string;
}

const testimonials: TestimonialProps[] = [{
  content: "CV Builder AI giúp tôi tạo CV chuyên nghiệp chỉ trong 10 phút. Trợ lý AI thực sự thông minh và hữu ích!",
  author: "Nguyễn Văn An",
  role: "Software Engineer, Tech Corp",
  gradient: "from-pink-400 via-pink-500 to-pink-600",
  backgroundImage: "/background-section1.png"
}, {
  content: "Tôi đã thử nhiều công cụ tạo CV nhưng CV Builder AI là tốt nhất. Giao diện đẹp, dễ dùng và AI rất hữu ích.",
  author: "Trần Thị Mai",
  role: "Marketing Manager, StartUp XYZ",
  gradient: "from-purple-400 via-pink-400 to-pink-500",
  backgroundImage: "/background-section2.png"
}, {
  content: "Nhờ CV Builder AI, tôi đã có được công việc mơ ước. CV của tôi trông rất chuyên nghiệp và ấn tượng.",
  author: "Lê Hoàng Nam",
  role: "Data Analyst, Big Data Co.",
  gradient: "from-pink-500 via-pink-600 to-purple-600",
  backgroundImage: "/background-section3.png"
}, {
  content: "Công cụ tuyệt vời cho sinh viên mới ra trường. Miễn phí, dễ dùng và có AI hỗ trợ viết nội dung.",
  author: "Phạm Minh Tuấn",
  role: "Fresh Graduate, University",
  gradient: "from-pink-400 via-purple-400 to-purple-500",
  backgroundImage: "/background-section1.png"
}];

const TestimonialCard = ({
  content,
  author,
  role,
  gradient
}: TestimonialProps) => {
  return <div className={`bg-gradient-to-br ${gradient} rounded-lg p-8 h-full flex flex-col justify-between text-white transform transition-transform duration-300 hover:-translate-y-2 relative overflow-hidden shadow-lg`}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 z-10 rounded-bl-full"></div>
      
      <div className="relative z-0">
        <p className="text-xl mb-8 font-medium leading-relaxed pr-20">{`"${content}"`}</p>
        <div>
          <h4 className="font-semibold text-xl">{author}</h4>
          <p className="text-white/80">{role}</p>
        </div>
      </div>
    </div>;
};

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  return <section className="py-12 bg-white relative" id="testimonials" ref={sectionRef}> {/* Reduced from py-20 */}
      <div className="section-container opacity-0 animate-on-scroll">
        <div className="flex items-center gap-4 mb-6">
          <div className="pulse-chip">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">04</span>
            <span>Đánh giá</span>
          </div>
        </div>
        
        <h2 className="text-5xl font-display font-bold mb-12 text-left">Người dùng nói gì</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => <TestimonialCard key={index} content={testimonial.content} author={testimonial.author} role={testimonial.role} gradient={testimonial.gradient} />)}
        </div>
      </div>
    </section>;
};

export default Testimonials;
