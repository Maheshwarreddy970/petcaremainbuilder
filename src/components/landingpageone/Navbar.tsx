"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Home,
  Briefcase,
  Calendar,
  Dog,
  User,
  Image as GalleryIcon,
  Star,
  MessageSquare,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import PawIcon from "@/icons/icon1";
import { cn } from "@/lib/utils";
import { optimizeCloudinaryImage } from "@/lib/optimize-image";

// 🚀 Dynamic Icon Lookup Map
const ICON_MAP: Record<string, any> = {
  Home: Home,
  Calendar: Calendar,
  Gallery: GalleryIcon,
  Image: GalleryIcon,
  Briefcase: Briefcase,
  Dog: Dog,
  User: User,
  Reviews: Star,
  Star: Star,
  MessageSquare: MessageSquare,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck
};

// 🔥 How many pixels the user must scroll before the navbar blur fades in
const SCROLL_THRESHOLD = 10;

// Adds an alpha channel to a 6-digit hex color. Falls back to translucent white
// for anything else (e.g. "transparent", "rgb(...)") so the blur is always visible.
const withAlpha = (color: string, alpha: number) => {
  const c = (color || "").trim();
  if (/^#[0-9a-f]{6}$/i.test(c)) {
    const a = Math.round(alpha * 255).toString(16).padStart(2, "0");
    return `${c}${a}`;
  }
  return `rgba(255, 255, 255, ${alpha})`;
};

export default function Navbar({ data }: { data: any }) {
  const pathname = usePathname();

  // 🚀 True as soon as the user scrolls a few pixels
  const [isScrolled, setIsScrolled] = useState(false);

  // 🚀 Track URL Hash for `#gallery`, `#services`, `#reviews`, etc.
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      // 1️⃣ Navbar blur state (React skips the re-render if the value didn't change)
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);

      // 2️⃣ Scroll-Spy Logic (read-only, never touches other sections)
      const sections = document.querySelectorAll("section[id]");
      let currentSectionId = "";

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 150 && window.scrollY < sectionTop + sectionHeight - 150) {
          currentSectionId = `#${section.id}`;
        }
      });

      // 🔥 At the very top, force the highlight to the first section (e.g., #home)
      if (window.scrollY < 100) {
        const firstSection = sections[0];
        currentSectionId = firstSection ? `#${firstSection.id}` : "/";
      }

      if (currentSectionId) {
        setActiveHash((prev) => (prev === currentSectionId ? prev : currentSectionId));
      }
    };

    // Throttle to one update per animation frame so scrolling stays smooth
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    // Run once on mount to set the initial state immediately
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!data) return null;

  const logo = data.logo || { src: "", alt: "Logo" };
  const links = data.links || [];

  // Graceful fallbacks for the nested schema
  const navBg = data.section?.bg || data.bg || "transparent";
  const linkColor = data.styling?.linkColor || data.linkColor || "#625b5b";
  const hoverColor = data.styling?.linkHoverColor || data.linkHoverColor || "#1e0c05";

  /**
   * 🧊 Isolated glass layer.
   * The blur lives on its own absolutely-positioned layer INSIDE the fixed bar,
   * so it never touches the hero section, the page layout, or the nav's own
   * children (no layout shift, no containing-block side effects, no blurred links).
   * We fade its opacity instead of toggling the filter, which is smooth and cheap.
   */
  const glassLayer = (background: string): React.CSSProperties => ({
    backgroundColor: background,
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    opacity: isScrolled ? 1 : 0,
    transition: "opacity 300ms ease"
  });

  const getIcon = (iconName?: string, fallbackIndex: number = 0) => {
    if (!iconName) {
      const fallbacks = [Home, GalleryIcon, Briefcase, Dog, Star];
      return fallbacks[fallbackIndex % fallbacks.length];
    }
    const cleanName = iconName.trim();
    return ICON_MAP[cleanName] || ICON_MAP[cleanName.charAt(0).toUpperCase() + cleanName.slice(1)] || Star;
  };

  return (
    <>
      {/* DESKTOP TOP NAVIGATION */}
      <nav
        className={cn("hidden md:block fixed top-0 left-0 w-full z-50", data.section?.className)}
        style={{
          '--nav-link': linkColor,
          '--nav-hover': hoverColor
        } as React.CSSProperties}
      >
        {/* Glass background (behind content, ignores clicks) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
          style={glassLayer("rgba(255, 255, 255, 0.65)")}
        />

        <div className="px-6 md:px-12 lg:px-24 xl:px-40 py-3 flex items-center justify-between relative">

          {/* LOGO */}
          <a href={"/"} aria-label="navlogo" className={cn("relative flex items-center justify-start ", logo.className)}>
            {logo.src ? (
              <img
                src={optimizeCloudinaryImage(logo.src, 400)}
                alt={logo.alt || "Business Logo"}
                width={160}
                height={48}
                className="w-40 h-12 max-w-full object-contain object-left transition-all"
              />
            ) : (
              <PawIcon className="h-11 w-11" style={{ color: data.cta?.bg }} />
            )}
          </a>

          {/* DYNAMIC NAVIGATION LINKS */}
          <div
            className="flex items-center rounded-full px-1 py-1 gap-2 shadow-sm border bg-white"
            style={{ backgroundColor: navBg, borderColor: hoverColor + '20' }}
          >
            {links.length > 0 ? (
              links.map((link: any, index: number) => {
                const cleanHref = (link.href || "").trim();
                const isActive = cleanHref === "/" || cleanHref === ""
                  ? (pathname === "/" && (!activeHash || activeHash === "#" || activeHash === "/"))
                  : activeHash === cleanHref;

                return (
                  <a
                    key={index}
                    href={cleanHref}
                    onClick={() => setActiveHash(cleanHref)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-sm transition-all duration-200",
                      link.className
                    )}
                    style={{
                      backgroundColor: isActive ? `${hoverColor}10` : 'transparent',
                      color: isActive ? hoverColor : linkColor,
                      fontWeight: isActive ? 500 : 400
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = hoverColor}
                    onMouseLeave={(e) => e.currentTarget.style.color = isActive ? hoverColor : linkColor}
                  >
                    {link.label}
                  </a>
                );
              })
            ) : (
              <span className="px-4 py-1 text-sm opacity-50">Add links in editor</span>
            )}
          </div>

          {/* CTA BUTTON */}
          <a
            href={data.cta?.href || "#"}
            className={cn("flex items-center gap-2.5 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer transition-transform hover:scale-105", data.cta?.className)}
            style={{ backgroundColor: data.cta?.bg, color: data.cta?.text }}
          >
            {data.cta?.label || "Schedule"}
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path d="M.6 4.602h10m-4-4 4 4-4 4" stroke={data.cta?.text || "#ffffff"} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </nav>

      {/* MOBILE TOP HEADER */}
      <div
        className={cn("fixed top-0 left-0 w-full z-40 p-4 md:hidden", data.section?.className)}
      >
        {/* Glass background (behind content, ignores clicks) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
          style={glassLayer(withAlpha(navBg, 0.7))}
        />

        <a href="/" aria-label="navmoblielogo" className={cn("relative flex items-center ", logo.className)}>
          {logo.src ? (
            <img
              src={optimizeCloudinaryImage(logo.src, 400)}
              alt={logo.alt || "Business Logo"}
              width={128}
              height={56}
              className="w-32 h-14 max-w-full object-contain object-left transition-all"
            />
          ) : (
            <PawIcon className="h-10 w-10" style={{ color: data.cta?.bg }} />
          )}
        </a>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        className="md:hidden fixed inset-x-0 bg-white bottom-4 mx-auto z-50 w-fit max-w-[95vw] border rounded-full flex items-center p-1.5 shadow-xl space-x-1"
        style={{ backgroundColor: navBg, borderColor: hoverColor + '20' }}
      >
        {links.slice(0, 7).map((link: any, index: number) => {
          const cleanHref = (link.href || "").trim();
          const Icon = getIcon(link.icon, index);

          const isActive = cleanHref === "/" || cleanHref === ""
            ? (pathname === "/" && (!activeHash || activeHash === "#" || activeHash === "/"))
            : activeHash === cleanHref;

          return (
            <a
              key={index}
              href={cleanHref}
              onClick={() => setActiveHash(cleanHref)}
              className={cn(
                "flex items-center gap-0 px-3 py-0.5 rounded-full transition-all duration-300 relative h-10 min-w-[44px]",
                isActive ? "gap-2 px-3.5" : "",
                link.className
              )}
              style={{
                backgroundColor: isActive ? `${hoverColor}10` : 'transparent',
                color: isActive ? hoverColor : linkColor
              }}
            >
              <Icon size={20} strokeWidth={2} className="flex-shrink-0" />
              <div
                className="overflow-hidden flex items-center transition-all duration-300 ease-in-out"
                style={{
                  width: isActive ? "64px" : "0px",
                  opacity: isActive ? 1 : 0,
                  marginLeft: isActive ? "4px" : "0px"
                }}
              >
                <span className="font-medium text-xs capitalize whitespace-nowrap overflow-hidden text-ellipsis leading-relaxed">
                  {link.label?.trim()}
                </span>
              </div>
            </a>
          );
        })}
      </nav>
    </>
  );
}