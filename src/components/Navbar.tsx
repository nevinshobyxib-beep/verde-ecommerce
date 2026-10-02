
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

type User = {
  id: number;
  name: string;
  email: string;
};

type NavItemProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

type IconButtonProps = {
  href: string;
  children: ReactNode;
  badge?: number;
  label: string;
};

const smoothEase = [0.22, 1, 0.36, 1] as const;

const navTransition = {
  duration: 0.35,
  ease: smoothEase,
};

const NavItem = ({ href, children, onClick }: NavItemProps) => {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);

  return (
    <motion.div
      whileHover={{ y: -1 }}
      transition={navTransition}
      className="relative"
    >
      <Link
        href={href}
        onClick={onClick}
        className="group relative flex h-10 cursor-pointer items-center justify-center overflow-hidden rounded-full px-4 text-sm font-medium text-[#183C2B]"
      >
        <motion.span
          className="absolute inset-0 rounded-full border"
          initial={false}
          animate={{
            backgroundColor: isActive
              ? "rgba(255,255,255,0.20)"
              : "rgba(255,255,255,0)",
            borderColor: isActive
              ? "rgba(255,255,255,0.28)"
              : "rgba(255,255,255,0)",
            boxShadow: isActive
              ? "0 6px 20px rgba(24,60,43,0.06)"
              : "0 0px 0px rgba(24,60,43,0)",
          }}
          whileHover={{
            backgroundColor: "rgba(255,255,255,0.34)",
            borderColor: "rgba(255,255,255,0.38)",
            boxShadow: "0 8px 24px rgba(24,60,43,0.09)",
          }}
          transition={navTransition}
        />

        <motion.span
          className="relative z-10"
          whileHover={{ letterSpacing: "0.01em" }}
          transition={navTransition}
        >
          {children}
        </motion.span>
      </Link>
    </motion.div>
  );
};

const IconButton = ({
  href,
  children,
  badge,
  label,
}: IconButtonProps) => {
  return (
    <Link href={href} aria-label={label} className="block cursor-pointer">
      <motion.span
        className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#183C2B]"
        initial={false}
        whileHover={{
          y: -1,
          scale: 1.035,
          backgroundColor: "rgba(255,255,255,0.34)",
          borderColor: "rgba(255,255,255,0.38)",
          boxShadow: "0 8px 24px rgba(24,60,43,0.10)",
        }}
        whileTap={{
          scale: 0.96,
          y: 0,
        }}
        transition={navTransition}
      >
        <motion.span
          className="relative z-10 flex items-center justify-center"
          whileHover={{ scale: 1.04 }}
          transition={navTransition}
        >
          {children}
        </motion.span>

        {typeof badge === "number" && badge > 0 && (
          <motion.span
            key={badge}
            initial={{ opacity: 0, scale: 0.5, y: -3 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 450,
              damping: 22,
            }}
            className="absolute -right-0.5 -top-0.5 z-20 flex h-[18px] min-w-[18px] cursor-default items-center justify-center rounded-full bg-[#183C2B] px-1 text-[9px] font-semibold leading-none text-[#F3F0DF]"
          >
            {badge > 99 ? "99+" : badge}
          </motion.span>
        )}
      </motion.span>
    </Link>
  );
};

const AccountIcon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="9" r="2.8" />
      <path d="M7.5 18c.9-2.4 2.5-3.7 4.5-3.7s3.6 1.3 4.5 3.7" />
    </svg>
  );
};

const SearchIcon = () => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
};

const CartIcon = () => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 1.9-1.4L21 7H6" />
      <circle cx="9" cy="19" r="1.3" />
      <circle cx="18" cy="19" r="1.3" />
    </svg>
  );
};

const MenuIcon = ({ open }: { open: boolean }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {open ? (
        <motion.span
          key="close"
          initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
          transition={{ duration: 0.22, ease: smoothEase }}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12" />
            <path d="M18 6 6 18" />
          </svg>
        </motion.span>
      ) : (
        <motion.span
          key="menu"
          initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
          transition={{ duration: 0.22, ease: smoothEase }}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M5 8h14" />
            <path d="M5 16h14" />
          </svg>
        </motion.span>
      )}
    </AnimatePresence>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const { items } = useCart();

  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          cache: "no-store",
        });

        if (!response.ok) {
          setUser(null);
          return;
        }

        const data = await response.json();
        setUser(data.user ?? null);
      } catch (error) {
        console.error("Navbar auth error:", error);
        setUser(null);
      } finally {
        setLoadingUser(false);
      }
    };

    loadUser();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
      <motion.nav
        initial={{ opacity: 0, y: -14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.65,
          ease: smoothEase,
        }}
        className="mx-auto flex h-[62px] max-w-7xl items-center justify-between rounded-[22px] border border-[#183C2B]/10 bg-[#F4F1E6]/72 px-3 shadow-[0_10px_40px_rgba(24,60,43,0.08)] backdrop-blur-2xl sm:h-[64px] sm:rounded-full sm:px-5"
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="VERDE home"
          className="group flex shrink-0 cursor-pointer items-center gap-2"
        >
          {!logoError ? (
            <motion.img
              src="/products/verde-logo.png"
              alt="VERDE"
              onError={() => setLogoError(true)}
              className="h-10 w-10 rounded-full object-contain sm:h-11 sm:w-11"
              whileHover={{
                scale: 1.045,
                rotate: -1.5,
              }}
              transition={navTransition}
            />
          ) : (
            <motion.div
              whileHover={{ scale: 1.045 }}
              transition={navTransition}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#183C2B]/25 bg-[#D4D3B8] text-[#183C2B] sm:h-11 sm:w-11"
            >
              <span className="font-serif text-lg">V</span>
            </motion.div>
          )}

          <div className="hidden leading-none sm:block">
            <div className="font-serif text-[18px] tracking-[0.18em] text-[#183C2B]">
              VERDE
            </div>

            <div className="mt-1 text-[8px] tracking-[0.28em] text-[#183C2B]/65">
              EST. 1888
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          <NavItem href="/">Home</NavItem>
          <NavItem href="/products">Products</NavItem>
          <NavItem href="/collections">Collections</NavItem>
          <NavItem href="/about">About</NavItem>
          <NavItem href="/journal">Journal</NavItem>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-1 md:flex">
          <IconButton href="/search" label="Search">
            <SearchIcon />
          </IconButton>

          <IconButton href="/cart" label="Cart" badge={cartCount}>
            <CartIcon />
          </IconButton>

          {!loadingUser ? (
            user ? (
              <IconButton href="/account" label="Account">
                <AccountIcon />
              </IconButton>
            ) : (
              <IconButton href="/login" label="Login">
                <AccountIcon />
              </IconButton>
            )
          ) : (
            <span className="h-10 w-10 shrink-0" />
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-0.5 md:hidden">
          <IconButton href="/search" label="Search">
            <SearchIcon />
          </IconButton>

          <IconButton href="/cart" label="Cart" badge={cartCount}>
            <CartIcon />
          </IconButton>

          {!loadingUser ? (
            user ? (
              <IconButton href="/account" label="Account">
                <AccountIcon />
              </IconButton>
            ) : (
              <IconButton href="/login" label="Login">
                <AccountIcon />
              </IconButton>
            )
          ) : (
            <span className="h-10 w-10 shrink-0" />
          )}

          <motion.button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            whileHover={{
              y: -1,
              scale: 1.035,
              backgroundColor: "rgba(255,255,255,0.34)",
              borderColor: "rgba(255,255,255,0.38)",
              boxShadow: "0 8px 24px rgba(24,60,43,0.10)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={navTransition}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-transparent text-[#183C2B]"
          >
            <MenuIcon open={mobileOpen} />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -12,
              scale: 0.985,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.985,
            }}
            transition={{
              duration: 0.4,
              ease: smoothEase,
            }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-[24px] border border-[#183C2B]/10 bg-[#F4F1E6]/82 p-2 shadow-[0_18px_50px_rgba(24,60,43,0.10)] backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.055,
                  },
                },
              }}
              className="flex flex-col"
            >
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Products" },
                { href: "/collections", label: "Collections" },
                { href: "/about", label: "About" },
                { href: "/journal", label: "Journal" },
                { href: "/search", label: "Search" },
                {
                  href: user ? "/account" : "/login",
                  label: user ? "Account" : "Login",
                },
              ].map((item) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: -14,
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.35,
                        ease: smoothEase,
                      },
                    },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex min-h-[50px] cursor-pointer items-center justify-between rounded-[18px] px-4 text-left text-[15px] font-medium text-[#183C2B] transition-all duration-300 hover:bg-white/30"
                  >
                    <span>{item.label}</span>

                    <motion.span
                      className="text-[#183C2B]/35"
                      whileHover={{ x: 4, opacity: 0.8 }}
                      transition={navTransition}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
