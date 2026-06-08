import React, { useState } from 'react';
import { Department } from '../types';
import * as Icons from 'lucide-react';

interface DepartmentSectionProps {
  departments: Department[];
  onSelectDepartmentForBooking: (deptId: string) => void;
}

export default function DepartmentSection({
  departments,
  onSelectDepartmentForBooking,
}: DepartmentSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Clinical' | 'Diagnostics & Rehab'>('All');
  const [expandedDeptId, setExpandedDeptId] = useState<string | null>(null);

  // Divide departments into metadata sectors for robust filtering
  const getDeptCategory = (id: string): 'Clinical' | 'Diagnostics & Rehab' => {
    const diagnosticsRehab = ['radiology', 'pathology', 'physiotherapy', 'emergency'];
    return diagnosticsRehab.includes(id) ? 'Diagnostics & Rehab' : 'Clinical';
  };

  const filteredDepts = departments.filter((dept) => {
    const category = getDeptCategory(dept.id);
    const matchesCategory = activeCategory === 'All' ? true : category === activeCategory;

    const matchesSearch =
      dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.subSpecialties.some((spec) => spec.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedDeptId(expandedDeptId === id ? null : id);
  };

  return (
    <div className="space-y-8">
      {/* Category Toggles and Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category filters */}
        <div className="flex bg-slate-100 p-1.5 rounded-xl self-start">
          {(['All', 'Clinical', 'Diagnostics & Rehab'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              } cursor-pointer`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Live Search */}
        <div className="relative max-w-sm w-full">
          <Icons.Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search departments, procedures, sub-specialties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/10 transition"
          />
        </div>
      </div>

      {/* Grid of All 20 Departments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDepts.map((dept) => {
          const IconComponent = (Icons as any)[dept.iconName] || Icons.Stethoscope;
          const isExpanded = expandedDeptId === dept.id;

          return (
            <div
              key={dept.id}
              className={`bg-white rounded-2xl border transition duration-300 flex flex-col justify-between ${
                isExpanded 
                  ? 'border-accent shadow-lg shadow-accent/5 scale-[1.02] ring-1 ring-accent' 
                  : 'border-slate-100 hover:border-slate-200 hover:shadow-xl shadow-md'
              }`}
            >
              <div className="p-5 flex-1">
                {/* Header info */}
                <div className="flex items-start gap-4 mb-3">
                  <div className="p-3 bg-slate-50 rounded-xl text-accent border border-slate-100 flex-shrink-0">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg group-hover:text-primary transition font-display">
                      {dept.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
                      {dept.extension}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-500 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                  {dept.description}
                </p>

                {/* Expanded Sub-specialties list or preview */}
                <div className="border-t border-slate-50 pt-3">
                  <button
                    onClick={() => toggleExpand(dept.id)}
                    className="text-xs font-semibold text-accent hover:text-accent-dark flex items-center gap-1 cursor-pointer transition mb-2"
                  >
                    {isExpanded ? 'Hide Sub-specialties' : 'View Sub-specialties & Procedures'}
                    <Icons.ChevronRight className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  {isExpanded ? (
                    <div className="space-y-2 mt-2 bg-slate-50 p-3 rounded-xl border border-slate-100 transition duration-200">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest block mb-1">
                        Offered Procedures
                      </span>
                      <ul className="space-y-1.5">
                        {dept.subSpecialties.map((spec, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-1.5 leading-snug">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0"></span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="mt-3 pt-3 border-t border-slate-200/50 flex flex-col gap-1 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <Icons.Clock className="w-3.5 h-3.5 text-slate-400" />
                          <strong className="text-slate-600 font-medium">Timings:</strong> {dept.workingHours}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icons.Phone className="w-3.5 h-3.5 text-slate-400" />
                          <strong className="text-slate-600 font-medium">Internal Helpline:</strong> {dept.extension}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 max-h-[26px] overflow-hidden">
                      {dept.subSpecialties.slice(0, 2).map((spec, idx) => (
                        <span key={idx} className="bg-slate-50 text-slate-600 border border-slate-100 px-2 py-0.5 rounded-md text-[10px] font-medium block truncate max-w-[120px]">
                          {spec}
                        </span>
                      ))}
                      {dept.subSpecialties.length > 2 && (
                        <span className="text-[9px] text-slate-400 font-bold self-center">
                          +{dept.subSpecialties.length - 2} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between rounded-b-2xl">
                <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                  <Icons.Clock className="w-3 h-3 text-accent" />
                  {dept.workingHours}
                </span>

                <button
                  onClick={() => onSelectDepartmentForBooking(dept.id)}
                  className="bg-primary hover:bg-primary-dark text-white font-medium text-xs px-3.5 py-1.5 rounded-xl transition duration-200 shadow-sm cursor-pointer"
                >
                  Book OPD
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDepts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-slate-100">
          <Icons.Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h4 className="font-semibold text-slate-700">No departments found</h4>
          <p className="text-slate-400 text-sm mt-1">We couldn't discover any departments or sub-specialties matching "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
}
