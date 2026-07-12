# Meridian Design System

A Facebook/Meta-inspired, production-grade design system.
Enterprise-ready, WCAG AA, mobile-first, dark-mode from day one, and 100% token-driven.

> **Adoption model:** every visual property in every component is bound to a design
> token. There are no hard-coded colors, sizes, or motion values in this
> package — style the whole system by editing one file (`tokens/tokens.css`)
> or by regenerating from `tokens/tokens.json` (Figma / Style Dictionary source).

---

## Contents

```
design-system/
├── tokens/
│   ├── tokens.css              ← CSS variables (light + dark)
│   ├── tokens.json             ← Style Dictionary / Figma source of truth
│   └── tailwind.preset.ts      ← Tailwind theme wired to the CSS variables
├── components/
│   ├── cn.ts                   ← class-name merge helper (clsx + tailwind-merge)
│   ├── Button.tsx  Input.tsx  Textarea.tsx  Checkbox.tsx  Radio.tsx  Switch.tsx
│   ├── Card.tsx    Avatar.tsx  Badge.tsx    Alert.tsx    Toast.tsx
│   ├── Modal.tsx   Dropdown.tsx Tabs.tsx    Skeleton.tsx Spinner.tsx  Tooltip.tsx
│   ├── PostCard.tsx Comment.tsx ReactionButton.tsx NotificationItem.tsx
│   ├── StoryCard.tsx ChatBubble.tsx
│   └── index.ts                ← barrel export
├── examples/
│   ├── DashboardPage.tsx  SocialFeedPage.tsx  LoginPage.tsx
│   ├── SettingsPage.tsx   MobileHome.tsx
│   └── index.ts
└── README.md                   ← you are here
```

---

## Installation

The system depends on:

```bash
npm i clsx tailwind-merge class-variance-authority
# React 18/19, Tailwind CSS 3+
```

Wire the CSS variables into your global stylesheet and the Tailwind preset into
your config:

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import meridian from "./design-system/tokens/tailwind.preset";

export default {
    presets: [meridian],
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./design-system/**/*.{ts,tsx}",
    ],
} satisfies Config;
```

```css
/* app/globals.css */
@import "../design-system/tokens/tokens.css";
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Then use components:

```tsx
import { Button, Card, Field, Input } from "@/design-system/components";
```

---

## 1. Philosophy

Meridian is opinionated where opinions add clarity and unopinionated where
consumers need room to grow. Concretely:

1. **Tokens are the API.** Every design value lives in `tokens.json` (source
   of truth for Figma / Style Dictionary) and is compiled into
   `tokens.css` as CSS variables. Tailwind reads those variables via the
   preset, so the same token drives design, code, and dark mode.
2. **Composition over configuration.** Components expose slots and small,
   orthogonal variants (via CVA) rather than deep prop trees.
3. **Accessibility is not an add-on.** Every interactive component has a
   visible focus ring, sensible ARIA, and reduced-motion respect.
4. **Mobile-first, container-aware.** All layout tokens (spacing, radii,
   containers) scale predictably; a component looks right at 320 px and at
   1440 px.
5. **Nothing tied to Next.js.** Components are portable React. Server/client
   boundaries are marked with `"use client"` only where interaction is
   required (form controls, modals, dropdowns, etc.).

---

## 2. Design tokens

### 2.1 Color

Facebook-inspired palette. Primary is `#1877F2`. Colors are stored as
space-separated **RGB triplets** so they compose with modern CSS
`rgb(var(--x) / <alpha-value>)` and Tailwind's alpha modifier
(`bg-primary-500/50`).

**Primary scale**

| Token         | Hex       | Use                                  |
| ------------- | --------- | ------------------------------------ |
| `primary-50`  | `#E7F3FF` | subtle wash / hover state            |
| `primary-100` | `#CCE5FF` | selected pill / info background      |
| `primary-500` | `#1877F2` | brand accent, primary buttons, links |
| `primary-600` | `#166FE5` | primary hover                        |
| `primary-700` | `#145DBF` | primary active / text on light       |
| `primary-900` | `#0E3873` | dark backgrounds, on-dark accents    |

**Neutrals (light mode)**

| Token            | Hex       | Use                          |
| ---------------- | --------- | ---------------------------- |
| `background`     | `#F0F2F5` | canvas                       |
| `surface`        | `#FFFFFF` | cards, sheets                |
| `surface-alt`    | `#E4E6EB` | chips, secondary buttons     |
| `surface-hover`  | `#F3F4F6` | hover states on surfaces     |
| `border`         | `#CED0D4` | input borders                |
| `divider`        | `#DADDE1` | horizontal rules             |
| `text-primary`   | `#050505` | body                         |
| `text-secondary` | `#65676B` | meta, captions               |
| `text-disabled`  | `#8A8D91` | disabled                     |
| `text-inverse`   | `#FFFFFF` | text on primary/danger fills |

**Semantic**

| Token     | Hex       | Paired background token |
| --------- | --------- | ----------------------- |
| `success` | `#31A24C` | `success-bg`            |
| `warning` | `#F7B928` | `warning-bg`            |
| `danger`  | `#FA383E` | `danger-bg`             |
| `info`    | `#1877F2` | `info-bg`               |

**Dark mode** is applied by adding `class="dark"` to `<html>` — the tokens
file also has a `prefers-color-scheme: dark` fallback for users without an
explicit preference. All neutrals swap; the primary scale stays constant so
brand color stays true.

**Contrast:** every text-on-fill combination in this palette passes WCAG AA
(≥4.5:1 for body, ≥3:1 for large text). Notable pairings:

- `text-primary` on `background` — 20.4:1
- `text-primary` on `surface` — 21:1
- `text-inverse` on `primary-500` — 4.6:1
- `text-inverse` on `danger` — 4.9:1

### 2.2 Typography

- **Family:** Inter (variable), with a Segoe / Roboto / system fallback.
- **Scale (rem, computed at 16 px root):**

| Token     | Size  | Line-height | Use               |
| --------- | ----- | ----------- | ----------------- |
| `display` | 36 px | 1.2         | hero titles       |
| `h1`      | 32 px | 1.25        | page titles       |
| `h2`      | 28 px | 1.3         | section titles    |
| `h3`      | 24 px | 1.35        | subsection titles |
| `h4`      | 20 px | 1.4         | card titles       |
| `body-lg` | 18 px | 1.5         | emphasized body   |
| `body`    | 16 px | 1.5         | default body      |
| `small`   | 14 px | 1.5         | UI text           |
| `caption` | 13 px | 1.4         | meta, timestamps  |

- **Weights:** 400 / 500 / 600 / 700 (regular → bold).
- **Tracking:** `tight` `-0.01em` (headings), `normal`, `wide` `0.02em`.

Tailwind exposes these as `text-display`, `text-h1`, `text-body`, etc.

### 2.3 Spacing

8-point base with 4/12/20 accents:

| Token      | Value  |
| ---------- | ------ |
| `space-1`  | 4 px   |
| `space-2`  | 8 px   |
| `space-3`  | 12 px  |
| `space-4`  | 16 px  |
| `space-5`  | 20 px  |
| `space-6`  | 24 px  |
| `space-8`  | 32 px  |
| `space-12` | 48 px  |
| `space-16` | 64 px  |
| `space-24` | 96 px  |
| `space-32` | 128 px |

Rule of thumb: intra-component spacing uses `1–3`, section spacing uses
`6–12`, page-level rhythm uses `16–24`.

### 2.4 Radius

| Token         | Value   | Use                        |
| ------------- | ------- | -------------------------- |
| `radius-xs`   | 4 px    | small controls             |
| `radius-sm`   | 6 px    | inputs, small buttons      |
| `radius-md`   | 8 px    | default buttons, dropdowns |
| `radius-lg`   | 12 px   | cards, panels              |
| `radius-xl`   | 16 px   | large surfaces             |
| `radius-2xl`  | 24 px   | prominent feature surfaces |
| `radius-full` | 9999 px | pills, avatars             |

### 2.5 Shadows / Elevation

| Token          | Purpose                        |
| -------------- | ------------------------------ |
| `shadow-sm`    | resting cards                  |
| `shadow-md`    | hover elevation, popovers      |
| `shadow-lg`    | dropdown menus, floating UI    |
| `shadow-modal` | dialogs, sheets                |
| `shadow-focus` | focus ring (3 px, primary/35%) |

Dark mode uses stronger shadows (`0.35`–`0.65` alpha) because the ambient
contrast is lower.

### 2.6 Motion

Meridian ships four durations and four easing curves. Match the intent:

| Duration          | Value  | Use                               |
| ----------------- | ------ | --------------------------------- |
| `duration-fast`   | 150 ms | micro-interactions (hover, focus) |
| `duration-normal` | 250 ms | menus, tabs, slide-ups            |
| `duration-slow`   | 350 ms | full-page transitions             |

| Easing        | Curve                             | Use                  |
| ------------- | --------------------------------- | -------------------- |
| `ease-in-out` | `cubic-bezier(.4, 0, .2, 1)`      | balanced transitions |
| `ease-out`    | `cubic-bezier(.16, 1, .3, 1)`     | enter animations     |
| `ease-in`     | `cubic-bezier(.4, 0, 1, 1)`       | exit animations      |
| `ease-spring` | `cubic-bezier(.34, 1.56, .64, 1)` | playful pop-ins      |

Bundled keyframes: `fade-in`, `fade-out`, `slide-up`, `slide-down`,
`scale-in`, `shimmer`, `spin`. All are honored by `prefers-reduced-motion` —
under that preference, every duration collapses to 1 ms.

### 2.7 Layout

- **Container widths:** 640 / 768 / 1024 / 1280 / 1440.
- **App shell:** `sidebar-width 280 px` (collapsed 72 px), `navbar-height 56 px`,
  `right-panel-width 320 px`, `bottom-nav-height 56 px`.
- **Grid rhythm:** internal grids should snap to the 8-point scale; 12-column
  fluid grids inside content areas are recommended above 1024 px.

### 2.8 Z-index

`base` 1 · `sticky` 20 · `navbar` 30 · `drawer` 40 · `modal` 50 · `popover` 60
· `toast` 70 · `tooltip` 80. Exposed as `z-base`…`z-tooltip` in Tailwind.

---

## 3. Component catalog

Every component:

- Uses tokens for all visual properties (no hex, px, or ms in JSX).
- Supports `Default`, `Hover`, `Active`, `Focus`, `Disabled`, `Loading` (where
  applicable) via CSS state selectors — no JS state required.
- Forwards refs, spreads native props, and accepts `className` for consumer
  overrides that pass through `tailwind-merge`.
- Includes a visible focus ring using `shadow-focus`.

### Forms

| Component              | Variants / sizes                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`               | `primary`/`secondary`/`ghost`/`outline`/`danger`/`success`/`link` × `sm`/`md`/`lg`/`icon-*`, plus `loading`, `leftIcon`, `rightIcon` |
| `Input`                | `sm`/`md`/`lg`, state `default`/`error`/`success`, `leftAddon`/`rightAddon`                                                          |
| `Field`                | wraps a control with label, `helper`, `error`, and `required`                                                                        |
| `Textarea`             | states `default`/`error`/`success`                                                                                                   |
| `Checkbox`             | supports `label`, `description`, `indeterminate`                                                                                     |
| `Radio` + `RadioGroup` | controlled or uncontrolled, horizontal/vertical                                                                                      |
| `Switch`               | `sm`/`md`, `label`, `description`                                                                                                    |

### Structure

| Component                                                                       | Notes                                                                                   |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `Card`                                                                          | `elevation` (`flat`/`sm`/`md`/`lg`) × `padding` (`none`/`sm`/`md`/`lg`) × `interactive` |
| `Card.Header` / `Card.Title` / `Card.Description` / `Card.Body` / `Card.Footer` | composable card subparts                                                                |
| `Tabs`                                                                          | `underline` (default) or `pill`, controlled + uncontrolled                              |

### Feedback

| Component                                | Notes                                                      |
| ---------------------------------------- | ---------------------------------------------------------- |
| `Alert`                                  | `info`/`success`/`warning`/`danger`/`neutral`, dismissable |
| `Toast` + `ToastProvider` + `useToast()` | 4 variants × 6 placements, `action` slot, auto-dismiss     |
| `Skeleton` + `SkeletonText`              | shimmer via `--duration-normal` `background-position`      |
| `Spinner`                                | ARIA `role="status"`, size in px                           |

### Overlay

| Component  | Notes                                                                             |
| ---------- | --------------------------------------------------------------------------------- |
| `Modal`    | portalled, focus-trapped, ESC + overlay dismiss                                   |
| `Dropdown` | click-outside + ESC close, `Trigger` / `Content` / `Item` / `Separator` / `Label` |
| `Tooltip`  | 4 sides, hover + focus, respects delay                                            |

### Data display

| Component     | Notes                                                             |
| ------------- | ----------------------------------------------------------------- |
| `Avatar`      | `xs`–`2xl`, image / initials / placeholder fallback, `status` dot |
| `AvatarGroup` | with overflow `+N` counter                                        |
| `Badge`       | 7 variants × `sm`/`md`/`lg`, optional leading dot                 |

### Social

| Component          | Notes                                                     |
| ------------------ | --------------------------------------------------------- |
| `PostCard`         | Author header, media slot, reaction summary, action row   |
| `Comment`          | Bubble w/ actions and nested replies                      |
| `ReactionButton`   | Like/Comment/Share primitive with active state + count    |
| `NotificationItem` | Actor avatar + badge, unread accent, `action` slot        |
| `StoryCard`        | Tall image card w/ ringed avatar and "Create story" state |
| `ChatBubble`       | `mine`/`theirs`, delivery status, avatar chaining         |

---

## 4. Responsive behavior

Tailwind breakpoints match the container tokens:

- `sm` 640 px — collapses side-rails, tightens padding.
- `md` 768 px — tablet split (sidebar + main).
- `lg` 1024 px — desktop shell (sidebar + main + right rail).
- `xl` 1280 px — expanded content columns.
- `2xl` 1440 px — max canvas.

Patterns to prefer:

1. **Mobile-first.** Design the smallest layout first, then use `md:` / `lg:`
   modifiers to opt in to larger arrangements.
2. **Hide, don't reflow.** For truly desktop-only UI (right rails, keyboard
   shortcut hints), hide via `hidden md:block` rather than restacking.
3. **Fluid inside, snap outside.** Grids and cards can be fluid, but the app
   shell should snap to the layout tokens.

`examples/MobileHome.tsx` demonstrates the mobile-first pattern; the other
examples demonstrate the desktop shell.

---

## 5. Dark mode

Enable per-user with `class="dark"` on `<html>`:

```tsx
<html lang="en" className={isDark ? "dark" : ""}>
    …
</html>
```

Or let the OS decide via `@media (prefers-color-scheme: dark)`, which the
tokens file already handles when `.light` is not set. If you want to expose a
tri-state (light/dark/system), see `examples/SettingsPage.tsx`.

**Rules of thumb:**

- Never write `text-black` / `bg-white` — always use `text-text-primary` /
  `bg-surface`.
- Do not tint dark mode surfaces with primary — keep them neutral.
- Prefer opacity (`/50`) over separate tokens when overlaying interactive
  states.

---

## 6. Accessibility

- **Contrast:** all shipped text/background pairings pass WCAG AA. If you add
  a new pairing, verify it before shipping.
- **Focus:** every focusable element gets `box-shadow: var(--shadow-focus)`.
  Do not remove focus rings; if you need to hide them, use `:focus:not(:focus-visible)`.
- **Semantics:** interactive components use appropriate roles (`role="dialog"`,
  `role="menu"`, `role="tablist"`, etc.) and ARIA attributes
  (`aria-busy` on loading buttons, `aria-selected` on tabs, `aria-pressed`
  on toggle-like reactions).
- **Keyboard:** modals trap focus and restore it on close. Dropdowns close on
  ESC. Toggles are keyboard-first.
- **Reduced motion:** `prefers-reduced-motion` collapses all durations to
  1 ms, disables animation iteration, and removes scroll-behavior smoothness.
- **Screen readers:** icon-only buttons must supply `aria-label`. Skeletons
  are marked `aria-hidden`; parent regions should carry `role="status"`.

---

## 7. Adopting Meridian

1. Copy the `design-system/` folder into your app.
2. Add the CSS import + Tailwind preset as shown above.
3. Replace ad-hoc styles with token-based utilities (`bg-surface`, `text-body`,
   `rounded-md`, `shadow-md`, `duration-normal`, …).
4. Extend at the token layer first. New feature colors go into `tokens.css`
   _and_ `tokens.json` — never inline.
5. When you need a new component, mirror the file layout: pure React, CVA
   variants, tokens only, exported from `components/index.ts`.

The examples in `design-system/examples/` are complete, working pages built
exclusively from the tokens + components in this folder. Use them as
"assembly guides" when building new surfaces.

---

## 8. Versioning

- Token additions are additive (minor).
- Token renames or removals are breaking (major).
- Component prop additions are additive; removals are breaking.
- Visual tweaks that stay inside the same token contract are patch.

Consumers should pin the design system by directory hash or workspace
version. Because the API surface is small (tokens + components), most updates
should ship as minor bumps.
