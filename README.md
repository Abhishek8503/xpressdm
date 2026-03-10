# XpressDM – Frontend Assignment

A pixel-perfect recreation of the XpressDM Sign Up / Sign In UI built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/signup` automatically.

## Routes

| Route | Description |
|-------|-------------|
| `/signup` | Sign Up page (default) |
| `/signin` | Sign In page |
| `/terms` | Terms of Service (placeholder) |
| `/privacy` | Privacy Policy (placeholder) |
| `/forgot-password` | Forgot Password (placeholder) |

## Design Notes

- **Brand gradient**: `linear-gradient(to right, #FF5F2D, #BF35FF)` applied to:
  - Sign Up / Sign In button background
  - "Started Now" / "Back" heading text
  - Google button border
- **Dark / Light mode**: toggled via the button (top-right); uses `next-themes`
- **Responsive**: Desktop (≥1024px) shows two-column layout; mobile shows card layout
- **Font**: Nacelle (by adding it to `app/globals.css` once licensed)

## Project Structure

```
app/
  layout.tsx          # Root layout with ThemeProvider
  page.tsx            # Redirects to /signup
  globals.css         # Global styles + gradient utilities
  signup/page.tsx     # Sign Up page
  signin/page.tsx     # Sign In page
  terms/page.tsx      # Placeholder
  privacy/page.tsx    # Placeholder
  forgot-password/    # Placeholder

components/
  ThemeProvider.tsx   # next-themes wrapper
  AuthLayout.tsx      # Shared auth page shell
  Logo.tsx            # Theme-aware logo switcher
  GoogleButton.tsx    # Google OAuth button w/ gradient border
  InputField.tsx      # Reusable input with password toggle
  GradientButton.tsx  # Primary CTA button
  Divider.tsx         # "or" divider
  ImagePanel.tsx      # Right-side image panel (desktop)
  ThemeToggle.tsx     # Dark/light mode toggle
  PageFooter.tsx      # Copyright + links footer

public/
  assets/
    DarkBackground.png
    googleIcon.svg
    logo-light.svg
    logo-dark.svg
    man-with-phone.svg
```

## Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [next-themes](https://github.com/pacocoursey/next-themes)
