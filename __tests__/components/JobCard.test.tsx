import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { JobCard } from "@/components/jobs/JobCard";
import type { Job } from "@/types";

// Mock framer-motion to avoid animation issues in tests
vi.mock("framer-motion", () => ({
    motion: {
        div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
            <div {...props}>{children}</div>
        ),
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("next/image", () => ({
    default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={alt} {...props} />
    ),
}));

const mockJob: Job = {
    id: "test_001",
    externalId: "ext_001",
    provider: "indeed",
    title: "Senior Frontend Engineer",
    company: "Vercel",
    companyLogo: "https://logo.clearbit.com/vercel.com",
    location: "Remote, US",
    workSetup: "Remote",
    employmentType: "Full-Time",
    experienceLevel: "Senior",
    description: "Build amazing web experiences",
    skills: ["React", "TypeScript", "Next.js"],
    tags: ["frontend", "remote"],
    url: "https://vercel.com/careers",
    postedDate: new Date(),
    isActive: true,
    salaryMin: 160000,
    salaryMax: 220000,
    currency: "USD",
    matchScore: 92,
};

describe("JobCard", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders job title and company", () => {
        render(<JobCard job={mockJob} />);
        expect(screen.getByText("Senior Frontend Engineer")).toBeTruthy();
        expect(screen.getByText("Vercel")).toBeTruthy();
    });

    it("displays match score", () => {
        render(<JobCard job={mockJob} />);
        expect(screen.getByText(/92% Match/)).toBeTruthy();
    });

    it("shows Remote badge for remote jobs", () => {
        render(<JobCard job={mockJob} />);
        expect(screen.getByText("Remote")).toBeTruthy();
    });

    it("opens job URL in new tab on click", () => {
        const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
        render(<JobCard job={mockJob} />);
        fireEvent.click(screen.getByRole("article"));
        expect(openSpy).toHaveBeenCalledWith(
            mockJob.url,
            "_blank",
            "noopener,noreferrer",
        );
    });

    it("does not display description text (opens URL instead)", () => {
        render(<JobCard job={mockJob} />);
        // Description should never be shown in the card — only opens URL
        expect(screen.queryByText("Build amazing web experiences")).toBeNull();
    });
});
