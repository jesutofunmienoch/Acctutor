import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display text-xs font-bold">A</span>
              </div>
              <span className="font-display text-lg font-bold">AcadEx</span>
            </Link>
            <p className="text-sm text-muted-foreground">Your academic resource home.</p>
          </div>

          {[
            { title: "Product", links: ["Features", "Universities", "How it Works"] },
            { title: "Company", links: ["About", "Blog", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2024 AcadEx. Built with ❤️ for Nigerian students.
        </div>
      </div>
    </footer>
  );
}
