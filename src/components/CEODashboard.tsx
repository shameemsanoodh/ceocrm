import { useState, useEffect } from 'react';
import { mockCompanies } from '../data/mockData';
import { NavigationState } from '../App';

interface CEODashboardProps {
  onNavigate: (nav: Partial<NavigationState>) => void;
}

export function CEODashboard({ onNavigate }: CEODashboardProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    // Stagger card animations
    const timers = mockCompanies.map((_, index) => 
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 150)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const totalEmployees = mockCompanies.reduce((sum, c) => sum + c.employees, 0);
  const totalProjects = mockCompanies.reduce((sum, c) => sum + c.projects.length, 0);
  const avgProgress = Math.round(
    mockCompanies.reduce((sum, c) => sum + c.projects.reduce((ps, p) => ps + p.progress, 0), 0) /
      totalProjects
  );

  const handleCompanyClick = (companyId: string) => {
    onNavigate({ level: 'company', companyId });
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Header */}
      <div className="relative pt-12 pb-16 px-4 md:px-8 bg-gradient-to-b from-indigo-600/20 via-slate-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8 animate-float">
            <div className="text-6xl animate-pulse">👑</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                UniverseOS Dashboard
              </h1>
              <p className="text-slate-400 text-lg mt-2">Welcome back, CEO. Explore your business universe.</p>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/20 border border-indigo-700/50 rounded-xl p-6 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Total Employees</p>
                  <p className="text-3xl font-bold text-white mt-2">{totalEmployees}</p>
                </div>
                <div className="text-4xl">👥</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/20 border border-purple-700/50 rounded-xl p-6 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Active Projects</p>
                  <p className="text-3xl font-bold text-white mt-2">{totalProjects}</p>
                </div>
                <div className="text-4xl">📊</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-900/40 to-red-900/20 border border-pink-700/50 rounded-xl p-6 backdrop-blur-sm animate-slideUp" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">Avg Completion</p>
                  <p className="text-3xl font-bold text-white mt-2">{avgProgress}%</p>
                </div>
                <div className="text-4xl">✅</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Company Universe Grid with Prezi Zoom */}
      <div className="px-4 md:px-8 py-16 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Your Company Universes
          </h2>
          <p className="text-slate-400 text-lg">Click on any universe to zoom into</p>
        </div>

        {/* Pre its detailszi-style Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 perspective-1000">
          {mockCompanies.map((company, index) => (
            <PreziCompanyCard
              key={company.id}
              company={company}
              index={index}
              isVisible={visibleCards.includes(index)}
              onClick={() => handleCompanyClick(company.id)}
            />
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-20 pt-12 border-t border-slate-700 text-center">
          <p className="text-slate-400">
            You manage <span className="text-white font-bold">{mockCompanies.length}</span> universes with{' '}
            <span className="text-white font-bold">{totalEmployees}</span> team members across{' '}
            <span className="text-white font-bold">{totalProjects}</span> active projects
          </p>
        </div>
      </div>
    </div>
  );
}

// Prezi-style Company Card Component
interface PreziCompanyCardProps {
  company: typeof mockCompanies[0];
  index: number;
  isVisible: boolean;
  onClick: () => void;
}

function PreziCompanyCard({ company, index, isVisible, onClick }: PreziCompanyCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate 3D transform based on position
  const row = Math.floor(index / 3);
  const col = index % 3;
  const rotateY = (col - 1) * 5; // -5, 0, 5 degrees
  const rotateX = (row - 0.5) * -5; // -2.5, 2.5 degrees

  const statusColors = {
    growing: {
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      bg: 'green',
      text: 'text-green-300',
      border: 'border-green-700'
    },
    stable: {
      gradient: 'from-blue-500 via-indigo-500 to-purple-500',
      bg: 'blue',
      text: 'text-blue-300',
      border: 'border-blue-700'
    },
    declining: {
      gradient: 'from-red-500 via-orange-500 to-yellow-500',
      bg: 'red',
      text: 'text-red-300',
      border: 'border-red-700'
    }
  };

  const colors = statusColors[company.status as keyof typeof statusColors];

  return (
    <div
      className={`
        relative cursor-pointer
        transition-all duration-700
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
      `}
      style={{
        transitionDelay: `${index * 100}ms`,
        perspective: '1000px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Animated Glow Background */}
      <div 
        className={`
          absolute -inset-1 rounded-3xl blur-xl
          bg-gradient-to-r ${colors.gradient}
          transition-all duration-500
          ${isHovered ? 'opacity-80 scale-105' : 'opacity-30 scale-100'}
        `}
      />

      {/* Main Card */}
      <div 
        className={`
          relative bg-slate-800/90 rounded-2xl p-6 md:p-8
          transition-all duration-500
          transform-gpu
          ${isHovered ? 'scale-110 -translate-y-4 shadow-2xl' : 'scale-100'}
        `}
        style={{
          transform: isHovered 
            ? `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(30px)`
            : `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0px)`,
          transformStyle: 'preserve-3d',
          boxShadow: isHovered 
            ? '0 30px 60px -15px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.3)' 
            : '0 10px 30px -10px rgba(0, 0, 0, 0.3)',
        }}
      >
        {/* Card Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div 
              className={`
                text-5xl md:text-6xl
                transition-all duration-500
                ${isHovered ? 'scale-125 rotate-12' : 'scale-100'}
              `}
            >
              {company.logo}
            </div>
            <span className={`
              px-3 py-1 rounded-full text-xs font-semibold
              bg-${colors.bg}-900/50 ${colors.text} border ${colors.border}
            `}>
              {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
            </span>
          </div>

          {/* Company Info */}
          <h3 className="text-2xl font-bold text-white mb-2">{company.name}</h3>
          <p className="text-slate-400 text-sm mb-4">{company.industry}</p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Progress</span>
              <span className="text-white font-semibold">{avgProgress}%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${colors.gradient} rounded-full transition-all duration-1000`}
                style={{ width: `${avgProgress}%` }}
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
              <p className="text-slate-400 text-xs font-semibold">EMPLOYEES</p>
              <p className="text-lg font-bold text-white mt-1">{company.employees}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
              <p className="text-slate-400 text-xs font-semibold">PROJECTS</p>
              <p className="text-lg font-bold text-white mt-1">{company.projects.length}</p>
            </div>
          </div>

          {/* Revenue */}
          <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600 mb-4">
            <p className="text-slate-400 text-xs font-semibold">REVENUE</p>
            <p className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              ${(company.revenue / 1000000).toFixed(1)}M
            </p>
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
              Explore Universe
              <svg className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>

          {/* Next Meeting */}
          <p className="text-xs text-slate-500 mt-4 text-center">
            Next meeting: {company.nextMeeting}
          </p>
        </div>

        {/* Decorative Elements */}
        <div className={`
          absolute top-0 right-0 w-20 h-20
          bg-gradient-to-br ${colors.gradient}
          opacity-10 rounded-full blur-2xl
          transition-all duration-500
          ${isHovered ? 'scale-150 opacity-20' : 'scale-100 opacity-10'}
        `} />
      </div>
    </div>
  );
}

// Helper function for progress calculation
function avgProgressCalc(companies: typeof mockCompanies): number {
  const totalProjects = companies.reduce((sum, c) => sum + c.projects.length, 0);
  return Math.round(
    companies.reduce((sum, c) => sum + c.projects.reduce((ps, p) => ps + p.progress, 0), 0) / totalProjects
  );
}

const avgProgress = avgProgressCalc(mockCompanies);
