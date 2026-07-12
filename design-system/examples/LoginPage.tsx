"use client";

import * as React from "react";
import { Button, Card, Checkbox, Field, Input } from "../components";

/**
 * Example — LoginPage
 *
 * Auth pattern with brand column + form card. Fully token-driven.
 */

export default function LoginPage() {
    const [showPw, setShowPw] = React.useState(false);
    return (
        <div className="flex min-h-screen flex-col bg-background md:flex-row">
            {/* Brand column */}
            <section className="flex flex-col justify-center bg-primary-500 p-8 text-text-inverse md:flex-1 md:p-16">
                <div className="max-w-md">
                    <div className="mb-4 text-h1 font-bold">Meridian</div>
                    <p className="text-body-lg opacity-90">
                        The design system for products that need to feel human,
                        but scale like infrastructure.
                    </p>
                    <ul className="mt-6 space-y-2 text-body">
                        {[
                            "Fast, accessible defaults",
                            "Tokens you can share with Figma",
                            "Dark mode from day one",
                        ].map((item) => (
                            <li key={item} className="flex items-center gap-2">
                                <span
                                    aria-hidden
                                    className="h-1.5 w-1.5 rounded-full bg-text-inverse"
                                />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Form column */}
            <section className="flex items-center justify-center p-6 md:flex-1">
                <Card className="w-full max-w-sm" padding="lg">
                    <h1 className="text-h3 font-bold text-text-primary">
                        Welcome back
                    </h1>
                    <p className="mb-6 mt-1 text-small text-text-secondary">
                        Log in to continue to Meridian.
                    </p>

                    <form
                        className="space-y-4"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <Field label="Email" htmlFor="email" required>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@company.com"
                                autoComplete="email"
                            />
                        </Field>

                        <Field label="Password" htmlFor="pw" required>
                            <Input
                                id="pw"
                                type={showPw ? "text" : "password"}
                                placeholder="••••••••"
                                autoComplete="current-password"
                                rightAddon={
                                    <button
                                        type="button"
                                        onClick={() => setShowPw((v) => !v)}
                                        className="pointer-events-auto text-caption font-medium text-primary-500"
                                    >
                                        {showPw ? "Hide" : "Show"}
                                    </button>
                                }
                            />
                        </Field>

                        <div className="flex items-center justify-between">
                            <Checkbox label="Remember me" defaultChecked />
                            <a
                                href="#"
                                className="text-small font-medium text-primary-500 hover:underline"
                            >
                                Forgot password?
                            </a>
                        </div>

                        <Button type="submit" fullWidth>
                            Sign in
                        </Button>

                        <div className="relative py-3">
                            <div className="absolute inset-x-0 top-1/2 h-px bg-divider" />
                            <div className="relative text-center text-caption text-text-secondary">
                                <span className="bg-surface px-2">OR</span>
                            </div>
                        </div>

                        <Button variant="outline" fullWidth type="button">
                            Continue with Google
                        </Button>
                        <Button variant="outline" fullWidth type="button">
                            Continue with GitHub
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-small text-text-secondary">
                        New to Meridian?{" "}
                        <a
                            href="#"
                            className="font-medium text-primary-500 hover:underline"
                        >
                            Create an account
                        </a>
                    </p>
                </Card>
            </section>
        </div>
    );
}
