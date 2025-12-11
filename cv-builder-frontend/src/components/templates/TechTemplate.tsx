import { Mail, Phone, MapPin, Github, Linkedin, Globe } from "lucide-react";

interface TemplateProps {
  content: any;
}

const TechTemplate = ({ content }: TemplateProps) => {
  return (
    <div className="bg-slate-900 text-gray-100 p-12">
      {/* Tech Header - Dark Code Theme */}
      <div className="border-l-4 border-orange-500 pl-6 mb-8">
        {content.profileImage && (
          <img 
            src={content.profileImage} 
            alt="Profile" 
            className="w-24 h-24 rounded-lg object-cover border-2 border-orange-500 mb-4"
          />
        )}
        
        <h1 className="text-4xl font-bold text-white mb-1 font-mono">
          {content.fullName || "Your Name"}
        </h1>
        {content.jobPosition && (
          <p className="text-xl text-orange-400 font-mono mb-3">
            &lt;{content.jobPosition} /&gt;
          </p>
        )}
        <div className="flex gap-4 text-sm text-gray-400 font-mono">
          {content.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{content.email}</span>}
          {content.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{content.phone}</span>}
          {content.address && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{content.address}</span>}
        </div>
      </div>

      {/* Objective */}
      {content.objective && (
        <section className="mb-6 bg-slate-800 border border-slate-700 rounded p-4">
          <h2 className="text-lg font-bold text-orange-400 mb-2 font-mono">
            // About
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed font-mono">{content.objective}</p>
        </section>
      )}

      {/* Skills - Tech Style */}
      {content.skills && content.skills.length > 0 && content.skills[0] && (
        <section className="mb-6 bg-slate-800 border border-slate-700 rounded p-4">
          <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
            // Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {content.skills.map((skill: any, index: number) => {
              const skillName = typeof skill === 'string' ? skill : skill.name;
              const skillLevel = typeof skill === 'object' ? skill.level : null;
              return skillName ? (
                <span 
                  key={index} 
                  className={`px-3 py-1 rounded text-xs font-mono ${
                    skillLevel === 'Expert' ? 'bg-orange-500 text-white' :
                    skillLevel === 'Advanced' ? 'bg-orange-600 text-white' :
                    skillLevel === 'Intermediate' ? 'bg-slate-600 text-orange-300' :
                    'bg-slate-700 text-gray-300'
                  }`}
                >
                  {skillName}
                </span>
              ) : null;
            })}
          </div>
        </section>
      )}

      {/* Experience */}
      {content.experience && content.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
            // Work Experience
          </h2>
          {content.experience.map((exp: any, index: number) => (
            <div key={index} className="mb-4 bg-slate-800 border border-slate-700 rounded p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-base font-bold text-white font-mono">{exp.position}</h3>
                  <p className="text-sm text-orange-400 font-mono">{exp.company}</p>
                </div>
                <span className="text-xs text-gray-500 font-mono">
                  {exp.startDate} → {exp.current ? "now" : exp.endDate}
                </span>
              </div>
              <p className="text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Projects - Highlighted */}
      {content.projects && content.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
            // Projects
          </h2>
          {content.projects.map((proj: any, index: number) => (
            <div key={index} className="mb-4 bg-slate-800 border-l-4 border-orange-500 rounded p-4">
              <h3 className="text-base font-bold text-white font-mono mb-1">{proj.name}</h3>
              <p className="text-xs text-gray-400 font-mono mb-2">
                {proj.role} | {proj.duration}
                {proj.technologies && <span className="text-orange-400"> | Stack: {proj.technologies}</span>}
              </p>
              <p className="text-sm text-gray-300 font-mono leading-relaxed">{proj.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Two Column Layout for remaining sections */}
      <div className="grid grid-cols-2 gap-6">
        {/* Education */}
        {content.education && content.education.length > 0 && (
          <section className="bg-slate-800 border border-slate-700 rounded p-4">
            <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
              // Education
            </h2>
            {content.education.map((edu: any, index: number) => (
              <div key={index} className="mb-3 last:mb-0">
                <h3 className="text-sm font-bold text-white font-mono">{edu.degree}</h3>
                <p className="text-xs text-gray-400 font-mono">{edu.school}</p>
                <p className="text-xs text-gray-500 font-mono">{edu.year}</p>
              </div>
            ))}
          </section>
        )}

        {/* Certificates */}
        {content.certificates && content.certificates.length > 0 && (
          <section className="bg-slate-800 border border-slate-700 rounded p-4">
            <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
              // Certifications
            </h2>
            <ul className="space-y-2">
              {content.certificates.map((cert: any, index: number) => (
                <li key={index} className="text-xs text-gray-300 font-mono">
                  <span className="text-orange-400">✓</span> {cert.name}
                  <div className="text-gray-500 ml-3">{cert.issuer} • {cert.date}</div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Languages */}
        {content.languages && content.languages.length > 0 && (
          <section className="bg-slate-800 border border-slate-700 rounded p-4">
            <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
              // Languages
            </h2>
            <ul className="space-y-1">
              {content.languages.map((lang: any, index: number) => (
                <li key={index} className="text-xs text-gray-300 font-mono">
                  {lang.name}: <span className="text-orange-400">{lang.level}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Interests */}
        {content.interests && content.interests.length > 0 && content.interests[0] && (
          <section className="bg-slate-800 border border-slate-700 rounded p-4">
            <h2 className="text-lg font-bold text-orange-400 mb-3 font-mono">
              // Interests
            </h2>
            <div className="flex flex-wrap gap-2">
              {content.interests.map((interest: string, index: number) => (
                interest && (
                  <span key={index} className="text-xs text-gray-400 font-mono">
                    #{interest}
                  </span>
                )
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default TechTemplate;
