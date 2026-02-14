import { useState, useEffect } from 'react';
import { mockTeams } from '../data/mockData';
import { NavigationState } from '../App';
import { TeamMember } from '../data/types';

interface TeamUniverseProps {
  teamId: string;
  onNavigate: (nav: Partial<NavigationState>) => void;
}

export function TeamUniverse({ teamId, onNavigate }: TeamUniverseProps) {
  const team = mockTeams[teamId as keyof typeof mockTeams];
  const [visibleMembers, setVisibleMembers] = useState<number[]>([]);

  useEffect(() => {
    const timers = team.members.map((_, index) => 
      setTimeout(() => {
        setVisibleMembers(prev => [...prev, index]);
      }, index * 100)
    );
    return () => timers.forEach(clearTimeout);
  }, [team.members]);

  if (!team) return <div>Team not found</div>;

  const handleMemberClick = (memberId: string) => {
    onNavigate({ level: 'member', memberId });
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Header */}
      <div className="relative pt-8 pb-16 px-4 md:px-8 bg-gradient-to-b from-blue-600/20 via-slate-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 animate-slideUp">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{team.name}</h1>
            <p className="text-slate-400 text-lg">Team of {team.memberCount} talented professionals</p>
          </div>

          {/* Team Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-900/40 border border-blue-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <p className="text-slate-400 text-sm">Progress</p>
              <p className="text-3xl font-bold text-white mt-1">{team.progress}%</p>
            </div>
            <div className="bg-blue-900/40 border border-blue-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <p className="text-slate-400 text-sm">Status</p>
              <p className="text-xl font-bold capitalize mt-1" style={{
                color: team.status === 'on-track' ? '#86efac' : team.status === 'completed' ? '#60a5fa' : '#fca5a5'
              }}>
                {team.status}
              </p>
            </div>
            <div className="bg-blue-900/40 border border-blue-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <p className="text-slate-400 text-sm">Members</p>
              <p className="text-3xl font-bold text-white mt-1">{team.memberCount}</p>
            </div>
            <div className="bg-blue-900/40 border border-blue-700/50 rounded-lg p-4 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <p className="text-slate-400 text-sm">Next Meeting</p>
              <p className="text-sm text-white mt-1 font-semibold">{team.nextMeeting.split(' ')[0]}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        {/* Team Lead Section */}
        <div className="mb-16 bg-gradient-to-br from-indigo-900/40 to-blue-900/20 border border-indigo-700/50 rounded-xl p-8 animate-slideUp">
          <h2 className="text-2xl font-bold text-white mb-6">Team Lead</h2>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <span className="text-7xl animate-pulse">{team.lead.avatar}</span>
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-white">{team.lead.name}</h3>
              <p className="text-lg text-slate-400 mt-1">{team.lead.role}</p>
              <div className="flex gap-3 mt-4 flex-wrap">
                <span className="px-4 py-2 rounded-lg bg-green-900/50 text-green-300 text-sm font-semibold border border-green-700">
                  ✓ {team.lead.tasksCompleted} Completed
                </span>
                <span className="px-4 py-2 rounded-lg bg-yellow-900/50 text-yellow-300 text-sm font-semibold border border-yellow-700">
                  ⧖ {team.lead.tasksPending} Pending
                </span>
                <span className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                  team.lead.status === 'active' ? 'bg-green-900/30 text-green-300 border-green-700' :
                  team.lead.status === 'on-leave' ? 'bg-yellow-900/30 text-yellow-300 border-yellow-700' :
                  'bg-gray-900/30 text-gray-300 border-gray-700'
                }`}>
                  {team.lead.status.charAt(0).toUpperCase() + team.lead.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Team Progress */}
        <div className="mb-16 bg-slate-800/50 border border-slate-700 rounded-xl p-8 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold text-white mb-6">Team Progress</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Overall Progress</p>
              <p className="text-4xl font-bold text-white mt-2">{team.progress}%</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Completed Tasks</p>
              <p className="text-4xl font-bold text-green-400 mt-2">{team.tasksCompleted}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">Pending Tasks</p>
              <p className="text-4xl font-bold text-yellow-400 mt-2">{team.tasksPending}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Team Completion</span>
              <span className="text-sm font-semibold text-white">{team.progress}%</span>
            </div>
            <div className="w-full bg-slate-600 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${team.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Team Members Section - Prezi Zoom */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Team Member Universes
            </h2>
            <p className="text-slate-400 text-lg">Click any member to view their detailed profile</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            {team.members.map((member, index) => (
              <PreziMemberCard
                key={member.id}
                member={member}
                index={index}
                isVisible={visibleMembers.includes(index)}
                onClick={() => handleMemberClick(member.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Prezi-style Member Card Component
interface PreziMemberCardProps {
  member: TeamMember;
  index: number;
  isVisible: boolean;
  onClick: () => void;
}

function PreziMemberCard({ member, index, isVisible, onClick }: PreziMemberCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const statusColors = {
    'active': { gradient: 'from-green-500 via-emerald-500 to-teal-500', text: 'text-green-300', border: 'border-green-700', bg: 'green' },
    'on-leave': { gradient: 'from-yellow-500 via-orange-500 to-red-500', text: 'text-yellow-300', border: 'border-yellow-700', bg: 'yellow' },
    'inactive': { gradient: 'from-gray-500 via-slate-500 to-zinc-500', text: 'text-gray-300', border: 'border-gray-700', bg: 'gray' }
  };

  const colors = statusColors[member.status as keyof typeof statusColors] || statusColors.active;
  const rotateY = (index % 3 - 1) * 3; // -3, 0, 3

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
        {/* Member Avatar */}
        <div className="flex items-center gap-4 mb-4">
          <span className={`text-5xl transition-transform duration-300 ${isHovered ? 'scale-125 rotate-12' : 'scale-100'}`}>
            {member.avatar}
          </span>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">{member.name}</h3>
            <p className="text-sm text-slate-400">{member.role}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-4 pb-4 border-b border-slate-700">
          <span className={`text-xs px-3 py-1 rounded-full font-semibold bg-${colors.bg}-900/50 ${colors.text} border ${colors.border}`}>
            {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
          </span>
        </div>

        {/* Tasks */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-700/50 rounded p-3 text-center">
            <p className="text-xs text-slate-400">Tasks Done</p>
            <p className="text-2xl font-bold text-green-400">{member.tasksCompleted}</p>
          </div>
          <div className="bg-slate-700/50 rounded p-3 text-center">
            <p className="text-xs text-slate-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-400">{member.tasksPending}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-4">
          <p className="text-xs text-slate-400 mb-2">Skills</p>
          <div className="flex flex-wrap gap-2">
            {member.skills.slice(0, 2).map((skill, idx) => (
              <span
                key={idx}
                className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded border border-indigo-700"
              >
                {skill}
              </span>
            ))}
            {member.skills.length > 2 && (
              <span className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded">
                +{member.skills.length - 2}
              </span>
            )}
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
            View Profile
            <svg className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </button>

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
