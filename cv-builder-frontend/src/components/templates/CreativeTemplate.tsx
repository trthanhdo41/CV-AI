import { Mail, Phone, MapPin } from "lucide-react";

interface TemplateProps {
  content: any;
}

const CreativeTemplate = ({ content }: TemplateProps) => {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-12">
      {/* Creative Header - Colorful and Bold */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-8 rounded-2xl mb-8 shadow-xl">
        {content.profileImage && (
          <div className="flex justify-center mb-4">
            <img 
              src={content.profileImage} 
              alt="Profile" 
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>
        )}
        
        <h1 className="text-4xl font-bold text-center mb-2">
          {content.fullName || "Tên của bạn"}
        </h1>
        {content.jobPosition && (
          <p className="text-xl text-center font-light mb-4 text-purple-100">
            {content.jobPosition}
          </p>
        )}
        <div className="flex justify-center gap-4 text-sm flex-wrap">
          {content.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{content.email}</span>}
          {content.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{content.phone}</span>}
          {content.address && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{content.address}</span>}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="col-span-1 space-y-6">
          {/* Skills */}
          {content.skills && content.skills.length > 0 && content.skills[0] && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-purple-600 mb-3 border-b-2 border-purple-200 pb-2">
                KỸ NĂNG
              </h2>
              <ul className="space-y-2">
                {content.skills.map((skill: any, index: number) => {
                  const skillName = typeof skill === 'string' ? skill : skill.name;
                  return skillName ? (
                    <li key={index} className="text-sm text-gray-700">
                      • {skillName}
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          )}

          {/* Languages */}
          {content.languages && content.languages.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-purple-600 mb-3 border-b-2 border-purple-200 pb-2">
                NGÔN NGỮ
              </h2>
              <ul className="space-y-2">
                {content.languages.map((lang: any, index: number) => (
                  <li key={index} className="text-sm text-gray-700">
                    • {lang.name} - {lang.level === 'Basic' ? 'Cơ bản' : lang.level === 'Intermediate' ? 'Trung bình' : lang.level === 'Fluent' ? 'Thành thạo' : 'Bản ngữ'}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Interests */}
          {content.interests && content.interests.length > 0 && content.interests[0] && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-purple-600 mb-3 border-b-2 border-purple-200 pb-2">
                SỞ THÍCH
              </h2>
              <div className="flex flex-wrap gap-2">
                {content.interests.map((interest: string, index: number) => (
                  interest && (
                    <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                      {interest}
                    </span>
                  )
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="col-span-2 space-y-6">
          {/* Objective */}
          {content.objective && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-pink-600 mb-3">MỤC TIÊU</h2>
              <p className="text-gray-700 text-sm leading-relaxed">{content.objective}</p>
            </div>
          )}

          {/* Experience */}
          {content.experience && content.experience.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-pink-600 mb-3">KINH NGHIỆM</h2>
              {content.experience.map((exp: any, index: number) => (
                <div key={index} className="mb-4 last:mb-0">
                  <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                  <p className="text-sm text-purple-600">{exp.company}</p>
                  <p className="text-xs text-gray-500 mb-1">
                    {exp.startDate} - {exp.current ? "Hiện tại" : exp.endDate}
                  </p>
                  <p className="text-sm text-gray-700">{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {content.education && content.education.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-pink-600 mb-3">HỌC VẤN</h2>
              {content.education.map((edu: any, index: number) => (
                <div key={index} className="mb-3 last:mb-0">
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-sm text-purple-600">{edu.school}</p>
                  <p className="text-xs text-gray-500">{edu.year}</p>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-md">
              <h2 className="text-lg font-bold text-pink-600 mb-3">DỰ ÁN</h2>
              {content.projects.map((proj: any, index: number) => (
                <div key={index} className="mb-3 last:mb-0">
                  <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                  <p className="text-sm text-purple-600">{proj.role} • {proj.duration}</p>
                  <p className="text-sm text-gray-700">{proj.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
