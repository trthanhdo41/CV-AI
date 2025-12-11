import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Save, Sparkles, Eye, ArrowLeft, Plus, Trash2, User, Briefcase, GraduationCap, Award, Code, Activity, FileCheck, Globe, Heart } from "lucide-react";
import VersionManager from "../components/VersionManager";
import ImageUpload from "../components/ImageUpload";
import { API_BASE_URL } from "../config";

interface Education {
  school: string;
  degree: string;
  major: string;
  gpa?: string;
  startDate: string;
  endDate: string;
  description?: string;
}

interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Project {
  name: string;
  role: string;
  duration: string;
  description: string;
  technologies?: string;
}

interface ActivityItem {
  organization: string;
  role: string;
  duration: string;
  description: string;
}

interface CertificateItem {
  name: string;
  issuer: string;
  date: string;
}

interface AwardItem {
  name: string;
  issuer: string;
  date: string;
  description?: string;
}

interface Language {
  name: string;
  level: string;
}

interface Skill {
  name: string;
  level: string;
}

interface CVContent {
  profileImage?: string;
  jobPosition?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  objective?: string;
  education?: Education[];
  experience?: Experience[];
  skills?: Skill[];
  projects?: Project[];
  activities?: ActivityItem[];
  certificates?: CertificateItem[];
  awards?: AwardItem[];
  languages?: Language[];
  interests?: string[];
}

const CVEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("CV chưa có tiêu đề");
  const [content, setContent] = useState<CVContent>({
    profileImage: "",
    jobPosition: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    objective: "",
    education: [{ school: "", degree: "", major: "", gpa: "", startDate: "", endDate: "", description: "" }],
    experience: [{ company: "", position: "", startDate: "", endDate: "", current: false, description: "" }],
    skills: [{ name: "", level: "Intermediate" }],
    projects: [],
    activities: [],
    certificates: [],
    awards: [],
    languages: [],
    interests: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [aiField, setAiField] = useState<string | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showBulkAIModal, setShowBulkAIModal] = useState(false);
  const [bulkAISuggestions, setBulkAISuggestions] = useState<any[]>([]);
  const [selectedSuggestions, setSelectedSuggestions] = useState<Set<string>>(new Set());
  const [isBulkAILoading, setIsBulkAILoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    if (id) {
      fetchCV();
    } else {
      setIsLoading(false);
    }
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
        setTitle(data.title);
        const parsedContent = JSON.parse(data.content_json);
        
        // Normalize old data format to new format
        if (parsedContent.skills && Array.isArray(parsedContent.skills)) {
          parsedContent.skills = parsedContent.skills.map((skill: any) => {
            if (typeof skill === 'string') {
              return { name: skill, level: 'Intermediate' };
            }
            return skill;
          });
        }
        
        if (parsedContent.education && Array.isArray(parsedContent.education)) {
          parsedContent.education = parsedContent.education.map((edu: any) => ({
            school: edu.school || '',
            degree: edu.degree || '',
            major: edu.major || '',
            gpa: edu.gpa || '',
            startDate: edu.startDate || edu.year || '',
            endDate: edu.endDate || '',
            description: edu.description || ''
          }));
        }
        
        if (parsedContent.experience && Array.isArray(parsedContent.experience)) {
          parsedContent.experience = parsedContent.experience.map((exp: any) => ({
            company: exp.company || '',
            position: exp.position || '',
            startDate: exp.startDate || '',
            endDate: exp.endDate || exp.duration || '',
            current: exp.current || false,
            description: exp.description || ''
          }));
        }
        
        setContent(parsedContent);
      }
    } catch (error) {
      toast.error("Lỗi khi tải CV");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/cv/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          content
        })
      });

      if (response.ok) {
        toast.success("Lưu CV thành công!");
      }
    } catch (error) {
      toast.error("Lỗi khi lưu CV");
    } finally {
      setIsSaving(false);
    }
  };

  const [aiIndex, setAiIndex] = useState<number | null>(null);

  const handleAIImprove = async (field: string, text: string, index?: number) => {
    setAiField(field);
    setAiIndex(index ?? null);
    setIsAiLoading(true);
    setAiSuggestion("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/ai/improve`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          text,
          context: `${field} - Vị trí ứng tuyển: ${content.jobPosition || "Chưa xác định"}`,
          job_title: content.jobPosition
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAiSuggestion(data.improved);
      } else {
        toast.error("Lỗi khi gọi AI");
      }
    } catch (error) {
      toast.error("Lỗi kết nối AI");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAcceptAI = () => {
    if (aiField && aiSuggestion) {
      if (aiIndex !== null) {
        const field = aiField.split("_")[0] as keyof CVContent;
        const array = content[field] as any[];
        const newArray = [...array];
        newArray[aiIndex] = { ...newArray[aiIndex], description: aiSuggestion };
        setContent({ ...content, [field]: newArray });
      } else {
        setContent({ ...content, [aiField]: aiSuggestion });
      }
      setAiField(null);
      setAiIndex(null);
      setAiSuggestion("");
      toast.success("Đã áp dụng gợi ý AI");
    }
  };

  // Helper functions
  const addEducation = () => setContent({ ...content, education: [...(content.education || []), { school: "", degree: "", major: "", gpa: "", startDate: "", endDate: "", description: "" }] });
  const removeEducation = (index: number) => setContent({ ...content, education: content.education?.filter((_, i) => i !== index) });
  const addExperience = () => setContent({ ...content, experience: [...(content.experience || []), { company: "", position: "", startDate: "", endDate: "", current: false, description: "" }] });
  const removeExperience = (index: number) => setContent({ ...content, experience: content.experience?.filter((_, i) => i !== index) });
  const addSkill = () => setContent({ ...content, skills: [...(content.skills || []), { name: "", level: "Intermediate" }] });
  const removeSkill = (index: number) => setContent({ ...content, skills: content.skills?.filter((_, i) => i !== index) });
  const addProject = () => setContent({ ...content, projects: [...(content.projects || []), { name: "", role: "", duration: "", description: "", technologies: "" }] });
  const removeProject = (index: number) => setContent({ ...content, projects: content.projects?.filter((_, i) => i !== index) });
  const addActivity = () => setContent({ ...content, activities: [...(content.activities || []), { organization: "", role: "", duration: "", description: "" }] });
  const removeActivity = (index: number) => setContent({ ...content, activities: content.activities?.filter((_, i) => i !== index) });
  const addCertificate = () => setContent({ ...content, certificates: [...(content.certificates || []), { name: "", issuer: "", date: "" }] });
  const removeCertificate = (index: number) => setContent({ ...content, certificates: content.certificates?.filter((_, i) => i !== index) });
  const addAward = () => setContent({ ...content, awards: [...(content.awards || []), { name: "", issuer: "", date: "", description: "" }] });
  const removeAward = (index: number) => setContent({ ...content, awards: content.awards?.filter((_, i) => i !== index) });
  const addLanguage = () => setContent({ ...content, languages: [...(content.languages || []), { name: "", level: "Intermediate" }] });
  const removeLanguage = (index: number) => setContent({ ...content, languages: content.languages?.filter((_, i) => i !== index) });
  const addInterest = () => setContent({ ...content, interests: [...(content.interests || []), ""] });
  const removeInterest = (index: number) => setContent({ ...content, interests: content.interests?.filter((_, i) => i !== index) });

  const handleBulkAIImprove = async () => {
    setIsBulkAILoading(true);
    setShowBulkAIModal(true);
    setBulkAISuggestions([]);
    setSelectedSuggestions(new Set());

    const suggestions: any[] = [];
    const token = localStorage.getItem("token");

    try {
      // Objective
      if (content.objective) {
        const res = await fetch(`${API_BASE_URL}/api/ai/improve`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ text: content.objective, context: "Mục tiêu nghề nghiệp", job_title: content.jobPosition })
        });
        if (res.ok) {
          const data = await res.json();
          suggestions.push({ id: "objective", label: "Mục tiêu nghề nghiệp", original: content.objective, improved: data.improved });
        }
      }

      // Education
      content.education?.forEach(async (edu, idx) => {
        if (edu.description) {
          const res = await fetch(`${API_BASE_URL}/api/ai/improve`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: edu.description, context: `Học vấn - ${edu.school}`, job_title: content.jobPosition })
          });
          if (res.ok) {
            const data = await res.json();
            suggestions.push({ id: `education_${idx}`, label: `Học vấn #${idx + 1} - ${edu.school}`, original: edu.description, improved: data.improved, index: idx });
          }
        }
      });

      // Experience
      content.experience?.forEach(async (exp, idx) => {
        if (exp.description) {
          const res = await fetch(`${API_BASE_URL}/api/ai/improve`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: exp.description, context: `Kinh nghiệm - ${exp.company}`, job_title: content.jobPosition })
          });
          if (res.ok) {
            const data = await res.json();
            suggestions.push({ id: `experience_${idx}`, label: `Kinh nghiệm #${idx + 1} - ${exp.company}`, original: exp.description, improved: data.improved, index: idx });
          }
        }
      });

      // Projects
      content.projects?.forEach(async (proj, idx) => {
        if (proj.description) {
          const res = await fetch(`${API_BASE_URL}/api/ai/improve`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: proj.description, context: `Dự án - ${proj.name}`, job_title: content.jobPosition })
          });
          if (res.ok) {
            const data = await res.json();
            suggestions.push({ id: `projects_${idx}`, label: `Dự án #${idx + 1} - ${proj.name}`, original: proj.description, improved: data.improved, index: idx });
          }
        }
      });

      // Activities
      content.activities?.forEach(async (act, idx) => {
        if (act.description) {
          const res = await fetch(`${API_BASE_URL}/api/ai/improve`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ text: act.description, context: `Hoạt động - ${act.organization}`, job_title: content.jobPosition })
          });
          if (res.ok) {
            const data = await res.json();
            suggestions.push({ id: `activities_${idx}`, label: `Hoạt động #${idx + 1} - ${act.organization}`, original: act.description, improved: data.improved, index: idx });
          }
        }
      });

      // Wait a bit for all requests
      await new Promise(resolve => setTimeout(resolve, 3000));
      setBulkAISuggestions(suggestions);
      
      // Auto-select all
      const allIds = new Set(suggestions.map(s => s.id));
      setSelectedSuggestions(allIds);
    } catch (error) {
      toast.error("Lỗi khi gọi AI");
    } finally {
      setIsBulkAILoading(false);
    }
  };

  const handleApplyBulkAI = () => {
    const newContent = { ...content };
    
    bulkAISuggestions.forEach(suggestion => {
      if (selectedSuggestions.has(suggestion.id)) {
        if (suggestion.id === "objective") {
          newContent.objective = suggestion.improved;
        } else if (suggestion.id.startsWith("education_")) {
          const idx = suggestion.index;
          if (newContent.education && newContent.education[idx]) {
            newContent.education[idx].description = suggestion.improved;
          }
        } else if (suggestion.id.startsWith("experience_")) {
          const idx = suggestion.index;
          if (newContent.experience && newContent.experience[idx]) {
            newContent.experience[idx].description = suggestion.improved;
          }
        } else if (suggestion.id.startsWith("projects_")) {
          const idx = suggestion.index;
          if (newContent.projects && newContent.projects[idx]) {
            newContent.projects[idx].description = suggestion.improved;
          }
        } else if (suggestion.id.startsWith("activities_")) {
          const idx = suggestion.index;
          if (newContent.activities && newContent.activities[idx]) {
            newContent.activities[idx].description = suggestion.improved;
          }
        }
      }
    });

    setContent(newContent);
    setShowBulkAIModal(false);
    toast.success(`Đã áp dụng ${selectedSuggestions.size} gợi ý AI`);
  };

  const toggleSuggestion = (id: string) => {
    const newSelected = new Set(selectedSuggestions);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedSuggestions(newSelected);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#F2A9B9] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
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
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-bold border-none focus:outline-none focus:ring-2 focus:ring-[#F2A9B9] rounded px-2"
              />
            </div>
            <div className="flex items-center gap-3">
              {id && <VersionManager cvId={id} onRestore={fetchCV} />}
              <button
                onClick={handleBulkAIImprove}
                disabled={isBulkAILoading}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                {isBulkAILoading ? "Đang phân tích..." : "Cải thiện toàn bộ với AI"}
              </button>
              <button
                onClick={() => navigate(`/cv/preview/${id}`)}
                className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-all"
              >
                <Eye className="w-4 h-4" />
                Xem trước
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Đang lưu..." : "Lưu"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          
          {/* Profile Image */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-6 h-6 text-[#F2A9B9]" />
              <h2 className="text-2xl font-bold text-gray-900">Ảnh đại diện</h2>
            </div>
            <ImageUpload
              currentImage={content.profileImage}
              onImageChange={(url) => setContent({ ...content, profileImage: url })}
            />
          </section>

          {/* Job Position - HIGHLIGHTED */}
          <section className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl shadow-lg p-8 border-2 border-[#F2A9B9]">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-6 h-6 text-[#F2A9B9]" />
              <h2 className="text-2xl font-bold text-gray-900">Vị trí ứng tuyển</h2>
            </div>
            <input
              type="text"
              value={content.jobPosition}
              onChange={(e) => setContent({ ...content, jobPosition: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-[#F2A9B9] focus:outline-none focus:ring-2 focus:ring-[#F2A9B9] text-lg font-semibold"
              placeholder="VD: Software Engineer, Marketing Manager, Data Analyst..."
            />
            <p className="text-sm text-gray-600 mt-2">
              ⚠️ Vị trí này sẽ giúp AI đưa ra gợi ý phù hợp với công việc bạn ứng tuyển
            </p>
          </section>

          {/* Personal Info */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-6 h-6 text-[#F2A9B9]" />
              <h2 className="text-2xl font-bold text-gray-900">Thông tin cá nhân</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên <span className="text-red-500">*</span></label>
                <input type="text" value={content.fullName} onChange={(e) => setContent({ ...content, fullName: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Nguyễn Văn A" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                <input type="email" value={content.email} onChange={(e) => setContent({ ...content, email: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
                <input type="tel" value={content.phone} onChange={(e) => setContent({ ...content, phone: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]" placeholder="0123456789" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ngày sinh</label>
                <input type="date" value={content.dateOfBirth} onChange={(e) => setContent({ ...content, dateOfBirth: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ</label>
                <input type="text" value={content.address} onChange={(e) => setContent({ ...content, address: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Hà Nội, Việt Nam" />
              </div>
            </div>
          </section>

          {/* Objective */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Mục tiêu nghề nghiệp</h2>
              </div>
              <button onClick={() => handleAIImprove("objective", content.objective || "")} disabled={!content.objective || isAiLoading} className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50 text-sm">
                <Sparkles className="w-4 h-4" />
                Cải thiện với AI
              </button>
            </div>
            <textarea value={content.objective} onChange={(e) => setContent({ ...content, objective: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F2A9B9] min-h-[120px]" placeholder="Mô tả mục tiêu nghề nghiệp của bạn..." />
            {aiField === "objective" && (
              <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-[#F2A9B9]">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#F2A9B9]" />
                  <span className="font-semibold text-gray-900">Gợi ý từ AI:</span>
                </div>
                {isAiLoading ? (
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#F2A9B9] border-t-transparent"></div>
                    Đang phân tích...
                  </div>
                ) : (
                  <>
                    <p className="text-gray-700 mb-3 whitespace-pre-wrap">{aiSuggestion}</p>
                    <div className="flex gap-2">
                      <button onClick={handleAcceptAI} className="bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm">Chấp nhận</button>
                      <button onClick={() => setAiField(null)} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm">Từ chối</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </section>

          {/* Education - Học vấn */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Học vấn</h2>
              </div>
              <button onClick={addEducation} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm">
                <Plus className="w-4 h-4" />Thêm
              </button>
            </div>
            {content.education?.map((edu, idx) => (
              <div key={idx} className="mb-4 p-4 border-2 border-gray-200 rounded-lg relative">
                {(content.education?.length || 0) > 1 && <button onClick={() => removeEducation(idx)} className="absolute top-2 right-2 text-red-500"><Trash2 className="w-4 h-4" /></button>}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input type="text" value={edu.school} onChange={(e) => { const n = [...(content.education || [])]; n[idx].school = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Trường" />
                  <input type="text" value={edu.degree} onChange={(e) => { const n = [...(content.education || [])]; n[idx].degree = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Bằng cấp" />
                  <input type="text" value={edu.major} onChange={(e) => { const n = [...(content.education || [])]; n[idx].major = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Chuyên ngành" />
                  <input type="text" value={edu.gpa} onChange={(e) => { const n = [...(content.education || [])]; n[idx].gpa = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="GPA" />
                  <input type="text" value={edu.startDate} onChange={(e) => { const n = [...(content.education || [])]; n[idx].startDate = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Từ năm" />
                  <input type="text" value={edu.endDate} onChange={(e) => { const n = [...(content.education || [])]; n[idx].endDate = e.target.value; setContent({ ...content, education: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Đến năm" />
                </div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium">Mô tả</label>
                  <button onClick={() => handleAIImprove("education_description", edu.description || "", idx)} disabled={!edu.description || isAiLoading} className="text-purple-600 text-sm disabled:opacity-50"><Sparkles className="w-3 h-3 inline" /> AI</button>
                </div>
                <textarea value={edu.description} onChange={(e) => { const n = [...(content.education || [])]; n[idx].description = e.target.value; setContent({ ...content, education: n }); }} className="w-full px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9] min-h-[60px]" placeholder="Thành tích..." />
                {aiField === "education_description" && aiIndex === idx && aiSuggestion && (
                  <div className="mt-2 p-2 bg-purple-50 rounded border">
                    <p className="text-sm mb-2">{aiSuggestion}</p>
                    <button onClick={handleAcceptAI} className="bg-[#F2A9B9] text-white px-3 py-1 rounded text-sm mr-2">Chấp nhận</button>
                    <button onClick={() => setAiField(null)} className="bg-gray-200 px-3 py-1 rounded text-sm">Từ chối</button>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Experience - Kinh nghiệm */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Kinh nghiệm làm việc</h2>
              </div>
              <button onClick={addExperience} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm">
                <Plus className="w-4 h-4" />Thêm
              </button>
            </div>
            {content.experience?.map((exp, idx) => (
              <div key={idx} className="mb-4 p-4 border-2 border-gray-200 rounded-lg relative">
                {(content.experience?.length || 0) > 1 && <button onClick={() => removeExperience(idx)} className="absolute top-2 right-2 text-red-500"><Trash2 className="w-4 h-4" /></button>}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <input type="text" value={exp.company} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].company = e.target.value; setContent({ ...content, experience: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Công ty" />
                  <input type="text" value={exp.position} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].position = e.target.value; setContent({ ...content, experience: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Vị trí" />
                  <input type="text" value={exp.startDate} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].startDate = e.target.value; setContent({ ...content, experience: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Từ ngày" />
                  <input type="text" value={exp.endDate} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].endDate = e.target.value; setContent({ ...content, experience: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Đến ngày" disabled={exp.current} />
                </div>
                <label className="flex items-center gap-2 mb-3">
                  <input type="checkbox" checked={exp.current} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].current = e.target.checked; if (e.target.checked) n[idx].endDate = "Hiện tại"; setContent({ ...content, experience: n }); }} className="w-4 h-4 text-[#F2A9B9]" />
                  <span className="text-sm">Đang làm việc</span>
                </label>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium">Mô tả công việc</label>
                  <button onClick={() => handleAIImprove("experience_description", exp.description || "", idx)} disabled={!exp.description || isAiLoading} className="text-purple-600 text-sm disabled:opacity-50"><Sparkles className="w-3 h-3 inline" /> AI</button>
                </div>
                <textarea value={exp.description} onChange={(e) => { const n = [...(content.experience || [])]; n[idx].description = e.target.value; setContent({ ...content, experience: n }); }} className="w-full px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9] min-h-[80px]" placeholder="Mô tả công việc..." />
                {aiField === "experience_description" && aiIndex === idx && aiSuggestion && (
                  <div className="mt-2 p-2 bg-purple-50 rounded border">
                    <p className="text-sm mb-2 whitespace-pre-wrap">{aiSuggestion}</p>
                    <button onClick={handleAcceptAI} className="bg-[#F2A9B9] text-white px-3 py-1 rounded text-sm mr-2">Chấp nhận</button>
                    <button onClick={() => setAiField(null)} className="bg-gray-200 px-3 py-1 rounded text-sm">Từ chối</button>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Skills - Kỹ năng */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Code className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Kỹ năng</h2>
              </div>
              <button onClick={addSkill} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm">
                <Plus className="w-4 h-4" />Thêm
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {content.skills?.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 border-2 rounded-lg">
                  <input type="text" value={skill.name} onChange={(e) => { const n = [...(content.skills || [])]; n[idx].name = e.target.value; setContent({ ...content, skills: n }); }} className="flex-1 px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Kỹ năng" />
                  <select value={skill.level} onChange={(e) => { const n = [...(content.skills || [])]; n[idx].level = e.target.value; setContent({ ...content, skills: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]">
                    <option value="Beginner">Cơ bản</option>
                    <option value="Intermediate">Trung bình</option>
                    <option value="Advanced">Nâng cao</option>
                    <option value="Expert">Chuyên gia</option>
                  </select>
                  {(content.skills?.length || 0) > 1 && <button onClick={() => removeSkill(idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>}
                </div>
              ))}
            </div>
          </section>

          {/* Projects - Dự án */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Code className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Dự án</h2>
              </div>
              <button onClick={addProject} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm">
                <Plus className="w-4 h-4" />Thêm
              </button>
            </div>
            {(content.projects?.length || 0) === 0 ? (
              <p className="text-gray-500 text-center py-4">Chưa có dự án. Nhấn "Thêm" để bắt đầu.</p>
            ) : (
              content.projects?.map((proj, idx) => (
                <div key={idx} className="mb-4 p-4 border-2 border-gray-200 rounded-lg relative">
                  <button onClick={() => removeProject(idx)} className="absolute top-2 right-2 text-red-500"><Trash2 className="w-4 h-4" /></button>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <input type="text" value={proj.name} onChange={(e) => { const n = [...(content.projects || [])]; n[idx].name = e.target.value; setContent({ ...content, projects: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Tên dự án" />
                    <input type="text" value={proj.role} onChange={(e) => { const n = [...(content.projects || [])]; n[idx].role = e.target.value; setContent({ ...content, projects: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Vai trò" />
                    <input type="text" value={proj.duration} onChange={(e) => { const n = [...(content.projects || [])]; n[idx].duration = e.target.value; setContent({ ...content, projects: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Thời gian" />
                    <input type="text" value={proj.technologies} onChange={(e) => { const n = [...(content.projects || [])]; n[idx].technologies = e.target.value; setContent({ ...content, projects: n }); }} className="px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Công nghệ" />
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium">Mô tả</label>
                    <button onClick={() => handleAIImprove("projects_description", proj.description || "", idx)} disabled={!proj.description || isAiLoading} className="text-purple-600 text-sm disabled:opacity-50"><Sparkles className="w-3 h-3 inline" /> AI</button>
                  </div>
                  <textarea value={proj.description} onChange={(e) => { const n = [...(content.projects || [])]; n[idx].description = e.target.value; setContent({ ...content, projects: n }); }} className="w-full px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9] min-h-[60px]" placeholder="Mô tả dự án..." />
                  {aiField === "projects_description" && aiIndex === idx && aiSuggestion && (
                    <div className="mt-2 p-2 bg-purple-50 rounded border">
                      <p className="text-sm mb-2">{aiSuggestion}</p>
                      <button onClick={handleAcceptAI} className="bg-[#F2A9B9] text-white px-3 py-1 rounded text-sm mr-2">Chấp nhận</button>
                      <button onClick={() => setAiField(null)} className="bg-gray-200 px-3 py-1 rounded text-sm">Từ chối</button>
                    </div>
                  )}
                </div>
              ))
            )}
          </section>

          {/* Activities, Certificates, Awards, Languages, Interests - Compact versions */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Hoạt động</h2>
              </div>
              <button onClick={addActivity} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />Thêm</button>
            </div>
            {(content.activities?.length || 0) === 0 ? <p className="text-gray-500 text-center py-4">Chưa có hoạt động</p> : content.activities?.map((act, idx) => (
              <div key={idx} className="mb-3 p-3 border-2 rounded-lg relative">
                <button onClick={() => removeActivity(idx)} className="absolute top-2 right-2 text-red-500"><Trash2 className="w-4 h-4" /></button>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <input type="text" value={act.organization} onChange={(e) => { const n = [...(content.activities || [])]; n[idx].organization = e.target.value; setContent({ ...content, activities: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Tổ chức" />
                  <input type="text" value={act.role} onChange={(e) => { const n = [...(content.activities || [])]; n[idx].role = e.target.value; setContent({ ...content, activities: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Vai trò" />
                  <input type="text" value={act.duration} onChange={(e) => { const n = [...(content.activities || [])]; n[idx].duration = e.target.value; setContent({ ...content, activities: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Thời gian" />
                </div>
                <textarea value={act.description} onChange={(e) => { const n = [...(content.activities || [])]; n[idx].description = e.target.value; setContent({ ...content, activities: n }); }} className="w-full px-2 py-1 rounded border text-sm min-h-[50px]" placeholder="Mô tả" />
              </div>
            ))}
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <FileCheck className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Chứng chỉ</h2>
              </div>
              <button onClick={addCertificate} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />Thêm</button>
            </div>
            {(content.certificates?.length || 0) === 0 ? <p className="text-gray-500 text-center py-4">Chưa có chứng chỉ</p> : content.certificates?.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-2 mb-2 p-2 border-2 rounded-lg">
                <input type="text" value={cert.name} onChange={(e) => { const n = [...(content.certificates || [])]; n[idx].name = e.target.value; setContent({ ...content, certificates: n }); }} className="flex-1 px-2 py-1 rounded border text-sm" placeholder="Tên chứng chỉ" />
                <input type="text" value={cert.issuer} onChange={(e) => { const n = [...(content.certificates || [])]; n[idx].issuer = e.target.value; setContent({ ...content, certificates: n }); }} className="flex-1 px-2 py-1 rounded border text-sm" placeholder="Tổ chức cấp" />
                <input type="text" value={cert.date} onChange={(e) => { const n = [...(content.certificates || [])]; n[idx].date = e.target.value; setContent({ ...content, certificates: n }); }} className="w-24 px-2 py-1 rounded border text-sm" placeholder="Ngày" />
                <button onClick={() => removeCertificate(idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Giải thưởng</h2>
              </div>
              <button onClick={addAward} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />Thêm</button>
            </div>
            {(content.awards?.length || 0) === 0 ? <p className="text-gray-500 text-center py-4">Chưa có giải thưởng</p> : content.awards?.map((award, idx) => (
              <div key={idx} className="mb-2 p-2 border-2 rounded-lg relative">
                <button onClick={() => removeAward(idx)} className="absolute top-2 right-2 text-red-500"><Trash2 className="w-4 h-4" /></button>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <input type="text" value={award.name} onChange={(e) => { const n = [...(content.awards || [])]; n[idx].name = e.target.value; setContent({ ...content, awards: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Tên giải" />
                  <input type="text" value={award.issuer} onChange={(e) => { const n = [...(content.awards || [])]; n[idx].issuer = e.target.value; setContent({ ...content, awards: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Tổ chức" />
                  <input type="text" value={award.date} onChange={(e) => { const n = [...(content.awards || [])]; n[idx].date = e.target.value; setContent({ ...content, awards: n }); }} className="px-2 py-1 rounded border text-sm" placeholder="Ngày" />
                </div>
                <input type="text" value={award.description} onChange={(e) => { const n = [...(content.awards || [])]; n[idx].description = e.target.value; setContent({ ...content, awards: n }); }} className="w-full px-2 py-1 rounded border text-sm" placeholder="Mô tả (tùy chọn)" />
              </div>
            ))}
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Ngôn ngữ</h2>
              </div>
              <button onClick={addLanguage} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />Thêm</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(content.languages?.length || 0) === 0 ? <p className="text-gray-500 text-center py-4 col-span-2">Chưa có ngôn ngữ</p> : content.languages?.map((lang, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 border-2 rounded-lg">
                  <input type="text" value={lang.name} onChange={(e) => { const n = [...(content.languages || [])]; n[idx].name = e.target.value; setContent({ ...content, languages: n }); }} className="flex-1 px-2 py-1 rounded border text-sm" placeholder="Ngôn ngữ" />
                  <select value={lang.level} onChange={(e) => { const n = [...(content.languages || [])]; n[idx].level = e.target.value; setContent({ ...content, languages: n }); }} className="px-2 py-1 rounded border text-sm">
                    <option value="Basic">Cơ bản</option>
                    <option value="Intermediate">Trung bình</option>
                    <option value="Fluent">Thành thạo</option>
                    <option value="Native">Bản ngữ</option>
                  </select>
                  <button onClick={() => removeLanguage(idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-[#F2A9B9]" />
                <h2 className="text-2xl font-bold text-gray-900">Sở thích</h2>
              </div>
              <button onClick={addInterest} className="inline-flex items-center gap-2 bg-[#F2A9B9] hover:bg-[#e8879a] text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />Thêm</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(content.interests?.length || 0) === 0 ? <p className="text-gray-500 text-center py-4 col-span-2">Chưa có sở thích</p> : content.interests?.map((interest, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input type="text" value={interest} onChange={(e) => { const n = [...(content.interests || [])]; n[idx] = e.target.value; setContent({ ...content, interests: n }); }} className="flex-1 px-3 py-2 rounded border focus:ring-2 focus:ring-[#F2A9B9]" placeholder="Sở thích" />
                  <button onClick={() => removeInterest(idx)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Bulk AI Modal */}
      {showBulkAIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[#F2A9B9]" />
                  <h2 className="text-2xl font-bold text-gray-900">Gợi ý cải thiện CV từ AI</h2>
                </div>
                <button onClick={() => setShowBulkAIModal(false)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">Chọn các gợi ý bạn muốn áp dụng vào CV</p>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {isBulkAILoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#F2A9B9] border-t-transparent mb-4"></div>
                  <p className="text-gray-600">Đang phân tích và cải thiện CV của bạn...</p>
                  <p className="text-sm text-gray-500 mt-2">Vui lòng đợi trong giây lát</p>
                </div>
              ) : bulkAISuggestions.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Không có gợi ý nào. Hãy điền thêm thông tin vào CV.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bulkAISuggestions.map((suggestion) => (
                    <div key={suggestion.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-[#F2A9B9] transition-all">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedSuggestions.has(suggestion.id)}
                          onChange={() => toggleSuggestion(suggestion.id)}
                          className="mt-1 w-5 h-5 text-[#F2A9B9] focus:ring-[#F2A9B9] rounded"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 mb-2">{suggestion.label}</div>
                          <div className="bg-gray-50 p-3 rounded-lg mb-2">
                            <div className="text-xs text-gray-500 mb-1">Nội dung gốc:</div>
                            <div className="text-sm text-gray-700">{suggestion.original}</div>
                          </div>
                          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg border border-[#F2A9B9]">
                            <div className="text-xs text-[#F2A9B9] font-semibold mb-1">✨ Gợi ý cải thiện:</div>
                            <div className="text-sm text-gray-900 whitespace-pre-wrap">{suggestion.improved}</div>
                          </div>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Đã chọn: <span className="font-semibold text-[#F2A9B9]">{selectedSuggestions.size}</span> / {bulkAISuggestions.length}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowBulkAIModal(false)}
                    className="px-6 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-100 transition-all"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleApplyBulkAI}
                    disabled={selectedSuggestions.size === 0}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Áp dụng đã chọn ({selectedSuggestions.size})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CVEditor;
