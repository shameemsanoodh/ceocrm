import { useState, useEffect } from 'react';
import { mockCompanies } from '../data/mockData';
import { NavigationState } from '../App';

interface CompanyUniverseProps {
  companyId: string;
  onNavigate: (nav: Partial<NavigationState>) => void;
}

export function CompanyUniverse({ companyId, onNavigate }: CompanyUniverseProps) {
  const company = mockCompanies.find(c => c.id === companyId)!;
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);

  useEffect(() => {
    const timers = company.projects.map((_, index) => 
      setTimeout(() => {
        setVisibleProjects(prev => [...prev, index]);
      }, index * 100)
    );
    return () => timers.forEach(clearTimeout);
  }, [company.projects]);

  const handleProjectClick = (projectId: string) => {
    onNavigate({ level: 'project', projectId });
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Header - Company Overview */}
      <div className="relative pt-8 pb-16 px-4 md:px-8 bg-gradient-to-b from-purple-600/20 via-slate-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-6 mb-8 animate-slideUp">
            <div className="text-6xl">{company.logo}</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{company.name}</h1>
              <p className="text-slate-400 text-lg">{company.industry}</p>
            </div>
          </div>

          {/* Company Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-purple-900/40 border border-purple-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <p className="text-slate-400 text-sm">Employees</p>
              <p className="text-2xl font-bold text-white mt-1">{company.employees}</p>
            </div>
            <div className="bg-purple-900/40 border border-purple-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <p className="text-slate-400 text-sm">Projects</p>
              <p className="text-2xl font-bold text-white mt-1">{company.projects.length}</p>
            </div>
            <div className="bg-purple-900/40 border border-purple-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <p className="text-slate-400 text-sm">Teams</p>
              <p className="text-2xl font-bold text-white mt-1">{company.teams.length}</p>
            </div>
            <div className="bg-purple-900/40 border border-purple-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <p className="text-slate-400 text-sm">Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">${(company.revenue / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Projects with Prezi Zoom */}
      <div className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        {/* Projects Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Project Universes
            </h2>
            <p className="text-slate-400 text-lg">Click any project to zoom deeper</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1000">
            {company.projects.map((project, index) => (
              <PreziProjectCard
                key={project.id}
                project={project}
                index={index}
                isVisible={visibleProjects.includes(index)}
                onClick={() => handleProjectClick(project.id)}
              />
            ))}
          </div>
        </div>

        {/* Teams Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-2 text-white">Company Teams</h2>
          <p className="text-slate-400 mb-8">All teams working across projects</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {company.teams.map((team) => (
              <div
                key={team.id}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-white">{team.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    team.status === 'on-track' ? 'bg-green-900/50 text-green-300' :
                    team.status === 'at-risk' ? 'bg-red-900/50 text-red-300' :
                    'bg-blue-900/50 text-blue-300'
                  }`}>
                    {team.status}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-slate-400">
                  <p>👤 Lead: {team.lead.name}</p>
                  <p>👥 Members: {team.memberCount}</p>
                  <p>✅ Tasks: {team.tasksCompleted}/{team.tasksCompleted + team.tasksPending}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Managers Section */}
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">Company Managers</h2>
          <p className="text-slate-400 mb-8">Leadership team</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {company.managers.map((manager) => (
              <div
                key={manager.id}
                className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-indigo-700/50 rounded-lg p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{manager.avatar}</span>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white">{manager.name}</h4>
                    <p className="text-sm text-slate-400">{manager.role}</p>
                    <div className="flex gap-3 mt-3">
                      <span className="text-xs bg-green-900/50 text-green-300 px-2 py-1 rounded">
                        {manager.tasksCompleted} Complete
                      </span>
                      <span className="text-xs bg-yellow-900/50 text-yellow-300 px-2 py-1 rounded">
                        {manager.tasksPending} Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Prezi-style Project Card Component
interface PreziProjectCardProps {
  project: typeof mockCompanies[0]['projects'][0];
  index: number;
  isVisible: boolean;
  onClick: () => void;
}

function PreziProjectCard({ project, index, isVisible, onClick }: PreziProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const statusColors = {
    active: { gradient: 'from-green-500 via-emerald-500 to-teal-500', text: 'text-green-300', border: 'border-green-700', bg: 'green' },
    completed: { gradient: 'from-blue-500 via-indigo-500 to-purple-500', text: 'text-blue-300', border: 'border-blue-700', bg: 'blue' },
    'on-hold': { gradient: 'from-yellow-500 via-orange-500 to-red-500', text: 'text-yellow-300', border: 'border-yellow-700', bg: 'yellow' }
  };

  const colors = statusColors[project.status as keyof typeof statusColors] || statusColors.active;
  const rotateY = (index % 2 === 0 ? -3 : 3);

  return (
    <div
      className={`
        relative cursor-pointer
        transition-all duration-700
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
      `}
      style={{
        transitionDelay: `${index * 100}ms`,
        perspective: '1000px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Animated Glow */}
      <div 
        className={`
          absolute -inset-1 rounded-2xl blur-xl
          bg-gradient-to-r ${colors.gradient}
          transition-all duration-500
          ${isHovered ? 'opacity-80 scale-105' : 'opacity-30 scale-100'}
        `}
      />

      {/* Main Card */}
      <div 
        className={`
          relative bg-slate-800/90 rounded-xl p-6
          transition-all duration-500
          transform-gpu
          ${isHovered ? 'scale-110 -translate-y-2 shadow-2xl' : 'scale-100'}
        `}
        style={{
          transform: isHovered 
            ? `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(40px)`
            : `perspective(1000px) rotateX(0deg) rotateY(${rotateY}deg) translateZ(0px)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-white">{project.name}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${colors.bg}-900/50 ${colors.text} border ${colors.border}`}>
            {project.status}
          </span>
        </div>

        <p className="text-slate-400 text-sm mb-4">{project.description}</p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Progress</span>
            <span className="text-sm font-semibold text-white">{project.progress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className={`bg-gradient-to-r ${colors.gradient} h-2 rounded-full transition-all duration-1000`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-slate-700/50 rounded p-2 text-center">
            <p className="text-xs text-slate-400">Tasks</p>
            <p className="text-lg font-bold text-white">{project.tasksCompleted}</p>
          </div>
          <div className="bg-slate-700/50 rounded p-2 text-center">
            <p className="text-xs text-slate-400">Budget</p>
            <p className="text-lg font-bold text-white">{Math.round((project.spent / project.budget) * 100)}%</p>
          </div>
          <div className="bg-slate-700/50 rounded p-2 text-center">
            <p className="text-xs text-slate-400">Teams</p>
            <p className="text-lg font-bold text-white">{project.teams.length}</p>
          </div>
        </div>

        {/* Manager */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-700">
          <span className="text-3xl transition-transform duration-300 hover:scale-110">{project.manager.avatar}</span>
          <div className="flex-1">
            <p className="text-white font-semibold">{project.manager.name}</p>
            <p className="text-slate-400 text-sm">{project.manager.role}</p>
          </div>
          <button className={`
            px-4 py-2 rounded-lg text-sm font-semibold
            bg-gradient-to-r ${colors.gradient}
            transition-all duration-300
            ${isHovered ? 'scale-105 shadow-lg' : 'scale-100'}
          `}>
            Zoom →
          </button>
        </div>

        {/* Timeline */}
        <div className="mt-4 pt-4 border-t border-slate-700">
          <div className="flex justify-between text-xs text-slate-400">
            <span>📅 {project.startDate}</span>
            <span>🎯 {project.endDate}</span>
          </div>
        </div>

        {/* Decorative */}
        <div className={`
          absolute -bottom-10 -right-10 w-24 h-24
          bg-gradient-to-br ${colors.gradient}
          opacity-10 rounded-full blur-2xl
          transition-all duration-500
          ${isHovered ? 'scale-150 opacity-20' : 'scale-100 opacity-10'}
        `} />
      </div>
    </div>
  );
}
