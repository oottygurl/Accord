"use client"

import { motion } from "framer-motion"
import { Activity, ShieldCheck, AlertCircle, FileText, CheckCircle2 } from "lucide-react"

export const ComplianceDashboard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="mt-20 relative max-w-5xl mx-auto w-full group"
        >
            {/* Decorative Glows */}
            <div className="absolute -inset-4 bg-primary/5 blur-[80px] rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-primary/10 blur-[100px] opacity-50" />

            {/* Main Dashboard Window */}
            <div className="relative bg-white/70 backdrop-blur-2xl border border-zinc-200/50 rounded-[32px] shadow-[0_32px_128px_rgba(0,0,0,0.08)] overflow-hidden">
                {/* Simple Browser Bar */}
                <div className="h-10 border-b border-zinc-200/30 bg-zinc-50/50 flex items-center px-6 gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                </div>

                <div className="p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* Left Column: Score & Status */}
                        <div className="md:col-span-4 space-y-8">
                            <div className="space-y-2">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">Security Posture</span>
                                <div className="flex items-end gap-3">
                                    <span className="text-6xl font-semibold tracking-tighter text-zinc-900">84.2</span>
                                    <span className="text-xl font-medium text-zinc-400 mb-1.5">%</span>
                                    <div className="mb-2 px-2 py-0.5 bg-green-50 text-green-600 rounded-md text-[11px] font-bold flex items-center gap-1 border border-green-100">
                                        <Activity className="w-3 h-3" /> +12%
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <DashboardStatusItem label="EU AI Act" status="Monitoring" level={88} color="bg-orange-500" />
                                <DashboardStatusItem label="ISO 42001" status="Ready" level={100} color="bg-green-500" />
                                <DashboardStatusItem label="NIST AI RMF" status="Scanning" level={45} color="bg-blue-500" />
                            </div>
                        </div>

                        {/* Middle Column: Activity Chart Preview */}
                        <div className="md:col-span-1 border-r border-zinc-100 hidden md:block" />

                        {/* Right Column: Evidence Feed */}
                        <div className="md:col-span-7 space-y-6">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-semibold text-zinc-900">Live Compliance Stream</h4>
                                <span className="text-[10px] text-zinc-400 font-mono">ENCRYPTED END-TO-END</span>
                            </div>

                            <div className="space-y-3">
                                <FeedItem
                                    icon={<ShieldCheck className="w-4 h-4 text-primary" />}
                                    title="Model card generated"
                                    details="Llama-3-70b identified in Repo-A"
                                    time="2m ago"
                                />
                                <FeedItem
                                    icon={<AlertCircle className="w-4 h-4 text-orange-500" />}
                                    title="Policy mismatch detected"
                                    details="NIST control 1.2 violation in API-Gateway"
                                    time="15m ago"
                                />
                                <FeedItem
                                    icon={<FileText className="w-4 h-4 text-blue-500" />}
                                    title="Evidence mapped"
                                    details="ISO Clause 7.2 linked to S3-Bucket-92"
                                    time="45m ago"
                                />
                                <FeedItem
                                    icon={<CheckCircle2 className="w-4 h-4 text-green-500" />}
                                    title="Scan complete"
                                    details="0 critical vulnerabilities found in Agent-Cluster"
                                    time="1h ago"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

const DashboardStatusItem = ({ label, status, level, color }: { label: string, status: string, level: number, color: string }) => (
    <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[12px]">
            <span className="text-zinc-500 font-medium">{label}</span>
            <span className="text-zinc-400 text-[10px]">{status}</span>
        </div>
        <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full ${color}`}
            />
        </div>
    </div>
)

const FeedItem = ({ icon, title, details, time }: { icon: React.ReactNode, title: string, details: string, time: string }) => (
    <motion.div
        whileHover={{ x: 5 }}
        className="p-4 bg-zinc-50/50 border border-zinc-100 rounded-2xl flex items-start gap-4 transition-colors hover:bg-white hover:shadow-sm"
    >
        <div className="mt-0.5">{icon}</div>
        <div className="flex-1 space-y-0.5">
            <div className="flex justify-between items-center">
                <span className="text-[13px] font-semibold text-zinc-900 leading-none">{title}</span>
                <span className="text-[10px] text-zinc-400 font-medium tracking-tight uppercase">{time}</span>
            </div>
            <p className="text-[12px] text-zinc-500 leading-snug">{details}</p>
        </div>
    </motion.div>
)
