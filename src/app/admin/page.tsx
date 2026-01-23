"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PortfolioData, Project, Experience, Award, Activity } from "@/types";
import { Card } from "@/components/Card";
import { Plus, Trash2, Save, LogOut } from "lucide-react";

type Section = 'projects' | 'experience' | 'awards' | 'activities';

export default function AdminDashboard() {
    const router = useRouter();
    const [data, setData] = useState<PortfolioData | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<Section>('projects');
    const [password, setPassword] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
            return;
        }
        setPassword(token);
        fetchData();
    }, [router]);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/portfolio');
            if (!res.ok) throw new Error("Failed to fetch");
            const json = await res.json();
            setData(json);
        } catch (error) {
            console.error(error);
            alert("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    const saveData = async (newData: PortfolioData) => {
        try {
            const res = await fetch('/api/portfolio', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${password}`
                },
                body: JSON.stringify(newData)
            });
            if (!res.ok) throw new Error("Unauthorized or Failed");
            setData(newData);
            alert("Saved successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to save. Check your password.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        router.push("/");
    };

    if (loading || !data) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="min-h-screen p-8 pb-32">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <button onClick={() => router.push('/')} className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors">
                            View Site
                        </button>
                        <button onClick={handleLogout} className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 transition-colors flex items-center gap-2">
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                    {(['projects', 'experience', 'awards', 'activities'] as Section[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${activeTab === tab
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                                    : "bg-white/5 text-slate-400 hover:text-white"
                                }`}
                        >
                            <span className="capitalize">{tab}</span>
                        </button>
                    ))}
                </div>

                {/* Content Editor */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center text-white">
                        <h2 className="text-xl font-bold capitalize">{activeTab} List</h2>
                        <button
                            onClick={() => {
                                const newItem = createEmptyItem(activeTab);
                                const newData = { ...data, [activeTab]: [newItem, ...data[activeTab as keyof PortfolioData] as any[]] };
                                setData(newData as PortfolioData);
                            }}
                            className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add New
                        </button>
                    </div>

                    {(data[activeTab] as any[]).map((item, index) => (
                        <EditorCard
                            key={item.id || index}
                            item={item}
                            type={activeTab}
                            onChange={(updatedItem) => {
                                const newList = [...(data[activeTab] as any[])];
                                newList[index] = updatedItem;
                                setData({ ...data, [activeTab]: newList });
                            }}
                            onDelete={() => {
                                if (!confirm("Are you sure?")) return;
                                const newList = (data[activeTab] as any[]).filter((_, i) => i !== index);
                                setData({ ...data, [activeTab]: newList });
                            }}
                        />
                    ))}

                    <div className="fixed bottom-8 right-8">
                        <button
                            onClick={() => saveData(data)}
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full shadow-xl shadow-blue-600/30 flex items-center gap-3 transition-transform hover:scale-105"
                        >
                            <Save className="w-5 h-5" /> Save All Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function createEmptyItem(type: Section) {
    const id = Date.now().toString();
    const common = { id, date: new Date().getFullYear().toString(), description: ["New description"] };
    if (type === 'projects') return { ...common, title: "New Project", technologies: ["React"], link: "" };
    if (type === 'experience') return { ...common, role: "New Role", company: "Company" };
    if (type === 'awards') return { ...common, title: "New Award", institution: "Institution", description: "Details" }; // Award has string desc
    if (type === 'activities') return { ...common, title: "New Activity", organization: "Org", description: "Details" };
    return {};
}

function EditorCard({ item, type, onChange, onDelete }: { item: any, type: Section, onChange: (i: any) => void, onDelete: () => void }) {
    // Helper to update fields
    const update = (field: string, value: any) => onChange({ ...item, [field]: value });

    return (
        <Card className="p-6 relative group">
            <button onClick={onDelete} className="absolute top-4 right-4 p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors">
                <Trash2 className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-10">
                {type === 'projects' && (
                    <>
                        <Input label="Title" value={item.title} onChange={v => update('title', v)} />
                        <Input label="Date" value={item.date} onChange={v => update('date', v)} />
                        <Input label="Link" value={item.link} onChange={v => update('link', v)} />
                        <Input label="Technologies (comma sep)" value={item.technologies.join(', ')} onChange={v => update('technologies', v.split(',').map((s: string) => s.trim()))} />
                    </>
                )}
                {type === 'experience' && (
                    <>
                        <Input label="Role" value={item.role} onChange={v => update('role', v)} />
                        <Input label="Company" value={item.company} onChange={v => update('company', v)} />
                        <Input label="Date" value={item.date} onChange={v => update('date', v)} />
                    </>
                )}
                {(type === 'awards' || type === 'activities') && (
                    <>
                        <Input label="Title" value={item.title} onChange={v => update('title', v)} />
                        <Input label={type === 'awards' ? 'Institution' : 'Organization'} value={type === 'awards' ? item.institution : item.organization} onChange={v => update(type === 'awards' ? 'institution' : 'organization', v)} />
                        <Input label="Date" value={item.date} onChange={v => update('date', v)} />
                    </>
                )}
            </div>

            <div className="mt-4">
                <label className="block text-xs font-medium text-slate-500 mb-1">Description {Array.isArray(item.description) ? "(One per line)" : ""}</label>
                {Array.isArray(item.description) ? (
                    <textarea
                        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:border-blue-500 focus:outline-none min-h-[100px]"
                        value={item.description.join('\n')}
                        onChange={(e) => update('description', e.target.value.split('\n'))}
                    />
                ) : (
                    <textarea
                        className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:border-blue-500 focus:outline-none min-h-[80px]"
                        value={item.description}
                        onChange={(e) => update('description', e.target.value)}
                    />
                )}
            </div>
        </Card>
    )
}

function Input({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
    return (
        <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-2 rounded bg-white/5 border border-white/10 text-white text-sm focus:border-blue-500 focus:outline-none"
            />
        </div>
    )
}
