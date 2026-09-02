// Weekly Job Vacancies Data Store & Utilities

export const initialWeeklyJobs = [
  {
    id: "job-001",
    title: "Senior Data Analyst / BI Specialist",
    category: "Data & Analytics",
    location: "Bangalore (Hybrid)",
    experience: "3-5 Years",
    salary: "₹12 - ₹18 LPA",
    openings: 3,
    skills: ["SQL", "Power BI", "Python", "Tableau", "ETL Pipelines"],
    description: "Leading fintech client looking for an experienced Data Analyst to design automated KPI dashboards, handle SQL querying, and deliver strategic business insights.",
    postedDate: "2026-09-01",
    urgent: true
  },
  {
    id: "job-002",
    title: "Frontend Developer (React / Next.js)",
    category: "IT & Software",
    location: "Remote / Hyderabad",
    experience: "1-3 Years",
    salary: "₹7 - ₹11 LPA",
    openings: 5,
    skills: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
    description: "Fast-growing SaaS startup hiring Frontend Developers for modern responsive web application development. Excellent growth prospects.",
    postedDate: "2026-09-02",
    urgent: true
  },
  {
    id: "job-003",
    title: "HR Talent Acquisition Executive",
    category: "HR & Operations",
    location: "Bangalore (On-site)",
    experience: "0-2 Years (Freshers Welcome)",
    salary: "₹3.5 - ₹5.5 LPA",
    openings: 2,
    skills: ["Naukri portal", "LinkedIn Recruiter", "Candidate Screening", "Interview Scheduling"],
    description: "Global consultancy looking for proactive HR recruiters to handle end-to-end recruitment for IT and non-IT clients.",
    postedDate: "2026-09-01",
    urgent: false
  },
  {
    id: "job-004",
    title: "Digital Marketing Specialist (SEO & PPC)",
    category: "Marketing & Sales",
    location: "Mumbai / Remote",
    experience: "2-4 Years",
    salary: "₹6 - ₹9 LPA",
    openings: 2,
    skills: ["Google Ads", "Meta Ads", "SEO Strategy", "Google Analytics 4"],
    description: "Manage paid performance marketing campaigns and organic SEO growth for international e-commerce accounts.",
    postedDate: "2026-09-02",
    urgent: false
  },
  {
    id: "job-005",
    title: "Financial Analyst & Account Executive",
    category: "Finance & Accounts",
    location: "Gurgaon / Noida",
    experience: "2-5 Years",
    salary: "₹8 - ₹12 LPA",
    openings: 4,
    skills: ["Financial Modeling", "Excel Advanced", "Tally ERP", "Taxation", "Reporting"],
    description: "Multinational MNC seeking financial analysts for financial forecasting, budgeting, internal auditing, and client billing.",
    postedDate: "2026-08-31",
    urgent: false
  },
  {
    id: "job-006",
    title: "Business Development Executive (B2B Sales)",
    category: "Marketing & Sales",
    location: "Bangalore / Chennai",
    experience: "1-3 Years",
    salary: "₹5 - ₹8 LPA + High Incentives",
    openings: 6,
    skills: ["B2B Outreach", "Cold Calling", "Client Presentation", "CRM Management"],
    description: "Corporate solutions firm expanding its sales team to drive client acquisition across South India region.",
    postedDate: "2026-09-02",
    urgent: true
  }
];

export const jobCategories = [
  "All",
  "IT & Software",
  "Data & Analytics",
  "Marketing & Sales",
  "HR & Operations",
  "Finance & Accounts"
];

const LOCAL_STORAGE_KEY = "gcc_weekly_jobs_v1";
const LOCAL_STORAGE_META_KEY = "gcc_weekly_jobs_meta_v1";

export const getSavedJobs = () => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Failed to load saved jobs from localStorage", e);
  }
  return initialWeeklyJobs;
};

export const saveJobsToStorage = (jobs) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(jobs));
  } catch (e) {
    console.error("Failed to save jobs to localStorage", e);
  }
};

export const getSavedWeekInfo = () => {
  try {
    const meta = localStorage.getItem(LOCAL_STORAGE_META_KEY);
    if (meta) {
      return JSON.parse(meta);
    }
  } catch (e) {
    console.error("Failed to load week meta", e);
  }
  return {
    weekLabel: "Week of Sept 02 - Sept 09, 2026",
    updatedDate: "Updated 1 day ago"
  };
};

export const saveWeekInfoToStorage = (metaInfo) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_META_KEY, JSON.stringify(metaInfo));
  } catch (e) {
    console.error("Failed to save week meta", e);
  }
};
