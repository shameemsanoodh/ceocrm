import { mockTeamMembers } from '../data/mockData';

interface MemberUniverseProps {
  memberId: string;
}

export function MemberUniverse({ memberId }: MemberUniverseProps) {
  const member = mockTeamMembers[memberId as keyof typeof mockTeamMembers];

  if (!member) return <div>Member not found</div>;

  const totalTasks = member.tasksCompleted + member.tasksPending;
  const completionRate = Math.round((member.tasksCompleted / totalTasks) * 100);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Header */}
      <div className="relative pt-8 pb-16 px-4 md:px-8 bg-gradient-to-b from-green-600/20 via-slate-900 to-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">
            <span className="text-8xl">{member.avatar}</span>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{member.name}</h1>
              <p className="text-2xl text-slate-400 mb-4">{member.role}</p>
              <div className="flex gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  member.status === 'active' ? 'bg-green-900/50 text-green-300 border border-green-700' :
                  member.status === 'on-leave' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-700' :
                  'bg-gray-900/50 text-gray-300 border border-gray-700'
                }`}>
                  ⚫ {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-900/40 border border-green-700/50 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-slate-400 text-sm">Completion Rate</p>
              <p className="text-3xl font-bold text-white mt-1">{completionRate}%</p>
            </div>
            <div className="bg-green-900/40 border border-green-700/50 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-slate-400 text-sm">Total Tasks</p>
              <p className="text-3xl font-bold text-white mt-1">{totalTasks}</p>
            </div>
            <div className="bg-green-900/40 border border-green-700/50 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-slate-400 text-sm">Skills</p>
              <p className="text-3xl font-bold text-white mt-1">{member.skills.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-8 py-16 max-w-4xl mx-auto">
        {/* Task Performance */}
        <div className="mb-16 bg-slate-800/50 border border-slate-700 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-8">Task Performance</h2>

          {/* Progress Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-700/50 rounded-lg p-6 text-center">
              <p className="text-slate-400 text-sm mb-2">Completed Tasks</p>
              <p className="text-5xl font-bold text-green-400">{member.tasksCompleted}</p>
              <p className="text-xs text-slate-400 mt-2">tasks finished</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-6 text-center">
              <p className="text-slate-400 text-sm mb-2">Pending Tasks</p>
              <p className="text-5xl font-bold text-yellow-400">{member.tasksPending}</p>
              <p className="text-xs text-slate-400 mt-2">tasks remaining</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-6 text-center">
              <p className="text-slate-400 text-sm mb-2">Completion Rate</p>
              <p className="text-5xl font-bold text-blue-400">{completionRate}%</p>
              <p className="text-xs text-slate-400 mt-2">success ratio</p>
            </div>
          </div>

          {/* Completion Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-400">Overall Task Completion</span>
              <span className="text-sm font-semibold text-white">{completionRate}%</span>
            </div>
            <div className="w-full bg-slate-600 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Professional Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {member.skills.map((skill, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-700/50 rounded-lg p-6 hover:border-indigo-600/80 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">⭐</span>
                  <h3 className="text-xl font-bold text-white">{skill}</h3>
                </div>
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${85 + Math.random() * 15}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Work Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Activity */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Tasks this week</span>
                <span className="text-xl font-bold text-white">8</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Projects involved</span>
                <span className="text-xl font-bold text-white">2</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-slate-400">Avg. response time</span>
                <span className="text-xl font-bold text-white">4h</span>
              </div>
            </div>
          </div>

          {/* Status Info */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Status Info</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Availability</span>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  member.status === 'active' ? 'bg-green-900/50 text-green-300' :
                  'bg-yellow-900/50 text-yellow-300'
                }`}>
                  {member.status === 'active' ? 'Available' : 'On Leave'}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Team role</span>
                <span className="text-sm font-semibold text-white">{member.role}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-slate-400">Reliability</span>
                <span className="text-xl font-bold text-blue-400">★ ★ ★ ★ ★</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-700/50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6">Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <span className="text-3xl mb-2 block">🏆</span>
              <p className="text-sm text-slate-400">Top Performer</p>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <span className="text-3xl mb-2 block">🚀</span>
              <p className="text-sm text-slate-400">Fast Delivery</p>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <span className="text-3xl mb-2 block">🎯</span>
              <p className="text-sm text-slate-400">Goal Focused</p>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <span className="text-3xl mb-2 block">⭐</span>
              <p className="text-sm text-slate-400">5 Star Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
