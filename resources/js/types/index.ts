export type Locale = 'id' | 'en';
export type ThemeMode = 'light' | 'dark';
export type WorkspaceType = 'personal' | 'team';
export type WorkspaceRoleName = 'owner' | 'admin' | 'project_manager' | 'member' | 'viewer';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  jobTitle: string | null;
  bio: string | null;
  locale: Locale;
  theme: ThemeMode;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceSummary {
  id: string;
  name: string;
  slug: string;
  type: WorkspaceType;
  description: string | null;
  isArchived: boolean;
  role: WorkspaceRoleName;
  roleLabelId: string;
  roleLabelEn: string;
  permissions: string[];
  memberCount: number;
  createdAt: string;
}

export interface UserSessionInfo {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  lastActiveAt: string;
  isCurrent: boolean;
}

export interface ActivityLogItem {
  id: string;
  workspaceId: string | null;
  actorId: string | null;
  actorName: string | null;
  action: string;
  targetType: string;
  targetId: string | null;
  createdAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
}

export interface SharedPageProps {
  [key: string]: unknown;
  auth: {
    user: UserProfile | null;
  };
  workspaces: WorkspaceSummary[];
  activeWorkspace: WorkspaceSummary | null;
  locale: Locale;
  flash: {
    success: string | null;
    error: string | null;
  };
}
