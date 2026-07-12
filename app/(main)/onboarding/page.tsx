"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Badge, Button, Card } from "@/design-system/components";
import { cn } from "@/lib/utils";
import { IconChevronRight, IconX, IconPlus } from "@tabler/icons-react";

const STEPS = [
    { id: 1, title: "Tell us your ideal fit", subtitle: "Job Preferences" },
    { id: 2, title: "What's your experience?", subtitle: "Experience Level" },
    { id: 3, title: "Where do you want to work?", subtitle: "Work Setup" },
    { id: 4, title: "Salary expectations", subtitle: "Compensation" },
];

const SUGGESTED_TITLES = [
    "Frontend Developer",
    "React Developer",
    "UI Engineer",
    "Software Engineer",
    "Full Stack Developer",
    "TypeScript Developer",
];
const SKILL_OPTIONS = [
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Angular",
    "Vue",
    "Tailwind CSS",
    "GraphQL",
    "Docker",
    "AWS",
    "Python",
    "Go",
];
const EXPERIENCE_OPTIONS = [
    "Entry",
    "Junior",
    "Mid",
    "Senior",
    "Lead",
    "Principal",
];
const WORK_SETUP_OPTIONS = ["Remote", "Hybrid", "Onsite"];

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [titles, setTitles] = useState<string[]>([]);
    const [skills, setSkills] = useState<string[]>([
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
    ]);
    const [experience, setExperience] = useState<string[]>([]);
    const [workSetup, setWorkSetup] = useState<string[]>([]);
    const [salary, setSalary] = useState([80000, 180000]);

    const toggleItem = <T extends string>(
        list: T[],
        setList: (v: T[]) => void,
        item: T,
    ) => {
        setList(
            list.includes(item)
                ? list.filter((i) => i !== item)
                : [...list, item],
        );
    };

    const handleComplete = () => {
        router.push("/home");
    };

    return (
        <div className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-6">
            <div className="mb-6 flex items-center justify-between">
                <span className="text-caption font-medium text-text-secondary">
                    STEP {step} OF {STEPS.length}
                </span>
                <span className="text-caption font-semibold text-primary-500">
                    {STEPS[step - 1].subtitle}
                </span>
            </div>
            <div className="mb-8 h-1 w-full rounded-full bg-surface-alt">
                <div
                    className="h-full rounded-full bg-primary-500 transition-all"
                    style={{ width: `${(step / STEPS.length) * 100}%` }}
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex-1 space-y-6"
                >
                    <h1 className="text-h2 font-bold text-text-primary">
                        {STEPS[step - 1].title}
                    </h1>
                    <p className="text-small text-text-secondary">
                        We&apos;ll use these preferences to filter the best
                        matches from over 50k+ daily listings.
                    </p>

                    {step === 1 && (
                        <>
                            <Card padding="md" className="space-y-3">
                                <p className="text-caption font-semibold uppercase tracking-wider text-text-secondary">
                                    Preferred Job Titles
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {titles.map((t) => (
                                        <Badge
                                            key={t}
                                            variant="info"
                                            className="cursor-pointer gap-1 pr-1.5"
                                            onClick={() =>
                                                setTitles(
                                                    titles.filter(
                                                        (x) => x !== t,
                                                    ),
                                                )
                                            }
                                        >
                                            {t}
                                            <IconX className="h-3 w-3" />
                                        </Badge>
                                    ))}
                                    <button className="flex items-center gap-1 rounded-full border border-dashed border-divider px-3 py-1 text-caption text-text-secondary transition-colors hover:border-primary-500 hover:text-primary-500">
                                        <IconPlus className="h-3 w-3" />
                                        Add Title
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {SUGGESTED_TITLES.filter(
                                        (t) => !titles.includes(t),
                                    ).map((t) => (
                                        <button
                                            key={t}
                                            onClick={() =>
                                                setTitles([...titles, t])
                                            }
                                            className="rounded-full border border-divider px-3 py-1 text-caption text-text-secondary transition-colors hover:border-primary-500 hover:text-primary-500"
                                        >
                                            + {t}
                                        </button>
                                    ))}
                                </div>
                            </Card>

                            <Card padding="md" className="space-y-3">
                                <p className="text-caption font-semibold uppercase tracking-wider text-text-secondary">
                                    Top Skills
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {SKILL_OPTIONS.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() =>
                                                toggleItem(skills, setSkills, s)
                                            }
                                            className={cn(
                                                "rounded-full border px-3 py-1 text-caption font-medium transition-all",
                                                skills.includes(s)
                                                    ? "border-primary-500 bg-primary-100 text-primary-700"
                                                    : "border-divider text-text-secondary hover:border-primary-500 hover:text-primary-500",
                                            )}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </Card>
                        </>
                    )}

                    {step === 2 && (
                        <div className="space-y-2">
                            {EXPERIENCE_OPTIONS.map((e) => (
                                <button
                                    key={e}
                                    onClick={() =>
                                        toggleItem(experience, setExperience, e)
                                    }
                                    className={cn(
                                        "flex w-full items-center justify-between rounded-md border p-4 text-body font-medium transition-all",
                                        experience.includes(e)
                                            ? "border-primary-500 bg-primary-100 text-primary-700"
                                            : "border-divider bg-surface text-text-primary hover:border-primary-500/50",
                                    )}
                                >
                                    {e}
                                    {experience.includes(e) && <span>✓</span>}
                                </button>
                            ))}
                        </div>
                    )}

                    {step === 3 && (
                        <div className="grid grid-cols-3 gap-3">
                            {WORK_SETUP_OPTIONS.map((w) => (
                                <button
                                    key={w}
                                    onClick={() =>
                                        toggleItem(workSetup, setWorkSetup, w)
                                    }
                                    className={cn(
                                        "flex flex-col items-center gap-2 rounded-lg border p-4 text-body font-medium transition-all",
                                        workSetup.includes(w)
                                            ? "border-primary-500 bg-primary-100 text-primary-700"
                                            : "border-divider bg-surface text-text-primary hover:border-primary-500/50",
                                    )}
                                >
                                    <span className="text-h3">
                                        {w === "Remote"
                                            ? "🏠"
                                            : w === "Hybrid"
                                              ? "🏙"
                                              : "🏢"}
                                    </span>
                                    {w}
                                </button>
                            ))}
                        </div>
                    )}

                    {step === 4 && (
                        <Card padding="lg" className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-caption font-semibold uppercase tracking-wider text-text-secondary">
                                    Expected Annual Salary
                                </p>
                                <p className="font-bold text-text-primary">
                                    ${Math.round(salary[0] / 1000)}k — $
                                    {Math.round(salary[1] / 1000)}k
                                </p>
                            </div>
                            <input
                                type="range"
                                min={40000}
                                max={300000}
                                step={10000}
                                value={salary[1]}
                                onChange={(e) =>
                                    setSalary([
                                        salary[0],
                                        Number(e.target.value),
                                    ])
                                }
                                className="w-full accent-primary-500"
                            />
                            <div className="flex items-center justify-between text-caption text-text-secondary">
                                <span>$40k</span>
                                <span>$300k+</span>
                            </div>
                        </Card>
                    )}
                </motion.div>
            </AnimatePresence>

            <div className="mt-8 space-y-3">
                <Button
                    fullWidth
                    size="lg"
                    rightIcon={<IconChevronRight className="h-4 w-4" />}
                    onClick={() =>
                        step < STEPS.length
                            ? setStep(step + 1)
                            : handleComplete()
                    }
                >
                    {step < STEPS.length ? "Continue" : "Get Started"}
                </Button>
                <p className="text-center text-caption text-text-secondary">
                    You can always change these later in{" "}
                    <a
                        href="/settings"
                        className="text-primary-500 hover:underline"
                    >
                        Settings
                    </a>
                </p>
            </div>
        </div>
    );
}
