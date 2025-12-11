import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { History, RotateCcw, Plus } from "lucide-react";
import { API_BASE_URL } from "../config";

interface Version {
  id: number;
  version_name: string;
  created_at: string;
}

interface VersionManagerProps {
  cvId: string;
  onRestore: () => void;
}

const VersionManager: React.FC<VersionManagerProps> = ({ cvId, onRestore }) => {
  const [versions, setVersions] = useState<Version[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchVersions();
    }
  }, [isOpen]);

  const fetchVersions = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${cvId}/versions`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setVersions(data);
      }
    } catch (error) {
      toast.error("Lỗi khi tải versions");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateVersion = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${cvId}/versions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          version_name: `Version ${versions.length + 1}`
        })
      });

      if (response.ok) {
        toast.success("Lưu version thành công!");
        fetchVersions();
      }
    } catch (error) {
      toast.error("Lỗi khi lưu version");
    }
  };

  const handleRestoreVersion = async (versionId: number) => {
    if (!confirm("Bạn có chắc muốn khôi phục version này?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${API_BASE_URL}/api/cv/${cvId}/versions/${versionId}/restore`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.ok) {
        toast.success("Khôi phục version thành công!");
        setIsOpen(false);
        onRestore();
      }
    } catch (error) {
      toast.error("Lỗi khi khôi phục version");
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg transition-all"
      >
        <History className="w-4 h-4" />
        Versions
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Quản lý Versions</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <button
                onClick={handleCreateVersion}
                className="w-full mb-4 inline-flex items-center justify-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-3 rounded-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                Lưu version hiện tại
              </button>

              {isLoading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-[#F2A9B9] border-t-transparent"></div>
                </div>
              ) : versions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Chưa có version nào
                </div>
              ) : (
                <div className="space-y-3">
                  {versions.map((version) => (
                    <div
                      key={version.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {version.version_name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {new Date(version.created_at).toLocaleString("vi-VN")}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRestoreVersion(version.id)}
                        className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg transition-all text-sm"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Khôi phục
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VersionManager;
