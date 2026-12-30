import "./layout-fixes.css";
import "./section-widths.css";
import { Outlet } from "react-router-dom";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Header2 from "@/shared/header/Header2";
import Header5 from "@/shared/header/Header5";
import Footer2 from "@/shared/footer/Footer2";
import Footer5 from "@/shared/footer/Footer5";
import SideBar from "@/shared/sidebar/SideBar";
import { MobileMenuCloneProvider } from "@/shared/mobile-menu/MobileMenuCloneContext";
import ThemeRouteSync from "@/shared/effects/ThemeRouteSync";
import BackToTop from "@/shared/elements/BackToTop";
import SmoothScrollEffect from "@/shared/effects/SmoothScrollEffect";
import CaptureModeAssets from "@/shared/effects/CaptureModeAssets";
import { isCaptureMode } from "@/shared/effects/captureMode";

type HeaderHandlers = {
  onOpenSearch?: () => void;
  onToggleSidebar?: () => void;
  onOpenHamburgerMenu?: () => void;
  hamburgerOpen?: boolean;
  style?: string;
};

const HEADER_COMPONENTS: Record<number, React.ComponentType<HeaderHandlers>> = {
  2: Header2,
  5: Header5,
};

const FOOTER_COMPONENTS: Record<number, React.ComponentType> = {
  2: Footer2 as unknown as React.ComponentType,
  5: Footer5,
};

const GlobalEffects = lazy(() => import("@/shared/effects/GlobalEffects"));

function DeferredGlobalEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEnabled(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!enabled) return null;

  return (
    <Suspense fallback={null}>
      <GlobalEffects />
    </Suspense>
  );
}

export type MainLayoutProps = {
  headerStyle?: number;
  footerStyle?: number;
  noFooter?: boolean;
  mainClass?: string;
  headerProps?: { style?: string };
};

export default function MainLayout({
  headerStyle = 1,
  footerStyle = 1,
  noFooter = false,
  mainClass = "bg-neutral-0",
  headerProps,
}: MainLayoutProps) {
  const captureMode = isCaptureMode();
  const [searchOpen, setSearchOpen] = useState(false);
  const [hamburgerMenuOpen, setHamburgerMenuOpen] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);

  const handlers = useMemo(
    () => ({
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      toggleSidebar: () => setHamburgerMenuOpen((v) => !v),
      openHamburgerMenu: () => setHamburgerMenuOpen(true),
      closeAllMenus: () => {
        setHamburgerMenuOpen(false);
      },
    }),
    [],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setHamburgerMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!hamburgerMenuOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [hamburgerMenuOpen]);

  // Bridge DOM class triggers (used by Header4-15 ported from Next.js) to MainLayout state.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      if (t.closest(".at-search-click, .search-btn")) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (t.closest(".at-header-sidebar-btn, .navbar-toggler, .at-menu-bar")) {
        e.preventDefault();
        setHamburgerMenuOpen(true);
        return;
      }
      if (t.closest(".at-header-menu-btn")) {
        e.preventDefault();
        const btn = (t.closest(".at-header-menu-btn") as HTMLElement) ?? null;
        const header = btn?.closest("header");
        if (header) {
          const isOpen = header.classList.contains("is-menu-open");
          header.classList.toggle("is-menu-open", !isOpen);
          btn?.setAttribute("aria-expanded", String(!isOpen));
        }
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Sticky header on scroll (mirrors useHeaderInteractive behaviour for all headers)
  useEffect(() => {
    const el = document.getElementById("header-sticky");
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY ?? window.pageYOffset;
      el.classList.toggle("header-sticky", y >= 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const HeaderComponent = HEADER_COMPONENTS[headerStyle] ?? Header5;
  const FooterComponent = FOOTER_COMPONENTS[footerStyle] ?? Footer5;
  const isFooterFloating = footerStyle === 2;

  return (
    <MobileMenuCloneProvider>
      <div className="px-blur-bottom" />
      {captureMode ? (
        <CaptureModeAssets />
      ) : (
        <>
          <SmoothScrollEffect />
          <DeferredGlobalEffects />
        </>
      )}
      <ThemeRouteSync />
      <HeaderComponent
        {...(headerProps ?? {})}
        onOpenSearch={handlers.openSearch}
        onToggleSidebar={handlers.toggleSidebar}
        onOpenHamburgerMenu={handlers.openHamburgerMenu}
        hamburgerOpen={hamburgerMenuOpen}
      />
      <SideBar hamburgerOpen={hamburgerMenuOpen} onClose={handlers.closeAllMenus} />

      <div id="smooth-wrapper">
        <div id="smooth-content" className="z-index-3">
          <main className={mainClass}>
            <Outlet />
          </main>
          {!noFooter && isFooterFloating ? <div className="footer-placeholder" aria-hidden="true" /> : null}
          {!noFooter && !isFooterFloating ? <FooterComponent /> : null}
        </div>
        {!noFooter && isFooterFloating ? <Footer2 ref={footerRef} /> : null}
      </div>

      <BackToTop />
    </MobileMenuCloneProvider>
  );
}
