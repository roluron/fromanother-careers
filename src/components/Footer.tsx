import Link from "next/link";

const FOOTER_SECTIONS = [
  {
    title: "Products",
    links: ["Platform", "API", "Pricing", "Download App"],
  },
  {
    title: "Solutions",
    links: ["Enterprise", "Teams", "Developers", "Education"],
  },
  {
    title: "Resources",
    links: ["Blog", "Documentation", "Community", "Courses", "Events"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Economic Futures", "Commitments", "News"],
  },
  {
    title: "Help",
    links: ["Support Center", "Status", "Contact"],
  },
];

const LEGAL_LINKS = [
  "Privacy Policy",
  "Terms of Service",
  "Usage Policy",
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">&copy; 2026 fromanother. All rights reserved.</p>
          <div className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <a key={link} href="#" className="text-sm hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
