export type Track =
  | "People / HR Analytics"
  | "HR-Tech / Product"
  | "Founder's Office / BizOps"
  | "Data Analyst / BI"
  | "Other";

export type Fit = "High" | "Medium" | "Low" | "Unrated";
export type Mode = "Remote" | "Hybrid" | "Onsite" | "Unknown";
export type Seniority = "Entry" | "Junior" | "Associate" | "Analyst" | "Stretch (Senior)" | "Unknown";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  mode: Mode;
  track: Track;
  fit: Fit;
  seniority: Seniority;
  url?: string;
  postedDate?: string;
  notes?: string;
  addedAt: string;
}

export type TrackerStatus = "wishlist" | "applied" | "interviewing" | "offer" | "rejected";

export interface TrackerEntry {
  id: string;
  jobId?: string;
  company: string;
  role: string;
  status: TrackerStatus;
  appliedDate?: string;
  source?: string;
  notes?: string;
  updatedAt: string;
}

export interface ProfileLinks {
  github: string;
  linkedin: string;
  portfolio: string;
  medium: string;
  notion: string;
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  status: string;
  links: ProfileLinks;
  tracks: string[];
  targetLocations: string[];
  targetSeniority: string;
  skills: string;
  dealbreakers: string;
}

export const DEFAULT_PROFILE: Profile = {
  name: "Prathikkshaa R",
  headline: "Analytics Engineer · AI-Native Builder · People & Product Analytics · B2B SaaS",
  location: "Coimbatore, Tamil Nadu, India",
  status: "Fresh graduate, actively job-seeking, available immediately",
  links: {
    github: "https://github.com/Prathikkshaa",
    linkedin: "https://www.linkedin.com/in/prathikkshaapr/",
    portfolio: "https://portfolio-ten-sable-16.vercel.app/",
    medium: "https://medium.com/@Prathikkshaa",
    notion: "https://app.notion.com/p/Prathikkshaa-Rameshkumar-cbe0080cfdb0833c99e901bae99a6893",
  },
  tracks: [
    "People / HR Analytics",
    "HR-Tech / Product",
    "Founder's Office / BizOps",
    "Data Analyst / BI",
  ],
  targetLocations: ["Coimbatore", "Chennai", "Bengaluru", "Remote"],
  targetSeniority: "Entry / Junior / Associate / Analyst (not senior)",
  skills:
    "Python, SQL, Power BI (advanced DAX), scikit-learn, XGBoost, SHAP, survival analysis, N8N, Power Automate, Claude Code",
  dealbreakers: "No hard location constraint. Never fabricate skills/experience/metrics.",
};
