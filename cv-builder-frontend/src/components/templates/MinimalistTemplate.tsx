import { Mail, Phone, MapPin } from "lucide-react";

interface TemplateProps {
  content: any;
}

const MinimalistTemplate = ({ content }: TemplateProps) => {
  return (
    <div className="bg-white p-12">
      {/* Minimalist Header - Simple and Clean */}
      <div className="mb-10">
        <h1 className="text-5xl font-light text-gray-900 mb-2">
          {content.fullName || "Tên của bạn"}
        </h1>
        {content.jobPosition && (
          <p className="text-lg text-gray-600 font-light mb-4">
            {content.jobPosition}
          </p>
        )}
        <div className="flex gap-4 text-sm text-gray-500">
          {content.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{content.email}</span>}
          {content.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{content.phone}</span>}
          {content.address && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{content.address}</span>}
        </div>
      </div>

      {/* Objective */}
      {content.objective && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Mục tiêu
          </h2>
          <p className="text-gray-700 leading-relaxed font-light">{content.objective}</p>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Kinh nghiệm
          </h2>
          {content.experience.map((exp: any, index: number) => (
            <div key={index} className="mb-4">
              <h3 className="font-medium text-gray-900">{exp.position}</h3>
              <p className="text-sm text-gray-600">{exp.company} • {exp.startDate} - {exp.current ? "Hiện tại" : exp.endDate}</p>
              <p className="text-gray-700 text-sm mt-1 font-light">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {content.education && content.education.length > 0 && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Học vấn
          </h2>
          {content.education.map((edu: any, index: number) => (
            <div key={index} className="mb-3">
              <h3 className="font-medium text-gray-900">{edu.degree}</h3>
              <p className="text-sm text-gray-600">{edu.school} • {edu.year}</p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {content.skills && content.skills.length > 0 && content.skills[0] && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Kỹ năng
          </h2>
          <div className="flex flex-wrap gap-2">
            {content.skills.map((skill: any, index: number) => {
              const skillName = typeof skill === 'string' ? skill : skill.name;
              return skillName ? (
                <span key={index} className="text-sm text-gray-700 font-light">
                  {skillName}{index < content.skills.length - 1 ? ' •' : ''}
                </span>
              ) : null;
            })}
          </div>
        </section>
      )}

      {/* Projects */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Dự án
          </h2>
          {content.projects.map((proj: any, index: number) => (
            <div key={index} className="mb-3">
              <h3 className="font-medium text-gray-900">{proj.name}</h3>
              <p className="text-sm text-gray-600">{proj.role} • {proj.duration}</p>
              <p className="text-gray-700 text-sm mt-1 font-light">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {content.languages && content.languages.length > 0 && (
        <section className="mb-8 border-l-2 border-gray-300 pl-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Ngôn ngữ
          </h2>
          <div className="flex flex-wrap gap-3">
            {content.languages.map((lang: any, index: number) => (
              <span key={index} className="text-sm text-gray-700 font-light">
                {lang.name} ({lang.level === 'Basic' ? 'Cơ bản' : lang.level === 'Intermediate' ? 'Trung bình' : lang.level === 'Fluent' ? 'Thành thạo' : 'Bản ngữ'})
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MinimalistTemplate;
