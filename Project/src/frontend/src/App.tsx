import { Toaster } from "@/components/ui/sonner";
import {
  ChevronRight,
  Heart,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { Collection, Product } from "./backend.d";
import {
  useAddToCart,
  useAllCollections,
  useCart,
  useFeaturedProducts,
  useSubscribeNewsletter,
} from "./hooks/useQueries";

// ─── Static fallback data ───────────────────────────────────────────────────

const STATIC_PRODUCTS = [
  {
    id: BigInt(1),
    name: "Air Phantom Pro",
    price: BigInt(14999),
    isFeatured: true,
    isNew: true,
    category: "sneakers" as any,
    image: "/assets/generated/product-1.dim_600x600.jpg",
  },
  {
    id: BigInt(2),
    name: "Urban High-Top Elite",
    price: BigInt(18999),
    isFeatured: true,
    isNew: false,
    category: "sneakers" as any,
    image: "/assets/generated/product-2.dim_600x600.jpg",
  },
  {
    id: BigInt(3),
    name: "Campus Low Terrain",
    price: BigInt(12999),
    isFeatured: true,
    isNew: false,
    category: "sneakers" as any,
    image: "/assets/generated/product-3.dim_600x600.jpg",
  },
  {
    id: BigInt(4),
    name: "RetroChunk 2000",
    price: BigInt(15999),
    isFeatured: true,
    isNew: true,
    category: "sneakers" as any,
    image: "/assets/generated/product-4.dim_600x600.jpg",
  },
];

const PRODUCT_IMAGES: Record<number, string> = {
  1: "/assets/generated/product-1.dim_600x600.jpg",
  2: "/assets/generated/product-2.dim_600x600.jpg",
  3: "/assets/generated/product-3.dim_600x600.jpg",
  4: "/assets/generated/product-4.dim_600x600.jpg",
};

const STATIC_COLLECTIONS = [
  {
    id: BigInt(1),
    name: "SNEAKER DROPS",
    tag: "newSeason" as any,
    description: "New season footwear arrivals",
    image: "/assets/generated/collection-sneakers.dim_700x500.jpg",
    tagLabel: "NEW SEASON",
  },
  {
    id: BigInt(2),
    name: "APPAREL",
    tag: "bestseller" as any,
    description: "Top-selling streetwear collection",
    image: "/assets/generated/collection-apparel.dim_700x500.jpg",
    tagLabel: "BESTSELLER",
  },
  {
    id: BigInt(3),
    name: "NEW ARRIVALS",
    tag: "other" as any,
    description: "Just dropped — be first",
    image: "/assets/generated/collection-new.dim_700x500.jpg",
    tagLabel: "JUST IN",
  },
];

const SOCIAL_IMAGES = [
  "/assets/generated/product-1.dim_600x600.jpg",
  "/assets/generated/product-3.dim_600x600.jpg",
  "/assets/generated/product-4.dim_600x600.jpg",
];

const NAV_LINKS = [
  "HOME",
  "SHOP",
  "NEW ARRIVALS",
  "SNEAKERS",
  "APPAREL",
  "BRANDS",
  "SALE",
];

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function getProductImage(p: Product, idx: number): string {
  return PRODUCT_IMAGES[Number(p.id)] || PRODUCT_IMAGES[(idx % 4) + 1];
}

function getTagLabel(tag: any): string {
  if (tag === "newSeason" || tag?.newSeason !== undefined) return "NEW SEASON";
  if (tag === "bestseller" || tag?.bestseller !== undefined)
    return "BESTSELLER";
  return "JUST IN";
}

// ─── CartDrawer ──────────────────────────────────────────────────────────────

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { data: cartItems = [] } = useCart();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed right-0 top-0 h-full w-96 bg-white z-50 flex flex-col shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            data-ocid="cart.panel"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-sm font-bold uppercase tracking-[0.15em]">
                Your Cart ({cartItems.length})
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1 hover:opacity-60 transition-opacity"
                data-ocid="cart.close_button"
              >
                <X size={20} />
              </button>
            </div>
            {cartItems.length === 0 ? (
              <div
                className="flex-1 flex items-center justify-center flex-col gap-3"
                data-ocid="cart.empty_state"
              >
                <ShoppingBag size={40} className="opacity-20" />
                <p className="text-sm text-muted-foreground uppercase tracking-wider">
                  Your cart is empty
                </p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.map((item, i) => (
                  <div
                    key={String(item.productId)}
                    className="flex gap-4 items-center"
                    data-ocid={`cart.item.${i + 1}`}
                  >
                    <div className="w-16 h-16 bg-secondary flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold uppercase">
                        Product #{String(item.productId)}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          className="w-5 h-5 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs w-4 text-center">
                          {String(item.quantity)}
                        </span>
                        <button
                          type="button"
                          className="w-5 h-5 border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="p-6 border-t border-border">
              <button
                type="button"
                className="w-full bg-foreground text-background py-3 text-xs font-bold uppercase tracking-[0.15em] hover:opacity-80 transition-opacity"
                data-ocid="cart.primary_button"
              >
                CHECKOUT
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
}

function Header({ cartCount, onCartOpen }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#111111] text-white sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <span className="text-xl font-black uppercase tracking-[0.12em] text-white">
            SOLEDGE
          </span>
        </div>

        {/* Nav links - desktop */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="/"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 hover:text-white transition-colors"
              data-ocid="nav.link"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="text-white/80 hover:text-white transition-colors hidden sm:block"
            aria-label="Search"
            data-ocid="nav.search_input"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            className="text-white/80 hover:text-white transition-colors hidden sm:block"
            aria-label="Account"
            data-ocid="nav.link"
          >
            <User size={18} />
          </button>
          <button
            type="button"
            className="text-white/80 hover:text-white transition-colors hidden sm:block"
            aria-label="Wishlist"
          >
            <Heart size={18} />
          </button>
          <button
            type="button"
            className="text-white/80 hover:text-white transition-colors relative"
            aria-label="Cart"
            onClick={onCartOpen}
            data-ocid="nav.button"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-white text-[#111111] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="text-white/80 hover:text-white transition-colors lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            data-ocid="nav.toggle"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-[#111111] border-t border-white/10"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col px-6 py-4 gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="/"
                  className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/80 hover:text-white transition-colors py-1"
                >
                  {link}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#111111]"
      style={{ height: "min(90vh, 700px)" }}
    >
      <img
        src="/assets/generated/hero-sneaker.dim_1400x700.jpg"
        alt="SOLEDGE Hero — Made for the Streets"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="relative h-full max-w-[1200px] mx-auto px-6 flex flex-col justify-end pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-white/70 text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            New Collection 2026
          </p>
          <h1
            className="text-white font-black uppercase leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(40px, 7vw, 72px)" }}
          >
            MADE FOR
            <br />
            THE STREETS
          </h1>
          <p className="text-white/70 text-sm font-medium uppercase tracking-wider mb-8 max-w-sm">
            Exclusive sneakers and streetwear drops — built for those who move
            first.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              type="button"
              className="bg-white text-[#111111] px-8 py-3 text-xs font-black uppercase tracking-[0.15em] hover:bg-white/90 transition-colors"
              data-ocid="hero.primary_button"
            >
              SHOP NOW
            </button>
            <button
              type="button"
              className="border border-white text-white px-8 py-3 text-xs font-black uppercase tracking-[0.15em] hover:bg-white/10 transition-colors"
              data-ocid="hero.secondary_button"
            >
              NEW ARRIVALS
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Featured Collections ─────────────────────────────────────────────────────

interface CollectionWithImage {
  id: bigint;
  name: string;
  tag: any;
  description: string;
  image: string;
  tagLabel: string;
}

function FeaturedCollections({
  collections,
}: { collections: CollectionWithImage[] }) {
  return (
    <section className="py-16 max-w-[1200px] mx-auto px-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-black uppercase tracking-[0.15em]">
          FEATURED COLLECTIONS
        </h2>
        <a
          href="/"
          className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
        >
          VIEW ALL <ChevronRight size={14} />
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {collections.map((col, i) => (
          <motion.div
            key={String(col.id)}
            className="relative overflow-hidden cursor-pointer group"
            style={{ height: 380 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            data-ocid={`collections.item.${i + 1}`}
          >
            <img
              src={col.image}
              alt={col.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="bg-white text-[#111111] text-[9px] font-black uppercase tracking-[0.15em] px-2 py-1">
                {col.tagLabel}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white text-lg font-black uppercase tracking-[0.12em] mb-3">
                {col.name}
              </h3>
              <a
                href="/"
                className="text-white text-[11px] font-bold uppercase tracking-[0.15em] flex items-center gap-1 hover:gap-2 transition-all"
              >
                SHOP NOW <ChevronRight size={12} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────

interface ProductCardProps {
  product: {
    id: bigint;
    name: string;
    price: bigint;
    image: string;
    isNew: boolean;
  };
  index: number;
  onAddToCart: (id: bigint) => void;
  isPending: boolean;
}

function ProductCard({
  product,
  index,
  onAddToCart,
  isPending,
}: ProductCardProps) {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      data-ocid={`products.item.${index + 1}`}
    >
      <div
        className="relative overflow-hidden bg-[#f5f5f5] mb-3"
        style={{ aspectRatio: "1/1" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-[#111111] text-white text-[9px] font-black uppercase tracking-[0.15em] px-2 py-1">
            NEW
          </span>
        )}
        <button
          type="button"
          className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white transition-colors rounded-full"
        >
          <Heart size={14} className="text-[#111111]" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            type="button"
            className="w-full bg-[#111111] text-white py-3 text-[11px] font-black uppercase tracking-[0.15em] hover:bg-black/80 transition-colors disabled:opacity-50"
            onClick={() => onAddToCart(product.id)}
            disabled={isPending}
            data-ocid={`products.button.${index + 1}`}
          >
            {isPending ? "ADDING..." : "QUICK ADD"}
          </button>
        </div>
      </div>
      <div>
        <p className="text-[12px] font-semibold uppercase tracking-wide text-foreground truncate">
          {product.name}
        </p>
        <p className="text-[12px] text-muted-foreground mt-0.5">
          {formatPrice(product.price)}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Popular Releases ─────────────────────────────────────────────────────────

function PopularReleases() {
  const { data: backendProducts, isLoading } = useFeaturedProducts();
  const { mutate: addToCart, isPending } = useAddToCart();

  const products =
    backendProducts && backendProducts.length > 0
      ? backendProducts
          .slice(0, 4)
          .map((p, i) => ({ ...p, image: getProductImage(p, i) }))
      : STATIC_PRODUCTS;

  const handleAddToCart = (id: bigint) => {
    addToCart(id, {
      onSuccess: () => toast.success("Added to cart"),
      onError: () => toast.error("Failed to add to cart"),
    });
  };

  return (
    <div className="flex-1">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black uppercase tracking-[0.15em]">
          POPULAR RELEASES
        </h2>
        <a
          href="/"
          className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
        >
          SEE ALL <ChevronRight size={14} />
        </a>
      </div>
      {isLoading ? (
        <div
          className="grid grid-cols-2 gap-4"
          data-ocid="products.loading_state"
        >
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-secondary aspect-square mb-3" />
              <div className="h-3 bg-secondary w-3/4 mb-1" />
              <div className="h-3 bg-secondary w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {products.map((p, i) => (
            <ProductCard
              key={String(p.id)}
              product={p}
              index={i}
              onAddToCart={handleAddToCart}
              isPending={isPending}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Brand Story ──────────────────────────────────────────────────────────────

function BrandStory() {
  return (
    <motion.div
      className="w-80 flex-shrink-0"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative overflow-hidden mb-5" style={{ height: 320 }}>
        <img
          src="/assets/generated/brand-story.dim_700x500.jpg"
          alt="SOLEDGE brand story"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
        BRAND STORY
      </span>
      <h3 className="text-xl font-black uppercase tracking-tight mt-2 mb-3 leading-tight">
        BORN ON THE BLACKTOP.
        <br />
        BUILT FOR EVERYWHERE.
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
        SOLEDGE started as a single idea in a Brooklyn garage — to create
        footwear that doesn't compromise. From limited drops to everyday
        essentials, every pair carries that original DNA.
      </p>
      <a
        href="/"
        className="text-[11px] font-black uppercase tracking-[0.15em] flex items-center gap-1 hover:gap-2 transition-all"
        data-ocid="brandstory.link"
      >
        LEARN MORE <ChevronRight size={12} />
      </a>
    </motion.div>
  );
}

// ─── Social Section ───────────────────────────────────────────────────────────

function SocialSection() {
  return (
    <section className="bg-[#f2f2f2] py-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Instagram size={18} className="text-[#111111]" />
          <h2 className="text-sm font-black uppercase tracking-[0.2em]">
            FOLLOW @SOLEDGE_OFFICIAL
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {SOCIAL_IMAGES.map((img, i) => (
            <motion.div
              key={img}
              className="relative overflow-hidden cursor-pointer group"
              style={{ aspectRatio: "1/1" }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              data-ocid={`social.item.${i + 1}`}
            >
              <img
                src={img}
                alt={`SOLEDGE social post ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { mutate: subscribe, isPending } = useSubscribeNewsletter();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    subscribe(email, {
      onSuccess: () => {
        setSubscribed(true);
        toast.success("You're subscribed!");
      },
      onError: () => toast.error("Subscription failed. Try again."),
    });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black uppercase tracking-[0.12em] mb-4">
              SOLEDGE
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-5">
              Premium sneakers & streetwear. Born on the blacktop, made for
              everywhere.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={14} className="text-white/70" />
              </button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              SHOP
            </h4>
            <ul className="space-y-2">
              {[
                "New Arrivals",
                "Sneakers",
                "Apparel",
                "Brands",
                "Sale",
                "Collaborations",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="text-[12px] text-white/50 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              HELP
            </h4>
            <ul className="space-y-2">
              {[
                "Size Guide",
                "Shipping & Returns",
                "FAQ",
                "Contact Us",
                "Track Order",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="text-[12px] text-white/50 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              STAY IN THE LOOP
            </h4>
            <p className="text-xs text-white/50 mb-4 leading-relaxed">
              First access to drops, restocks, and exclusive collabs.
            </p>
            {subscribed ? (
              <p
                className="text-xs font-semibold text-white/70 uppercase tracking-wider"
                data-ocid="newsletter.success_state"
              >
                ✓ You&apos;re subscribed!
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-0"
                data-ocid="newsletter.input"
              >
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/10 border border-white/20 px-3 py-2.5 text-[11px] text-white placeholder:text-white/30 outline-none focus:border-white/50 uppercase tracking-wider min-w-0"
                  required
                  data-ocid="newsletter.input"
                />
                <button
                  type="submit"
                  disabled={isPending}
                  className="bg-white text-[#111111] px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.1em] hover:bg-white/90 transition-colors disabled:opacity-50 flex-shrink-0"
                  data-ocid="newsletter.submit_button"
                >
                  {isPending ? "..." : "JOIN"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-[11px] text-white/30 uppercase tracking-wider">
            © {year} SOLEDGE. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[11px] text-white/30">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="hover:text-white/60 transition-colors underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const { data: cartItems = [] } = useCart();
  const { data: backendCollections } = useAllCollections();

  const collections: CollectionWithImage[] =
    backendCollections && backendCollections.length > 0
      ? backendCollections.slice(0, 3).map((c: Collection, i: number) => ({
          ...c,
          image: STATIC_COLLECTIONS[i]?.image || STATIC_COLLECTIONS[0].image,
          tagLabel: getTagLabel(c.tag),
        }))
      : STATIC_COLLECTIONS;

  const cartCount = cartItems.reduce(
    (acc, item) => acc + Number(item.quantity),
    0,
  );

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <main>
        {/* Hero */}
        <Hero />

        {/* Announcement bar */}
        <div className="bg-[#111111] text-white py-2.5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
            FREE SHIPPING ON ORDERS OVER $100 &nbsp;·&nbsp; USE CODE: SOLEDGE10
            FOR 10% OFF
          </p>
        </div>

        {/* Featured Collections */}
        <FeaturedCollections collections={collections} />

        {/* Popular Releases + Brand Story */}
        <section className="bg-[#f9f9f9] py-16">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row gap-10">
            <PopularReleases />
            <BrandStory />
          </div>
        </section>

        {/* Social */}
        <SocialSection />
      </main>

      <Footer />
    </div>
  );
}
