import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, Briefcase, FileText, Sparkles, User, Zap } from "lucide-react";
import { API_BASE_URL } from "../config";

interface Template {
  id: number;
  name: string;
  description: string;
  preview_image: string;
}

const Templates = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/templates/`);
      
      if (response.ok) {
        const data = await response.json();
        setTemplates(data);
      }
    } catch (error) {
      toast.error("Lỗi kết nối server");
    } finally {
      setIsLoading(false);
    }
  };

  const getTemplateIcon = (templateId: number) => {
    const iconClass = "w-12 h-12";
    switch (templateId) {
      case 4: // Modern Professional
        return <Briefcase className={`${iconClass} text-[#F2A9B9]`} />;
      case 6: // Minimalist
        return <FileText className={`${iconClass} text-gray-600`} />;
      case 5: // Creative Designer
        return <Sparkles className={`${iconClass} text-purple-500`} />;
      case 7: // Executive
        return <User className={`${iconClass} text-blue-600`} />;
      case 8: // Tech Professional
        return <Zap className={`${iconClass} text-orange-500`} />;
      default:
        return <Briefcase className={`${iconClass} text-[#F2A9B9]`} />;
    }
  };

  const handleSelectTemplate = async (templateId: number) => {
    try {
      const token = localStorage.getItem("token");
      
      // Get temporary CV content from localStorage
      const tempContentStr = localStorage.getItem("tempCVContent");
      let cvContent = {};
      let cvTitle = "CV chưa có tiêu đề";
      
      if (tempContentStr) {
        const tempContent = JSON.parse(tempContentStr);
        cvContent = tempContent;
        cvTitle = tempContent.jobPosition ? `CV ${tempContent.jobPosition}` : cvTitle;
      }
      
      const response = await fetch(`${API_BASE_URL}/api/cv/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          template_id: templateId,
          title: cvTitle,
          content: cvContent
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Clear temporary content
        localStorage.removeItem("tempCVContent");
        toast.success("Tạo CV thành công!");
        navigate(`/cv/edit/${data.id}`);
      }
    } catch (error) {
      toast.error("Lỗi khi tạo CV");
    }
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
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/cv/create")}
                className="inline-flex items-center gap-2 text-gray-600 hover:text-[#F2A9B9] transition-colors"
              >
                ← Quay lại bước 1
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="text-gray-600 hover:text-[#F2A9B9] transition-colors"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Chọn mẫu CV của bạn
          </h1>
          <p className="text-lg text-gray-600">
            Bước 2/2: Chọn một trong các mẫu CV chuyên nghiệp dưới đây
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#F2A9B9] border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Đang tải templates...</p>
          </div>
        ) : templates.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <p className="text-gray-600">Chưa có template nào</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col ${
                  selectedTemplate === template.id ? "ring-4 ring-[#F2A9B9]" : ""
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 relative flex items-center justify-center">
                  <div className="text-center">
                    {getTemplateIcon(template.id)}
                  </div>
                  {selectedTemplate === template.id && (
                    <div className="absolute top-2 right-2 bg-[#F2A9B9] text-white rounded-full p-1.5">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {template.name}
                  </h3>
                  <p className="text-gray-600 text-xs mb-3 flex-1 line-clamp-2">
                    {template.description}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectTemplate(template.id);
                    }}
                    className="w-full bg-[#F2A9B9] hover:bg-[#e8879a] text-white py-2 rounded-lg transition-all font-semibold text-sm"
                  >
                    Chọn mẫu này
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Templates;
