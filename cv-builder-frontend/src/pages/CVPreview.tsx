import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Download, ArrowLeft, Edit, Palette, Briefcase, Sparkles, FileText, User, Zap } from "lucide-react";
import { API_BASE_URL } from "../config";
import ModernTemplate from "../components/templates/ModernTemplate";
import MinimalistTemplate from "../components/templates/MinimalistTemplate";
import CreativeTemplate from "../components/templates/CreativeTemplate";
import ExecutiveTemplate from "../components/templates/ExecutiveTemplate";
import TechTemplate from "../components/templates/TechTemplate";

interface CVData {
  id: number;
  title: string;
  content_json: string;
  template_id: number;
}

const CVPreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cv, setCV] = useState<CVData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [isChangingTemplate, setIsChangingTemplate] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetchCV();
  }, [id]);

  const fetchCV = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCV(data);
      }
    } catch (error) {
      toast.error("Lỗi khi tải CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeTemplate = async (templateId: number) => {
    setIsChangingTemplate(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          template_id: templateId
        })
      });

      if (response.ok) {
        toast.success("Đổi template thành công!");
        setShowTemplateModal(false);
        fetchCV(); // Reload CV data
      } else {
        toast.error("Lỗi khi đổi template");
      }
    } catch (error) {
      toast.error("Lỗi kết nối server");
    } finally {
      setIsChangingTemplate(false);
    }
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/export/cv/${id}/pdf`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${cv?.title || "CV"}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Xuất PDF thành công!");
      } else {
        toast.error("Lỗi khi xuất PDF");
      }
    } catch (error) {
      toast.error("Lỗi kết nối server");
    } finally {
      setIsExporting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#F2A9B9] border-t-transparent"></div>
      </div>
    );
  }

  if (!cv) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Không tìm thấy CV</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[#F2A9B9] hover:underline"
          >
            Quay lại Dashboard
          </button>
        </div>
      </div>
    );
  }

  const content = JSON.parse(cv.content_json);

  const renderTemplate = () => {
    switch (cv.template_id) {
      case 4: // Modern Professional
        return <ModernTemplate content={content} />;
      case 6: // Minimalist
        return <MinimalistTemplate content={content} />;
      case 5: // Creative Designer
        return <CreativeTemplate content={content} />;
      case 7: // Executive
        return <ExecutiveTemplate content={content} />;
      case 8: // Tech Professional
        return <TechTemplate content={content} />;
      default:
        return <ModernTemplate content={content} />;
    }
  };

  const getTemplateOptions = () => [
    {
      id: 4,
      name: "Modern Professional",
      description: "Mẫu CV hiện đại, chuyên nghiệp phù hợp với mọi ngành nghề",
      icon: <Briefcase className="w-16 h-16 text-[#F2A9B9]" />
    },
    {
      id: 6,
      name: "Minimalist",
      description: "Mẫu CV tối giản, đơn giản nhưng tinh tế",
      icon: <FileText className="w-16 h-16 text-gray-600" />
    },
    {
      id: 5,
      name: "Creative Designer",
      description: "Mẫu CV sáng tạo dành cho designer, nghệ sĩ",
      icon: <Sparkles className="w-16 h-16 text-purple-500" />
    },
    {
      id: 7,
      name: "Executive",
      description: "Mẫu CV sang trọng cho vị trí quản lý, điều hành",
      icon: <User className="w-16 h-16 text-blue-600" />
    },
    {
      id: 8,
      name: "Tech Professional",
      description: "Mẫu CV dành cho lập trình viên, IT",
      icon: <Zap className="w-16 h-16 text-orange-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="text-gray-600 hover:text-[#F2A9B9]"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">{cv.title}</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowTemplateModal(true)}
                className="inline-flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-700 px-4 py-2 rounded-lg transition-all"
              >
                <Palette className="w-4 h-4" />
                Đổi Template
              </button>
              <button
                onClick={() => navigate(`/cv/edit/${id}`)}
                className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-all"
              >
                <Edit className="w-4 h-4" />
                Chỉnh sửa
              </button>
              <button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                {isExporting ? "Đang xuất..." : "Xuất PDF"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Preview */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-lg shadow-xl" id="cv-preview">
          {renderTemplate()}
        </div>
      </main>

      {/* Template Selection Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Chọn Template</h2>
              <button
                onClick={() => setShowTemplateModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getTemplateOptions().map((template) => (
                  <div
                    key={template.id}
                    className={`border-2 rounded-lg overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                      cv?.template_id === template.id
                        ? "border-[#F2A9B9] ring-2 ring-[#F2A9B9] ring-opacity-50"
                        : "border-gray-200 hover:border-[#F2A9B9]"
                    }`}
                    onClick={() => handleChangeTemplate(template.id)}
                  >
                    <div className="aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 relative flex items-center justify-center">
                      <div className="text-center">
                        {template.icon}
                      </div>
                      {cv?.template_id === template.id && (
                        <div className="absolute top-2 right-2 bg-[#F2A9B9] text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Đang dùng
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {template.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {isChangingTemplate && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-6 flex items-center gap-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-4 border-[#F2A9B9] border-t-transparent"></div>
                    <span className="text-gray-700">Đang đổi template...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CVPreview;
