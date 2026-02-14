import { useState, useCallback } from 'react';
import { CEODashboard } from './components/CEODashboard';
import { CompanyUniverse } from './components/CompanyUniverse';
import { ProjectUniverse } from './components/ProjectUniverse';
import { TeamUniverse } from './components/TeamUniverse';
import { MemberUniverse } from './components/MemberUniverse';

export type ViewLevel = 'ceo' | 'company' | 'project' | 'team' | 'member';

export interface NavigationState {
  level: ViewLevel;
  companyId?: string;
  projectId?: string;
  teamId?: string;
  memberId?: string;
  prevLevel?: ViewLevel;
  isAnimating?: boolean;
}

export function App() {
  const [nav, setNav] = useState<NavigationState>({ level: 'ceo' });
  const [animationKey, setAnimationKey] = useState(0);

  const handleNavigate = useCallback((newNav: Partial<NavigationState>) => {
    setNav(prev => ({
      ...prev,
      ...newNav,
      prevLevel: prev.level,
      isAnimating: true
    }));
    
    // Trigger re-animation
    setAnimationKey(prev => prev + 1);
    
    // Reset animating state after animation completes
    setTimeout(() => {
      setNav(prev => ({ ...prev, isAnimating: false }));
    }, 800);
  }, []);

  const handleBack = useCallback(() => {
    switch (nav.level) {
      case 'member':
        handleNavigate({ level: 'team', memberId: undefined });
        break;
      case 'team':
        handleNavigate({ level: 'project', teamId: undefined });
        break;
      case 'project':
        handleNavigate({ level: 'company', projectId: undefined });
        break;
      case 'company':
        handleNavigate({ level: 'ceo', companyId: undefined });
        break;
      default:
        break;
    }
  }, [nav.level, handleNavigate]);

  // Get depth level for perspective
  const getDepthLevel = (): number => {
    switch (nav.level) {
      case 'ceo': return 0;
      case 'company': return 1;
      case 'project': return 2;
      case 'team': return 3;
      case 'member': return 4;
      default: return 0;
    }
  };

  const depthLevel = getDepthLevel();

  // Calculate scale based on depth
  const scale = 1 - (depthLevel * 0.1);
  const translateZ = depthLevel * 80;
  const opacity = Math.max(0.2, 1 - (depthLevel * 0.15));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation Breadcrumb */}
      {nav.level !== 'ceo' && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-slate-800/80 backdrop-blur-md border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-2 rounded-lg bg-slate-700/80 hover:bg-slate-600/80 transition-all duration-300 hover:scale-110 active:scale-95"
              title="Go back"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <button 
                onClick={() => setNav({ level: 'ceo' })}
                className="px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-700/50 hover:bg-indigo-800/50 transition-colors"
              >
                CEO
              </button>
              {nav.companyId && (
                <>
                  <span className="text-slate-500">→</span>
                  <button 
                    onClick={() => handleNavigate({ level: 'company', companyId: nav.companyId })}
                    className="px-3 py-1 rounded-full bg-purple-900/30 border border-purple-700/50 hover:bg-purple-800/50 transition-colors"
                  >
                    Company
                  </button>
                </>
              )}
              {nav.projectId && (
                <>
                  <span className="text-slate-500">→</span>
                  <button 
                    onClick={() => handleNavigate({ level: 'project', projectId: nav.projectId })}
                    className="px-3 py-1 rounded-full bg-pink-900/30 border border-pink-700/50 hover:bg-pink-800/50 transition-colors"
                  >
                    Project
                  </button>
                </>
              )}
              {nav.teamId && (
                <>
                  <span className="text-slate-500">→</span>
                  <button 
                    onClick={() => handleNavigate({ level: 'team', teamId: nav.teamId })}
                    className="px-3 py-1 rounded-full bg-blue-900/30 border border-blue-700/50 hover:bg-blue-800/50 transition-colors"
                  >
                    Team
                  </button>
                </>
              )}
              {nav.memberId && (
                <>
                  <span className="text-slate-500">→</span>
                  <span className="px-3 py-1 rounded-full bg-green-900/30 border border-green-700/50">Member</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content with Prezi-style Zoom */}
      <div 
        className={`transition-all duration-700 ${nav.level !== 'ceo' ? 'pt-20' : ''}`}
        style={{
          perspective: '2000px',
          perspectiveOrigin: 'center center',
        }}
      >
        <div
          key={animationKey}
          className="transition-all duration-700"
          style={{
            transform: `perspective(2000px) translateZ(${translateZ}px) scale(${scale})`,
            opacity: opacity,
            transformStyle: 'preserve-3d',
          }}
        >
          {nav.level === 'ceo' && (
            <CEODashboard onNavigate={handleNavigate} />
          )}
          {nav.level === 'company' && nav.companyId && (
            <CompanyUniverse companyId={nav.companyId} onNavigate={handleNavigate} />
          )}
          {nav.level === 'project' && nav.projectId && (
            <ProjectUniverse projectId={nav.projectId} onNavigate={handleNavigate} />
          )}
          {nav.level === 'team' && nav.teamId && (
            <TeamUniverse teamId={nav.teamId} onNavigate={handleNavigate} />
          )}
          {nav.level === 'member' && nav.memberId && (
            <MemberUniverse memberId={nav.memberId} />
          )}
        </div>
      </div>
    </div>
  );
}
