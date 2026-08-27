import React, { useState } from 'react';
import { PROJECTS_GALLERY } from '../data/companyData';
import { ProjectItem } from '../types';
import { Image as ImageIcon, MapPin, Calendar, Building, ChevronLeft, X } from 'lucide-react';

export const ProjectsGallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('جميع الأعمال');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const filters = ['جميع الأعمال', 'نقل البركسات', 'الصبيات الخرسانية', 'الحاويات', 'المعدات الثقيلة والمولدات', 'نقل الحديد'];

  const filteredProjects = selectedFilter === 'جميع الأعمال'
    ? PROJECTS_GALLERY
    : PROJECTS_GALLERY.filter(p => p.category === selectedFilter || p.category.includes(selectedFilter));

  return (
    <section id="gallery" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
            <ImageIcon className="w-4 h-4" />
            <span>سجل الإنجازات الميدانية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            معرض أعمالنا بالنقل
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            نماذج حية من عمليات نقل البركسات، الحاويات، الصبيات الخرسانية، والمعدات الضخمة المنفذة في مختلف مناطق المملكة ودول الخليج
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-500/40 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                <span className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-slate-800">
                  {project.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{project.location}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{project.completionDate}</span>
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 left-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
              <img
                src={activeModalProject.imageUrl}
                alt={activeModalProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 bg-amber-500 text-slate-950 px-3 py-1 rounded-full text-xs font-black">
                {activeModalProject.category}
              </div>
            </div>

            <h3 className="text-xl font-black text-white mb-3">{activeModalProject.title}</h3>
            
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-300 mb-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>الموقع: {activeModalProject.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-amber-400" />
                <span>العميل: {activeModalProject.clientType}</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {activeModalProject.description}
            </p>

            <button
              onClick={() => setActiveModalProject(null)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 rounded-xl transition-colors text-xs"
            >
              إغلاق النافذة
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
