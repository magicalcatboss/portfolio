export interface Education {
    school: string;
    degree: string;
    date: string;
    grade: string;
}

export interface Social {
    github: string;
    linkedin: string;
    email: string;
}

export interface About {
    name: string;
    avatar?: string;
    bio: string;
    skills: string[];
    education: Education[];
    social: Social;
}

export interface Project {
    id: string;
    title: string;
    description: string[];
    technologies: string[];
    link: string;
    date: string;
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    date: string;
    description: string[];
}

export interface Award {
    id: string;
    title: string;
    institution: string;
    date: string;
    description: string;
}

export interface Activity {
    id: string;
    title: string;
    organization: string;
    date: string;
    description: string[];
}

export interface PortfolioData {
    about: About;
    projects: Project[];
    experience: Experience[];
    awards: Award[];
    activities: Activity[];
}
