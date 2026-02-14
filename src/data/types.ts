export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'active' | 'inactive' | 'on-leave';
  tasksCompleted: number;
  tasksPending: number;
  skills: string[];
}

export interface Team {
  id: string;
  name: string;
  lead: TeamMember;
  memberCount: number;
  members: TeamMember[];
  progress: number;
  status: 'on-track' | 'at-risk' | 'completed';
  nextMeeting: string;
  tasksCompleted: number;
  tasksPending: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'active' | 'completed' | 'on-hold';
  startDate: string;
  endDate: string;
  teams: Team[];
  manager: TeamMember;
  tasksCompleted: number;
  tasksPending: number;
  budget: number;
  spent: number;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  employees: number;
  logo: string;
  status: 'growing' | 'stable' | 'declining';
  projects: Project[];
  teams: Team[];
  managers: TeamMember[];
  nextMeeting: string;
  revenue: number;
}

export interface CEODashboard {
  companies: Company[];
  upcomingMeetings: string[];
  teamMetrics: {
    totalEmployees: number;
    activeProjects: number;
    completionRate: number;
  };
}
