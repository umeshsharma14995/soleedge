import { createRootRoute, Outlet } from '@tanstack/react-router'
import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { Header } from '../App'
import { Footer } from '../App'
import { CartDrawer } from '../App'

// ─── Layout ──────────────────────────────────────────────────────────────────

function Layout() {
  const [cartOpen, setCartOpen] = useState(false);

  // Mock cart count for now - in a real app this would come from context/state
  const cartCount = 0;

  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <div className="container mx-auto px-4 py-8">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export const Route = createRootRoute({
  component: Layout,
})