import profileData from '../content/profile.json';
import experienceData from '../content/experience.json';
import educationData from '../content/education.json';
import timelineData from '../content/timeline.json';
import skillsData from '../content/skills.json';
import projectsData from '../content/projects.json';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  category: 'farmacia' | 'gestao';
  featured?: boolean;
  highlights: string[];
}

export interface OtherExperienceItem {
  role: string;
  organization: string;
  period: string;
}

export interface UniversitySubModule {
  title: string;
  duration: string;
  date: string;
  objective: string;
}

export interface UniversityCourse {
  title: string;
  period: string;
}

export interface UniversityFormation {
  id: string;
  title: string;
  institution: string;
  location?: string;
  period: string;
  categoryLabel: string;
  subModules?: UniversitySubModule[];
  courses?: UniversityCourse[];
}

export type CertificationCategory =
  | 'farmacia-pedagogia'
  | 'lideranca-linguas'
  | 'digital-fotografia'
  | 'produtividade-saude';

export interface CertificationItem {
  id: string;
  code?: string;
  title: string;
  entity: string;
  duration: string;
  credits?: string;
  date: string;
  category: CertificationCategory;
  objective?: string;
}

export type TimelineCategory = 'experiencia' | 'academica' | 'continua';

export interface VerticalTimelineItem {
  id: string;
  date: string;
  sortYear: number;
  title: string;
  subtitle: string;
  meta?: string;
  category: TimelineCategory;
}

export interface KeyHighlightItem {
  value: string;
  label: string;
}

export interface CertifiedCompetencyArea {
  area: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  image?: string;
  link?: string;
}

const cleanPhoneDigits = (profileData.phone || '').replace(/\s+/g, '');
const cleanPhoneHref = cleanPhoneDigits
  ? cleanPhoneDigits.startsWith('+')
    ? `tel:${cleanPhoneDigits}`
    : `tel:+351${cleanPhoneDigits}`
  : '';

export const PROFILE = {
  fullName: profileData.fullName,
  shortName: profileData.shortName,
  role: profileData.role,
  location: profileData.location,
  birthDate: profileData.birthDate,
  phone: profileData.phone,
  phoneHref: cleanPhoneHref,
  email: profileData.email,
  emailHref: profileData.email ? `mailto:${profileData.email}` : '',
  drivingLicense: profileData.drivingLicense,
  photoUrl: profileData.photoUrl,
  summary: profileData.summary,
  availability: profileData.availability ?? [],
  complementaryHealth: profileData.complementaryHealth ?? [],
};

export const KEY_HIGHLIGHTS: KeyHighlightItem[] = profileData.keyHighlights ?? [];

export const EXPERIENCES: ExperienceItem[] = (experienceData.experiences ?? []) as ExperienceItem[];

export const OTHER_EXPERIENCES: OtherExperienceItem[] = (experienceData.otherExperiences ??
  []) as OtherExperienceItem[];

export const UNIVERSITY_FORMATIONS: UniversityFormation[] =
  (educationData.universityFormations ?? []) as UniversityFormation[];

export const CERTIFICATIONS: CertificationItem[] = (educationData.certifications ??
  []) as CertificationItem[];

export const VERTICAL_TIMELINE: VerticalTimelineItem[] = (timelineData.items ??
  []) as VerticalTimelineItem[];

export const TECHNICAL_SKILLS: string[] = skillsData.technicalSkills ?? [];

export const CERTIFIED_COMPETENCY_AREAS: CertifiedCompetencyArea[] =
  (skillsData.certifiedCompetencyAreas ?? []) as CertifiedCompetencyArea[];

export const PERSONAL_PROFILE: string[] = skillsData.personalProfile ?? [];

export const PROJECTS: ProjectItem[] = (projectsData.items ?? []) as ProjectItem[];
