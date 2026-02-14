import { useState, useEffect } from 'react';
import { mockProjects } from '../data/mockData';
import { NavigationState } from '../App';
import { Team } from '../data/types';

interface ProjectUniverseProps {
  projectId: string;
  onNavigate: (nav: Partial<NavigationState>) => void;
}

export function ProjectUniverse({ projectId, onNavigate }: ProjectUniverseProps) {
  const project = mockProjects[projectId as keyof typeof mockProjects];
  const [visibleTeams, setVisibleTeams] = useState<number[]>([]);

  useEffect(() => {
    const timers = project.teams.map((_, index) => 
      setTimeout(() => {
        setVisibleTeams(prev => [...prev, index]);
      }, index * 100)
    );
    return () => timers.forEach(clearTimeout);
  }, [project.teams]);

  if (!project) return <div>Project not found</div>;

  const budgetRemaining = project.budget - project.spent;
  const budgetPercentage = (project.spent / project.budget) * 100;

  const handleTeamClick = (teamId: string) => {
    onNavigate({ level: 'team', teamId });
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Header */}
      <div className="relative pt-8 pb-16 px-4 md:px-8 bg-gradient-to-b from-pink-600/20 via-slate-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 animate-slideUp">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.name}</h1>
            <p className="text-slate-400 text-lg">{project.description}</p>
          </div>

          {/* Project Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-pink-900/40 border border-pink-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <p className="text-slate-400 text-sm">Completion</p>
              <p className="text-3xl font-bold text-white mt-1">{project.progress}%</p>
            </div>
            <div className="bg-pink-900/40 border border-pink-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <p className="text-slate-400 text-sm">Status</p>
              <p className="text-xl font-bold text-green-400 mt-1 capitalize">{project.status}</p>
            </div>
            <div className="bg-pink-900/40 border border-pink-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <p className="text-slate-400 text-sm">Timeline</p>
              <p className="text-sm text-white mt-1">{project.startDate} to {project.endDate}</p>
            </div>
            <div className="bg-pink-900/40 border border-pink-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <p className="text-slate-400 text-sm">Manager</p>
              <p className="text-sm text-white mt-1 font-semibold">{project.manager.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        {/* Budget Section */}
        <div className="mb-16 bg-slate-800/50 border border-slate-700 rounded-xl p-8 animate-slideUp">
          <h2 className="text-2xl font-bold text-white mb-6">Project Budget</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Total Budget</p>
              <p className="text-3xl font-bold text-white mt-2">${(project.budget / 1000).toFixed(0)}K</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Amount Spent</p>
              <p className="text-3xl font-bold text-orange-400 mt-2">${(project.spent / 1000).toFixed(0)}K</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Remaining</p>
              <p className="text-3xl font-bold text-green-400 mt-2">${(budgetRemaining / 1000).toFixed(0)}K</p>
            </div>
          </div>

          {/* Budget Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Budget Usage</span>
              <span className="text-sm font-semibold text-white">{budgetPercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-600 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${budgetPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Project Progress</h2>
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg text-white font-semibold">Overall Progress</span>
                <span className="text-3xl font-bold text-white">{project.progress}%</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-slate-400 text-sm mb-2">Tasks Completed</p>
                <p className="text-3xl font-bold text-green-400">{project.tasksCompleted}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2">Tasks Pending</p>
                <p className="text-3xl font-bold text-yellow-400">{project.tasksPending}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Teams Section - Prezi Zoom */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Team Universes
            </h2>
            <p className="text-slate-400 text-lg">Click any team to zoom deeper</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1000">
            {project.teams.map((team, index) => (
              <PreziTeamCard
                key={team.id}
                team={team}
                index={index}
                isVisible={visibleTeams.includes(index)}
                onClick={() => handleTeamClick(team.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Prezi-style Team Card Component
interface PreziTeamCardProps {
  team: Team;
  index: number;
  isVisible: boolean;
  onClick: () => void;
}

function PreziTeamCard({ team, index, isVisible, onClick }: PreziTeamCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const statusColors = {
    'on-track': { gradient: 'from-green-500 via-emerald-500 to-teal-500', text: 'text-green-300', border: 'border-green-700', bg: 'green' },
    'at-risk': { gradient: 'from-red-500 via-orange-500 to-yellow-500', text: 'text-red-300', border: 'border-red-700', bg: 'red' },
    'completed': { gradient: 'from-blue-500 via-indigo-500 to-purple-500', text: 'text-blue-300', border: 'border-blue-700', bg: 'blue' }
  };

  const colors = statusColors[team.status as keyof typeof statusColors] || statusColors['on-track'];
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
          <h3 className="text-xl font-bold text-white">{team.name}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${colors.bg}-900/50 ${colors.text} border ${colors.border}`}>
            {team.status}
          </span>
        </div>

        {/* Team Lead */}
        <div className="flex items-center gap-3 mb-4 p-3 bg-slate-700/50 rounded-lg">
          <span className="text-3xl transition-transform duration-300 hover:scale-110">{team.lead.avatar}</span>
          <div className="flex-1">
            <p className="text-white font-semibold">{team.lead.name}</p>
            <p className="text-slate-400 text-sm">{team.lead.role}</p>
          </div>
        </div>

        {/* Team Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Progress</span>
            <span className="text-sm font-semibold text-white">{team.progress}%</span>
          </div>
          <div className="w-full bg-slate-600 rounded-full h-2">
            <div
              className={`bg-gradient-to-r ${colors.gradient} h-2 rounded-full transition-all duration-1000`}
              style={{ width: `${team.progress}%` }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 text-center text-sm mb-4">
          <div className="bg-slate-700/50 rounded p-2">
            <p className="text-slate-400">Members</p>
            <p className="text-lg font-bold text-white">{team.memberCount}</p>
          </div>
          <div className="bg-slate-700/50 rounded p-2">
            <p className="text-slate-400">Done</p>
            <p className="text-lg font-bold text-green-400">{team.tasksCompleted}</p>
          </div>
          <div className="bg-slate-700/50 rounded p-2">
            <p className="text-slate-400">Pending</p>
            <p className="text-lg font-bold text-yellow-400">{team.tasksPending}</p>
          </div>
        </div>

        {/* Action Button */}
        <button className={`
          w-full font-semibold py-3 rounded-lg
          bg-gradient-to-r ${colors.gradient}
          hover:shadow-lg hover:shadow-${colors.bg}-500/50
          transition-all duration-300
          transform ${isHovered ? 'scale-105' : 'scale-100'}
        `}>
          <span className="flex items-center justify-center gap-2">
            Zoom into Team
            <svg className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </button>

        {/* Next Meeting */}
        <p className="text-xs text-slate-400 mt-4 pt-4 border-t border-slate-700 text-center">
          📅 Next meeting: {team.nextMeeting}
        </p>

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
