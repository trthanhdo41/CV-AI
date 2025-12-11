import { useState, useRef } from "react";
import { Upload, X, User } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL } from "../config";

interface ImageUploadProps {
  currentImage?: string;
  onImageChange: (url: string) => void;
}

const ImageUpload = ({ currentImage, onImageChange }: ImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentImage || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Chỉ chấp nhận file ảnh (PNG, JPG, GIF, WEBP)");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Kích thước ảnh tối đa 5MB");
      return;
    }

    setIsUploading(true);

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;

        // Upload to ImgBB via backend
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/api/upload/image`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            image: base64String
          })
        });

        if (response.ok) {
          const data = await response.json();
          setPreviewUrl(data.url);
          onImageChange(data.url);
          toast.success("Upload ảnh thành công!");
        } else {
          const error = await response.json();
          toast.error(error.error || "Upload ảnh thất bại");
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("Lỗi khi upload ảnh");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl("");
    onImageChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        {previewUrl ? (
          <div className="relative group">
            <img
              src={previewUrl}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-[#F2A9B9]"
            />
            <button
              onClick={handleRemove}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              type="button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-[#F2A9B9]">
            <User className="w-16 h-16 text-gray-400" />
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        id="profile-image-upload"
      />

      <label
        htmlFor="profile-image-upload"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all ${
          isUploading
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#F2A9B9] hover:bg-[#e8879a] text-white"
        }`}
      >
        <Upload className="w-4 h-4" />
        {isUploading ? "Đang upload..." : previewUrl ? "Đổi ảnh" : "Tải ảnh lên"}
      </label>

      <p className="text-xs text-gray-500 text-center">
        PNG, JPG, GIF, WEBP (tối đa 5MB)
      </p>
    </div>
  );
};

export default ImageUpload;
