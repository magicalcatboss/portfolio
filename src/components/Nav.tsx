"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
];

export function Nav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((s): s is HTMLElement => s !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="In-page navigation" className="hidden lg:block">
      <ul className="mt-16 w-max">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a href={`#${item.id}`} className="group flex items-center py-3">
                <span
                  className={cn(
                    "mr-4 h-px transition-all motion-reduce:transition-none",
                    isActive
                      ? "w-16 bg-fg"
                      : "w-8 bg-line group-hover:w-16 group-hover:bg-fg group-focus-visible:w-16 group-focus-visible:bg-fg",
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest",
                    isActive
                      ? "text-fg"
                      : "text-subtle group-hover:text-fg group-focus-visible:text-fg",
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
