import { Mail, User, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[15px] border border-[#5541a8] bg-[#151532] px-6 py-5 text-[#aaa] sm:flex-row sm:px-10">
      <div className="flex items-center gap-5">
        <span className="text-white">Get in touch</span>
        <a className="text-[#a78bfa] transition-colors hover:text-white" href="https://linkedin.com" aria-label="LinkedIn"><Mail size={18} /></a>
        <a className="text-[#a78bfa] transition-colors hover:text-white" href="https://github.com" aria-label="GitHub"><User size={18} /></a>
        <a className="text-[#a78bfa] transition-colors hover:text-white" href="https://google.com" aria-label="Google"><Globe size={18} /></a>
      </div>
      <a href="#" className="text-white no-underline transition-colors hover:text-[#a78bfa]">Home page</a>
    </footer>
  );
}