import { Mail, Phone, MapPin, Calendar } from "lucide-react";

interface TemplateProps {
  content: any;
}

const ModernTemplate = ({ content }: TemplateProps) => {
  return (
    <div className="bg-white p-12">
      {/* Header */}
      <div className="text-center mb-8 pb-8 border-b-2 border-[#F2A9B9]">
        {content.profileImage && (
          <div className="flex justify-center mb-6">
            <img 
              src={content.profileImage} 
              alt="Profile" 
              className="w-32 h-32 rounded-full object-cover border-4 border-[#F2A9B9] shadow-lg"
            />
          </div>
        )}
        
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {content.fullName || "Tên của bạn"}
        </h1>
        {content.jobPosition && (
          <p className="text-xl text-[#F2A9B9] font-semibold mb-4">
            {content.jobPosition}
          </p>
        )}
        <div className="flex justify-center gap-4 text-sm text-gray-600 flex-wrap">
          {content.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4 text-[#F2A9B9]" />
              {content.email}
            </span>
          )}
          {content.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4 text-[#F2A9B9]" />
              {content.phone}
            </span>
          )}
          {content.address && (
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-[#F2A9B9]" />
              {content.address}
            </span>
          )}
          {content.dateOfBirth && (
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-[#F2A9B9]" />
              {content.dateOfBirth}
            </span>
          )}
        </div>
      </div>

      {/* Objective */}
      {content.objective && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">
            MỤC TIÊU NGHỀ NGHIỆP
          </h2>
          <p className="text-gray-700 leading-relaxed">{content.objective}</p>
        </section>
      )}

      {/* Skills */}
      {content.skills && content.skills.length > 0 && content.skills[0] && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">KỸ NĂNG</h2>
          <ul className="grid grid-cols-2 gap-2">
            {content.skills.map((skill: any, index: number) => {
              const skillName = typeof skill === 'string' ? skill : skill.name;
              const skillLevel = typeof skill === 'object' ? skill.level : null;
              return skillName ? (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#F2A9B9] rounded-full"></span>
                  <span className="text-gray-700">
                    {skillName}
                    {skillLevel && <span className="text-xs text-gray-500 ml-1">({skillLevel === 'Beginner' ? 'Cơ bản' : skillLevel === 'Intermediate' ? 'Trung bình' : skillLevel === 'Advanced' ? 'Nâng cao' : 'Chuyên gia'})</span>}
                  </span>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">HỌC VẤN</h2>
          {content.education.map((edu: any, index: number) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
              <p className="text-gray-600">{edu.school}</p>
              <p className="text-gray-500 text-sm">{edu.year}</p>
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">KINH NGHIỆM LÀM VIỆC</h2>
          {content.experience.map((exp: any, index: number) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-gray-900">{exp.position}</h3>
              <p className="text-gray-600">{exp.company}</p>
              <p className="text-gray-500 text-sm mb-2">
                {exp.startDate} - {exp.current ? "Hiện tại" : exp.endDate}
              </p>
              <p className="text-gray-700 whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">DỰ ÁN</h2>
          {content.projects.map((proj: any, index: number) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-gray-900">{proj.name}</h3>
              <p className="text-gray-600">{proj.role} • {proj.duration}</p>
              {proj.technologies && <p className="text-sm text-[#F2A9B9] mb-1">Công nghệ: {proj.technologies}</p>}
              <p className="text-gray-700 whitespace-pre-wrap">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Activities */}
      {content.activities && content.activities.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">HOẠT ĐỘNG</h2>
          {content.activities.map((act: any, index: number) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-gray-900">{act.organization}</h3>
              <p className="text-gray-600">{act.role} • {act.duration}</p>
              <p className="text-gray-700 whitespace-pre-wrap">{act.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Certificates */}
      {content.certificates && content.certificates.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">CHỨNG CHỈ</h2>
          <ul className="space-y-2">
            {content.certificates.map((cert: any, index: number) => (
              <li key={index} className="flex items-start gap-2">
                <span className="w-2 h-2 bg-[#F2A9B9] rounded-full mt-2"></span>
                <div>
                  <span className="font-semibold text-gray-900">{cert.name}</span>
                  <span className="text-gray-600"> - {cert.issuer}</span>
                  <span className="text-gray-500 text-sm"> ({cert.date})</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Awards */}
      {content.awards && content.awards.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">GIẢI THƯỞNG</h2>
          {content.awards.map((award: any, index: number) => (
            <div key={index} className="mb-3">
              <h3 className="font-semibold text-gray-900">{award.name}</h3>
              <p className="text-gray-600">{award.issuer} • {award.date}</p>
              {award.description && <p className="text-gray-700 text-sm">{award.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {content.languages && content.languages.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">NGÔN NGỮ</h2>
          <ul className="grid grid-cols-2 gap-2">
            {content.languages.map((lang: any, index: number) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#F2A9B9] rounded-full"></span>
                <span className="text-gray-700">
                  {lang.name} - <span className="text-sm text-gray-600">
                    {lang.level === 'Basic' ? 'Cơ bản' : lang.level === 'Intermediate' ? 'Trung bình' : lang.level === 'Fluent' ? 'Thành thạo' : 'Bản ngữ'}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Interests */}
      {content.interests && content.interests.length > 0 && content.interests[0] && (
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-[#F2A9B9] mb-3">SỞ THÍCH</h2>
          <div className="flex flex-wrap gap-2">
            {content.interests.map((interest: string, index: number) => (
              interest && (
                <span key={index} className="px-3 py-1 bg-pink-50 text-gray-700 rounded-full text-sm border border-[#F2A9B9]">
                  {interest}
                </span>
              )
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ModernTemplate;
