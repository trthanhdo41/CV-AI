import { Mail, Phone, MapPin, Calendar } from "lucide-react";

interface TemplateProps {
  content: any;
}

const ExecutiveTemplate = ({ content }: TemplateProps) => {
  return (
    <div className="bg-white p-12">
      {/* Executive Header - Professional Dark Theme */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-10 -mx-12 -mt-12 mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-8">
            {content.profileImage && (
              <img 
                src={content.profileImage} 
                alt="Profile" 
                className="w-32 h-32 rounded-lg object-cover border-4 border-blue-400 shadow-2xl"
              />
            )}
            
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-2">
                {content.fullName || "Tên của bạn"}
              </h1>
              {content.jobPosition && (
                <p className="text-2xl text-blue-300 font-light mb-4">
                  {content.jobPosition}
                </p>
              )}
              <div className="flex gap-6 text-sm text-gray-300">
                {content.email && <span className="flex items-center gap-2"><Mail className="w-4 h-4" />{content.email}</span>}
                {content.phone && <span className="flex items-center gap-2"><Phone className="w-4 h-4" />{content.phone}</span>}
                {content.address && <span className="flex items-center gap-2"><MapPin className="w-4 h-4" />{content.address}</span>}
                {content.dateOfBirth && <span className="flex items-center gap-2"><Calendar className="w-4 h-4" />{content.dateOfBirth}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Objective - Executive Summary */}
      {content.objective && (
        <section className="mb-8 bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
          <h2 className="text-2xl font-bold text-slate-800 mb-3 uppercase tracking-wide">
            Executive Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">{content.objective}</p>
        </section>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-8">
        {/* Main Content - 2 columns */}
        <div className="col-span-2 space-y-8">
          {/* Experience */}
          {content.experience && content.experience.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                Professional Experience
              </h2>
              {content.experience.map((exp: any, index: number) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{exp.position}</h3>
                      <p className="text-lg text-blue-600 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {content.education && content.education.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                Education
              </h2>
              {content.education.map((edu: any, index: number) => (
                <div key={index} className="mb-4 last:mb-0">
                  <h3 className="text-lg font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-blue-600 font-semibold">{edu.school}</p>
                  <p className="text-sm text-gray-600">{edu.year}</p>
                  {edu.description && <p className="text-gray-700 mt-1">{edu.description}</p>}
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {content.projects && content.projects.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                Key Projects
              </h2>
              {content.projects.map((proj: any, index: number) => (
                <div key={index} className="mb-4 last:mb-0">
                  <h3 className="text-lg font-bold text-slate-900">{proj.name}</h3>
                  <p className="text-sm text-blue-600">{proj.role} • {proj.duration}</p>
                  {proj.technologies && <p className="text-xs text-gray-500 mb-1">Technologies: {proj.technologies}</p>}
                  <p className="text-gray-700">{proj.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="col-span-1 space-y-6">
          {/* Skills */}
          {content.skills && content.skills.length > 0 && content.skills[0] && (
            <section className="bg-slate-50 p-5 rounded-lg">
              <h2 className="text-lg font-bold text-slate-800 mb-3 uppercase tracking-wide">
                Core Skills
              </h2>
              <ul className="space-y-2">
                {content.skills.map((skill: any, index: number) => {
                  const skillName = typeof skill === 'string' ? skill : skill.name;
                  const skillLevel = typeof skill === 'object' ? skill.level : null;
                  return skillName ? (
                    <li key={index} className="text-sm text-gray-700">
                      <div className="font-semibold">{skillName}</div>
                      {skillLevel && (
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full" 
                            style={{width: skillLevel === 'Expert' ? '100%' : skillLevel === 'Advanced' ? '75%' : skillLevel === 'Intermediate' ? '50%' : '25%'}}
                          ></div>
                        </div>
                      )}
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          )}

          {/* Languages */}
          {content.languages && content.languages.length > 0 && (
            <section className="bg-slate-50 p-5 rounded-lg">
              <h2 className="text-lg font-bold text-slate-800 mb-3 uppercase tracking-wide">
                Languages
              </h2>
              <ul className="space-y-2">
                {content.languages.map((lang: any, index: number) => (
                  <li key={index} className="text-sm text-gray-700">
                    <span className="font-semibold">{lang.name}</span>
                    <span className="text-xs text-gray-500 ml-2">
                      ({lang.level === 'Basic' ? 'Cơ bản' : lang.level === 'Intermediate' ? 'Trung bình' : lang.level === 'Fluent' ? 'Thành thạo' : 'Bản ngữ'})
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Certificates */}
          {content.certificates && content.certificates.length > 0 && (
            <section className="bg-slate-50 p-5 rounded-lg">
              <h2 className="text-lg font-bold text-slate-800 mb-3 uppercase tracking-wide">
                Certifications
              </h2>
              <ul className="space-y-2">
                {content.certificates.map((cert: any, index: number) => (
                  <li key={index} className="text-xs text-gray-700">
                    <div className="font-semibold">{cert.name}</div>
                    <div className="text-gray-500">{cert.issuer} • {cert.date}</div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Awards */}
          {content.awards && content.awards.length > 0 && (
            <section className="bg-slate-50 p-5 rounded-lg">
              <h2 className="text-lg font-bold text-slate-800 mb-3 uppercase tracking-wide">
                Awards
              </h2>
              <ul className="space-y-2">
                {content.awards.map((award: any, index: number) => (
                  <li key={index} className="text-xs text-gray-700">
                    <div className="font-semibold">{award.name}</div>
                    <div className="text-gray-500">{award.issuer} • {award.date}</div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveTemplate;
