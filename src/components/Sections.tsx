"use client";

import { PortfolioData, Project, Experience, Award, Activity } from "@/types";
import { Card } from "@/components/Card";
import { Github, Linkedin, Mail, ExternalLink, Calendar, Briefcase, Award as AwardIcon, Users, Code } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AboutSection({ data }: { data: PortfolioData['about'] }) {
    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 200], [1.5, 1]);
    const opacity = useTransform(scrollY, [0, 200], [1, 0.8]);

    return (
        <section id="about" className="w-full flex flex-col items-center relative">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-12 max-w-6xl px-6 z-10 w-full">

                {/* Left Column: Avatar, Name, Social */}
                <div className="flex flex-col items-center text-center shrink-0">
                    {data.avatar && (
                        <motion.div
                            className="mb-12 relative w-48 h-48"
                            style={{ scale, opacity }}
                        >
                            <div className="absolute inset-0 bg-blue-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
                            <img
                                src={data.avatar}
                                alt={data.name}
                                className="relative w-full h-full object-cover rounded-full border-2 border-white/20 shadow-2xl"
                            />
                        </motion.div>
                    )}
                    <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white mb-6 pb-2">
                        {data.name}
                    </h1>

                    <div className="flex gap-4">
                        <a href={data.social.github} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                            <Github className="w-5 h-5 text-white" />
                        </a>
                        <a href={data.social.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                            <Linkedin className="w-5 h-5 text-white" />
                        </a>
                        <a href={data.social.email} className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors">
                            <Mail className="w-5 h-5 text-white" />
                        </a>
                    </div>
                </div>

                {/* Right Column: Bio, Skills, Education */}
                <div className="flex flex-col gap-8 w-full">
                    <Card className="p-6">
                        <p className="text-lg text-slate-300 leading-relaxed">
                            {data.bio}
                        </p>
                    </Card>

                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, index) => (
                            <span key={index} className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 text-sm">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <AwardIcon className="w-6 h-6 text-blue-400" /> Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu, index) => (
                                <Card key={index} className="p-4" delay={0.2}>
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{edu.school}</h3>
                                            <p className="text-blue-300">{edu.degree}</p>
                                        </div>
                                        <div className="text-right mt-2 md:mt-0">
                                            <p className="text-slate-400 text-sm">{edu.date}</p>
                                            <p className="text-green-400 text-sm font-medium">{edu.grade}</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ProjectSection({ data }: { data: Project[] }) {
    return (
        <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center text-white">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((project, index) => (
                    <Card key={project.id} delay={index * 0.1} className="flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <Code className="w-8 h-8 text-blue-400" />
                            <div className="flex gap-2">
                                {project.link && (
                                    <a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
                                        <Github className="w-5 h-5" />
                                    </a>
                                )}
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-white">{project.title}</h3>
                        <p className="text-xs text-blue-300 mb-4">{project.date}</p>
                        <div className="flex-grow">
                            <ul className="list-disc list-inside text-sm text-slate-300 space-y-1 mb-4">
                                {project.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.technologies.map((tech) => (
                                <span key={tech} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}

export function ExperienceSection({ data }: { data: Experience[] }) {
    return (
        <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center text-white">Experience</h2>
            <div className="space-y-6">
                {data.map((exp, index) => (
                    <Card key={exp.id} delay={index * 0.1}>
                        <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                <p className="text-blue-300 flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" /> {exp.company}
                                </p>
                            </div>
                            <p className="text-sm text-slate-400 flex items-center gap-2 mt-2 md:mt-0">
                                <Calendar className="w-4 h-4" /> {exp.date}
                            </p>
                        </div>
                        <ul className="list-disc list-inside text-slate-300 space-y-2">
                            {exp.description.map((desc, i) => (
                                <li key={i}>{desc}</li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>
        </section>
    );
}

export function AwardSection({ data }: { data: Award[] }) {
    return (
        <section id="awards" className="py-20 px-4 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center text-white">Awards</h2>
            <div className="grid gap-6">
                {data.map((award, index) => (
                    <Card key={award.id} delay={index * 0.1}>
                        <div className="flex items-start gap-4">
                            <AwardIcon className="w-8 h-8 text-yellow-500 shrink-0" />
                            <div>
                                <h3 className="text-xl font-bold text-white">{award.title}</h3>
                                <p className="text-blue-300 text-sm">{award.institution} | {award.date}</p>
                                <p className="text-slate-300 mt-2">{award.description}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}

export function ActivitySection({ data }: { data: Activity[] }) {
    return (
        <section id="activities" className="py-20 px-4 max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center text-white">Activities</h2>
            <div className="grid gap-6">
                {data.map((activity, index) => (
                    <Card key={activity.id} delay={index * 0.1}>
                        <div className="flex items-start gap-4">
                            <Users className="w-8 h-8 text-green-400 shrink-0" />
                            <div>
                                <h3 className="text-xl font-bold text-white">{activity.title}</h3>
                                <p className="text-blue-300 text-sm">{activity.organization} | {activity.date}</p>
                                <ul className="list-disc list-inside text-slate-300 space-y-1 mt-2">
                                    {activity.description.map((desc, i) => (
                                        <li key={i}>{desc}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}

export function ContactSection({ data }: { data: PortfolioData['about']['social'] }) {
    // Check for empty or placeholder URLs
    const isPlaceholder = (url: string) => url.includes("example") || url === "#" || url === "";

    return (
        <section id="contact" className="py-20 px-4 max-w-2xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-8 text-white">Contact</h2>
            <Card>
                <p className="text-slate-300 mb-8">
                    Feel free to reach out for collaborations or just a friendly hello.
                </p>
                <div className="flex flex-col gap-4">
                    <a href={data.email} className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white border border-white/5">
                        <Mail className="w-5 h-5" />
                        Send me an email
                        {isPlaceholder(data.email) && <span className="text-xs text-red-400 ml-2">(Update URL)</span>}
                    </a>
                    <div className="flex gap-4 justify-center">
                        <a href={data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white border border-white/5 flex-1 justify-center">
                            <Github className="w-5 h-5" /> GitHub
                            {isPlaceholder(data.github) && <span className="text-xs text-red-400 ml-2">(Update URL)</span>}
                        </a>
                        <a href={data.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white border border-white/5 flex-1 justify-center">
                            <Linkedin className="w-5 h-5" /> LinkedIn
                            {isPlaceholder(data.linkedin) && <span className="text-xs text-red-400 ml-2">(Update URL)</span>}
                        </a>
                    </div>
                </div>
            </Card>
        </section>
    );
}
