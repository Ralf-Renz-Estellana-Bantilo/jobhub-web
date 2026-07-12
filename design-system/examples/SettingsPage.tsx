"use client";

import * as React from "react";
import {
    Avatar,
    Button,
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    CardTitle,
    Field,
    Input,
    Switch,
    Tabs,
    Textarea,
} from "../components";

/**
 * Example — SettingsPage
 *
 * A left rail of section navigation + a form area. Uses <Tabs variant="pill">
 * for a Facebook-ish "chip" feel and standard <Field> composition for forms.
 */

const sections = [
    "Profile",
    "Account",
    "Privacy",
    "Notifications",
    "Security",
    "Billing",
];

export default function SettingsPage() {
    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-6 md:grid-cols-[240px_1fr]">
                <aside>
                    <div className="mb-4 text-h4 font-bold">Settings</div>
                    <nav className="space-y-1">
                        {sections.map((s, i) => (
                            <a
                                key={s}
                                href="#"
                                className={`block flex h-10 items-center rounded-md px-3 text-small font-medium ${
                                    i === 0
                                        ? "bg-primary-100 text-primary-700"
                                        : "text-text-secondary hover:bg-surface-hover"
                                }`}
                            >
                                {s}
                            </a>
                        ))}
                    </nav>
                </aside>

                <main className="space-y-6">
                    <Card padding="lg">
                        <CardHeader>
                            <CardTitle>Profile</CardTitle>
                        </CardHeader>
                        <CardBody className="space-y-6">
                            <div className="flex items-center gap-4">
                                <Avatar name="Ralf Bantilo" size="xl" />
                                <div className="space-x-2">
                                    <Button variant="outline" size="sm">
                                        Upload photo
                                    </Button>
                                    <Button variant="ghost" size="sm">
                                        Remove
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Field label="First name" htmlFor="fn">
                                    <Input id="fn" defaultValue="Ralf" />
                                </Field>
                                <Field label="Last name" htmlFor="ln">
                                    <Input id="ln" defaultValue="Bantilo" />
                                </Field>
                                <Field
                                    label="Username"
                                    htmlFor="un"
                                    helper="Your public @handle."
                                >
                                    <Input
                                        id="un"
                                        defaultValue="ralf"
                                        leftAddon={<span>@</span>}
                                    />
                                </Field>
                                <Field label="Email" htmlFor="em">
                                    <Input
                                        id="em"
                                        type="email"
                                        defaultValue="ralf@bizbloqs.com"
                                    />
                                </Field>
                            </div>

                            <Field
                                label="Bio"
                                htmlFor="bio"
                                helper="Max 280 characters."
                            >
                                <Textarea
                                    id="bio"
                                    placeholder="Tell people about yourself."
                                />
                            </Field>
                        </CardBody>
                        <CardFooter>
                            <Button variant="ghost">Cancel</Button>
                            <Button>Save changes</Button>
                        </CardFooter>
                    </Card>

                    <Card padding="lg">
                        <CardHeader>
                            <CardTitle>Notifications</CardTitle>
                        </CardHeader>
                        <CardBody className="space-y-4">
                            <Switch
                                defaultChecked
                                label="Email notifications"
                                description="Get product updates and mentions."
                            />
                            <Switch
                                label="Push notifications"
                                description="On this device."
                            />
                            <Switch
                                defaultChecked
                                label="Weekly digest"
                                description="A summary of what's changed in your workspaces."
                            />
                        </CardBody>
                    </Card>

                    <Card padding="lg">
                        <CardHeader>
                            <CardTitle>Appearance</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <Tabs defaultValue="system" variant="pill">
                                <Tabs.List>
                                    <Tabs.Trigger value="light">
                                        Light
                                    </Tabs.Trigger>
                                    <Tabs.Trigger value="dark">
                                        Dark
                                    </Tabs.Trigger>
                                    <Tabs.Trigger value="system">
                                        System
                                    </Tabs.Trigger>
                                </Tabs.List>
                            </Tabs>
                        </CardBody>
                    </Card>
                </main>
            </div>
        </div>
    );
}
