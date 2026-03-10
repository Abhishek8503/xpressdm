import { ThemeToggle } from "@/components/ThemeToggle";
import { PageFooter } from "@/components/PageFooter";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col
        bg-[#FAF5F5] dark:bg-[#0D0608]
        transition-colors duration-300"
    >
      {/* Subtle gradient orb in bg */}
      <div
        className="pointer-events-none fixed inset-0 z-0 hidden dark:block"
        aria-hidden="true"
        style={{
          backgroundImage: "url('/assets/DarkBackground.png')",
           backgroundSize: "cover",
           backgroundPosition: "center",
        }}
      />

      <ThemeToggle />

      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>

      <div className="relative z-10">
        <PageFooter />
      </div>
    </div>
  );
}
