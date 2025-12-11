import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CVContent {
  jobPosition: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  objective: string;
  skills: string[];
}

const CVCreate = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState<CVContent>({
    jobPosition: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    objective: "",
    skills: [""]
  });

  // Load saved content from localStorage when component mounts
  useEffect(() => {
    const savedContent = localStorage.getItem("tempCVContent");
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        setContent(parsed);
        toast.info("Đã khôi phục dữ liệu đã nhập");
      } catch (e) {
        console.error("Error parsing saved content");
      }
    }
  }, []);

  const handleNext = () => {
    // Validate required fields
    if (!content.jobPosition || !content.fullName || !content.email) {
      toast.error("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    // Save to localStorage temporarily
    localStorage.setItem("tempCVContent", JSON.stringify(content));
    
    // Navigate to templates
    navigate("/templates");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo-main.png" alt="CV Builder AI" className="h-8" />
              <span className="text-xl font-bold">
                <span className="text-[#F2A9B9]">CV Builder</span> AI
              </span>
            </div>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-gray-600 hover:text-[#F2A9B9] transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tạo CV mới
          </h1>
          <p className="text-lg text-gray-600">
            Bước 1/2: Điền thông tin cơ bản
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Job Position - QUAN TRỌNG */}
          <section className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl border-2 border-[#F2A9B9]">
            <label className="block text-lg font-bold text-gray-900 mb-2">
              Vị trí ứng tuyển <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={content.jobPosition}
              onChange={(e) => setContent({ ...content, jobPosition: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-[#F2A9B9] focus:outline-none focus:ring-2 focus:ring-[#F2A9B9] text-lg font-semibold"
              placeholder="VD: Software Engineer, Marketing Manager, Data Analyst..."
              required
            />
            <p className="text-sm text-gray-600 mt-2">
              ⚠️ Vị trí này sẽ giúp AI đưa ra gợi ý phù hợp với công việc bạn ứng tuyển
            </p>
          </section>

          {/* Personal Info */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Thông tin cá nhân</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={content.fullName}
                  onChange={(e) => setContent({ ...content, fullName: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]"
                  placeholder="Nguyễn Văn A"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={content.email}
                  onChange={(e) => setContent({ ...content, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]"
                  placeholder="email@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  value={content.phone}
                  onChange={(e) => setContent({ ...content, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]"
                  placeholder="0123456789"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Địa chỉ
                </label>
                <input
                  type="text"
                  value={content.address}
                  onChange={(e) => setContent({ ...content, address: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]"
                  placeholder="Hà Nội, Việt Nam"
                />
              </div>
            </div>
          </section>

          {/* Objective */}
          <section>
            <label className="block text-lg font-bold text-gray-900 mb-2">
              Mục tiêu nghề nghiệp
            </label>
            <textarea
              value={content.objective}
              onChange={(e) => setContent({ ...content, objective: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9] min-h-[100px]"
              placeholder="Mô tả mục tiêu nghề nghiệp của bạn..."
            />
          </section>

          {/* Skills */}
          <section>
            <label className="block text-lg font-bold text-gray-900 mb-2">
              Kỹ năng
            </label>
            {content.skills.map((skill, index) => (
              <div key={index} className="mb-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => {
                    const newSkills = [...content.skills];
                    newSkills[index] = e.target.value;
                    setContent({ ...content, skills: newSkills });
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]"
                  placeholder="VD: JavaScript, React, Node.js"
                />
              </div>
            ))}
            <button
              onClick={() => setContent({ ...content, skills: [...content.skills, ""] })}
              className="text-[#F2A9B9] hover:underline text-sm"
            >
              + Thêm kỹ năng
            </button>
          </section>

          {/* Next Button */}
          <div className="flex justify-end pt-6">
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-8 py-3 rounded-full transition-all shadow-lg text-lg font-semibold"
            >
              Tiếp theo: Chọn mẫu CV
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CVCreate;
