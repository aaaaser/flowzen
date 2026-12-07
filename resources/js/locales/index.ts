import type { Locale } from '@/types';
import { enCommon } from './en/common';
import { idCommon } from './id/common';

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    pillars: string;
  };
  common: {
    loading: string;
    save: string;
    saving: string;
    cancel: string;
    confirm: string;
    close: string;
    language: string;
    theme: string;
    lightMode: string;
    darkMode: string;
    personal: string;
    team: string;
    comingSoonPhase: string;
  };
  auth: {
    heroTitle: string;
    heroSubtitle: string;
    heroFeature1Title: string;
    heroFeature1Desc: string;
    heroFeature2Title: string;
    heroFeature2Desc: string;
    heroFeature3Title: string;
    heroFeature3Desc: string;
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    forgotTitle: string;
    forgotSubtitle: string;
    resetTitle: string;
    resetSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    passwordConfirmLabel: string;
    passwordHint: string;
    newPasswordLabel: string;
    rememberMe: string;
    loginButton: string;
    registerButton: string;
    forgotButton: string;
    resetButton: string;
    forgotLink: string;
    noAccount: string;
    hasAccount: string;
    createAccountLink: string;
    backToLogin: string;
  };
  nav: {
    dashboard: string;
    projects: string;
    tasks: string;
    reports: string;
    workspaceSettings: string;
    accountSettings: string;
    logout: string;
    workspacesGroup: string;
    menu: string;
  };
  dashboard: {
    welcome: string;
    subtitle: string;
    stats: {
      totalProjects: string;
      totalTasks: string;
      completedTasks: string;
      inProgressTasks: string;
      overdueTasks: string;
    };
    gettingStartedTitle: string;
    gettingStartedDesc: string;
    step1Title: string;
    step1Desc: string;
    step1Done: string;
    step2Title: string;
    step2Desc: string;
    step2Action: string;
    step3Title: string;
    step3Desc: string;
    step3Action: string;
    recentActivityTitle: string;
    recentActivityEmpty: string;
    activityWorkspaceCreated: string;
    workspaceOverviewTitle: string;
    workspaceTypeLabel: string;
    workspaceRoleLabel: string;
    workspaceSlugLabel: string;
    workspaceCreatedLabel: string;
    roadmapTitle: string;
    roadmapDesc: string;
  };
  settings: {
    title: string;
    subtitle: string;
    tabs: {
      profile: string;
      security: string;
      preferences: string;
      sessions: string;
    };
    profileCardTitle: string;
    profileCardDesc: string;
    avatarLabel: string;
    avatarHint: string;
    uploadAvatar: string;
    nameLabel: string;
    emailLabel: string;
    jobTitleLabel: string;
    jobTitlePlaceholder: string;
    bioLabel: string;
    bioPlaceholder: string;
    securityCardTitle: string;
    securityCardDesc: string;
    currentPasswordLabel: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    changePasswordButton: string;
    preferencesCardTitle: string;
    preferencesCardDesc: string;
    languageLabel: string;
    languageDesc: string;
    themeLabel: string;
    themeDesc: string;
    sessionsCardTitle: string;
    sessionsCardDesc: string;
    currentSessionTag: string;
    lastActiveLabel: string;
    revokeSession: string;
    revokeConfirmTitle: string;
    revokeConfirmDesc: string;
    unknownDevice: string;
  };
  placeholders: {
    projectsTitle: string;
    projectsDesc: string;
    tasksTitle: string;
    tasksDesc: string;
    reportsTitle: string;
    reportsDesc: string;
    workspaceSettingsTitle: string;
    workspaceSettingsDesc: string;
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  id: idCommon,
  en: enCommon,
};
