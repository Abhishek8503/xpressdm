export function PageFooter() {
  return (
    <footer className="text-center py-5 text-sm text-[#909090] flex justify-center items-center gap-3 max-sm:flex-col">
      <p>Copyright © 2026, All rights reserved.</p>
      <div className="flex justify-center gap-4">
        <a href="/terms" className="underline hover:opacity-70 transition-opacity">
          Terms of Service
        </a>
        <a href="/privacy" className="underline hover:opacity-70 transition-opacity">
          Privacy policy
        </a>
      </div>
    </footer>
  );
}
