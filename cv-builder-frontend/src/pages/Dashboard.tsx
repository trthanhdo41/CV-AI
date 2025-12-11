import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Plus, FileText, Edit, Trash2, Download } from "lucide-react";
import { API_BASE_URL } from "../config";

interface CV {
  id: number;
  title: string;
  template_id: number;
  updated_at: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [cvs, setCvs] = useState<CV[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Get user info from localStorage
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setUserName(user.full_name || user.email);
      } catch (e) {
        console.error("Error parsing user data");
      }
    }

    fetchCVs();
  }, []);

  const fetchCVs = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/list`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCvs(data);
      } else if (response.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Lỗi kết nối server");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Đăng xuất thành công");
    navigate("/");
  };

  const handleDeleteCV = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa CV này?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        toast.success("Xóa CV thành công");
        fetchCVs();
      }
    } catch (error) {
      toast.error("Lỗi khi xóa CV");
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
              <span className="text-gray-600">
                Xin chào, <span className="font-semibold text-[#F2A9B9]">{userName || "bạn"}</span>!
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-[#F2A9B9] transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CV của tôi</h1>
          <p className="text-gray-600">Quản lý và chỉnh sửa các CV của bạn</p>
        </div>

        {/* Create New CV Button */}
        <button
          onClick={() => navigate("/cv/create")}
          className="mb-8 inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-6 py-3 rounded-full transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Tạo CV mới
        </button>

        {/* CV List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#F2A9B9] border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Đang tải...</p>
          </div>
        ) : cvs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Chưa có CV nào
            </h3>
            <p className="text-gray-600 mb-6">
              Bắt đầu tạo CV đầu tiên của bạn ngay!
            </p>
            <button
              onClick={() => navigate("/cv/create")}
              className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-6 py-3 rounded-full transition-all"
            >
              <Plus className="w-5 h-5" />
              Tạo CV mới
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cvs.map((cv) => (
              <div
                key={cv.id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {cv.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Cập nhật: {new Date(cv.updated_at).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <FileText className="w-8 h-8 text-[#F2A9B9]" />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/cv/edit/${cv.id}`)}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg transition-all text-sm"
                  >
                    <Edit className="w-4 h-4" />
                    Chỉnh sửa
                  </button>
                  <button
                    onClick={() => navigate(`/cv/preview/${cv.id}`)}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-all text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Xuất PDF
                  </button>
                  <button
                    onClick={() => handleDeleteCV(cv.id)}
                    className="inline-flex items-center justify-center bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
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

export default Dashboard;
