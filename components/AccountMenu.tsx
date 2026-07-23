"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LogOut, ShoppingCart, User } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useCart } from "@/components/CartProvider";

export default function AccountMenu() {
  const { user, loading, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  async function handleLogout() {
    await logout();
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="site-account-menu relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="site-header-icon-btn"
        aria-label={user ? `Account, ${user.name}` : "Account"}
        aria-expanded={open}
      >
        <User size={20} strokeWidth={1.75} />
      </button>

      {open ? (
        <div className="site-account-dropdown">
          {loading ? (
            <p className="site-account-loading">Loading…</p>
          ) : user ? (
            <>
              <div className="site-account-user">
                <div className="site-account-eyebrow">Signed in</div>
                <div className="site-account-name">{user.name}</div>
                <div className="site-account-meta">{user.email}</div>
                <div className="site-account-meta">{user.phone}</div>
              </div>
              <Link href="/cart" onClick={() => setOpen(false)} className="site-account-link">
                <ShoppingCart size={18} />
                My Cart
                {count > 0 ? (
                  <span className="site-account-count">{count > 99 ? "99+" : count}</span>
                ) : null}
              </Link>
              <Link href="/account" onClick={() => setOpen(false)} className="site-account-link">
                Account details
              </Link>
              <button type="button" onClick={() => void handleLogout()} className="site-account-logout">
                <LogOut size={16} />
                Sign out
              </button>
            </>
          ) : (
            <>
              <div className="site-account-user">
                <div className="site-account-name">Your account</div>
                <p className="site-account-meta">
                  Sign in with your email or create a new account.
                </p>
              </div>
              <Link href="/account" onClick={() => setOpen(false)} className="site-account-signin">
                Sign in / Register
              </Link>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
