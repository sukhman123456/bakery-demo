import React, { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  Instagram,
  Clock,
  Check,
  Sparkles,
  Filter,
  Cake,
  Coffee,
  Cookie,
  Utensils,
  ShieldCheck,
  Heart,
  Quote,
  Star,
  ExternalLink,
  Upload,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Award,
  Truck,
  Flame,
  CheckCircle2,
  Gift,
  Bookmark,
  Send,
  MoreHorizontal,
  Pause,
  Play,
  BadgeCheck,
  Eye,
  Copy,
  Share2,
  Navigation,
  Compass,
  Layers,
  LocateFixed,
  Map as MapIcon,
} from "lucide-react";
import {
  BRAND,
  REAL_PHOTOS,
  BAKERY_PRODUCTS,
  PRODUCT_CATEGORIES,
  GALLERY_PHOTOS,
  type BakeryProductItem,
  type GalleryPhoto,
} from "../lib/bakery-data";
import {
  canNativeShareImageFile,
  convertImageFileToPngBlob,
  copyPngBlobToClipboard,
  nativeShareImageWithText,
} from "../lib/whatsapp-share";
import { CakeCustomizerModal } from "./cake-customizer-modal";

// ============================================================================
// HELPER SVG ICONS
// ============================================================================

function GoogleGIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

function FrameCorner({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={style} className={`text-[#C5A16A] ${className}`}>
      <path d="M2 10V4C2 2.89543 2.89543 2 4 2H10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="5" cy="5" r="1.5" fill="currentColor" />
    </svg>
  );
}

// ============================================================================
// VERIFIED GOOGLE REVIEWS DATA
// ============================================================================
const GOOGLE_REVIEWS_DATA = [
  {
    id: "g-rev-1",
    author: "Raman Sharma",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    date: "2 weeks ago",
    badge: "Local Guide • 42 reviews",
    occasion: "1st Birthday Party",
    cakeName: "Masha & Bear 3D Theme Cake",
    cakeImage: REAL_PHOTOS.cakeMashaBear,
    text: "Ordered a custom Masha and the Bear cake for my daughter's first birthday in Dinanagar. The fondant detailing was magical and the cake was so soft and fresh! 100% pure butter quality was evident in every single bite. Best bakery in Gurdaspur district!",
  },
  {
    id: "g-rev-2",
    author: "Gurpreet Singh",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    date: "1 month ago",
    badge: "Verified Customer",
    occasion: "25th Silver Anniversary",
    cakeName: "Romantic Heart Calendar Cake",
    cakeImage: REAL_PHOTOS.cakeRomanticHeart,
    text: "The heart-shaped calendar cake with golden roses was the showstopper of our parents' 25th anniversary celebration. Fresh Belgian chocolate truffle inside, completely eggless, delivered right on time. Thank you Manoj ji and the entire Karshni team!",
  },
  {
    id: "g-rev-3",
    author: "Pooja Mahajan",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    date: "3 weeks ago",
    badge: "Local Guide",
    occasion: "Grand Wedding Reception",
    cakeName: "Luxury Tulip Ribbon Bow Cake",
    cakeImage: REAL_PHOTOS.cakeTulipBow,
    text: "A truly royal masterpiece. The sugar tulip flowers and delicate draped ribbon looked like something from an international French patisserie. All our wedding guests were asking where we ordered it from. Highly recommended!",
  },
  {
    id: "g-rev-4",
    author: "Amit Mehra",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    date: "A month ago",
    badge: "Verified Patron",
    occasion: "7th Birthday Celebration",
    cakeName: "McLaren Racetrack Supercar Cake",
    cakeImage: REAL_PHOTOS.cakeSupercar,
    text: "My son is obsessed with supercars, and Karshni Bakers built an entire racetrack cake with a custom car on top. Kids were ecstatic! Flavor was rich Belgian chocolate, not overly sweet, just perfect.",
  },
  {
    id: "g-rev-5",
    author: "Simranjit Kaur",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    rating: 5,
    date: "2 months ago",
    badge: "Verified Customer",
    occasion: "Daily Patisserie Visit",
    cakeName: "Fresh Fruit Tarts & Belgian Brownies",
    cakeImage: REAL_PHOTOS.tarts,
    text: "Whenever I visit Shree Ram Market, stopping at Karshni is a must. Their fruit tarts, warm croissants, and fudge brownies are unmatched. You can taste the purity of real dairy butter.",
  },
];

// ============================================================================
// SIGNATURE CAKES CURATED SHOWCASE (SECTION 4)
// ============================================================================
const SIGNATURE_CAKE_CATEGORIES = [
  {
    id: "sig-cat-birthday",
    title: "Birthday Milestone Cakes",
    category: "Birthday Cakes",
    description: "Joyful handcrafted number cakes, woodland themes, and custom cartoon marvels for kids & adults.",
    image: REAL_PHOTOS.cakeMashaBear,
    price: "From ₹999",
    tag: "Bestseller",
    flavour: "Belgian Chocolate Truffle / Vanilla Fruit",
  },
  {
    id: "sig-cat-chocolate",
    title: "Belgian Chocolate Noir",
    category: "Chocolate Cakes",
    description: "Layers of moist Dutch cocoa sponge bathed in rich Belgian ganache, topped with fresh berries & macarons.",
    image: "/images/cakes/cake-belgian-chocolate-noir.jpg",
    price: "From ₹1,199",
    tag: "Chef Special",
    flavour: "70% Valrhona Dark Cacao",
  },
  {
    id: "sig-cat-anniversary",
    title: "Romantic Heart Calendar",
    category: "Anniversary Cakes",
    description: "Sculpted velvet heart with crimson sugar roses, custom milestone date plaque, and 24K edible gold leaf.",
    image: REAL_PHOTOS.cakeRomanticHeart,
    price: "From ₹1,299",
    tag: "Romantic",
    flavour: "Red Velvet Cream Cheese",
  },
  {
    id: "sig-cat-designer",
    title: "Luxury Tulip Ribbon Bow",
    category: "Designer Cakes",
    description: "Satin-finish white fondant draped in handcrafted sugarcraft ribbon bow with miniature tulip buds.",
    image: REAL_PHOTOS.cakeTulipBow,
    price: "From ₹1,499",
    tag: "Haute Couture",
    flavour: "Madagascar Vanilla Bean & White Truffle",
  },
  {
    id: "sig-cat-custom",
    title: "Supercar Track & Theme",
    category: "Custom Cakes",
    description: "Bespoke 3D sculptural themes tailored to your passion — racing tracks, toyboxes, characters & milestones.",
    image: REAL_PHOTOS.cakeSupercar,
    price: "From ₹1,299",
    tag: "Custom 3D",
    flavour: "Choice of 8 Artisan Flavours",
  },
];

// ============================================================================
// SPECIAL OCCASIONS DATA (SECTION 8)
// ============================================================================
const SPECIAL_OCCASIONS = [
  {
    id: "occ-birthday",
    title: "Birthdays",
    subtitle: "Every Age Deserves Sweetness",
    description: "From a baby's 1st birthday theme to grand 50th golden milestones, we design cakes that make eyes sparkle.",
    image: REAL_PHOTOS.cakeMashaBear,
    servings: "6 to 50+ Guests",
    popularFlavour: "Belgian Chocolate Truffle",
    leadTime: "Same Day or 24h for 3D",
  },
  {
    id: "occ-anniversary",
    title: "Anniversaries & Engagements",
    subtitle: "Celebrating Timeless Love",
    description: "Heart-shaped cakes with romantic hand-piped roses, custom wedding date plaques, and edible gold leaf shimmer.",
    image: REAL_PHOTOS.cakeRomanticHeart,
    servings: "4 to 30 Guests",
    popularFlavour: "Red Velvet & Cream Cheese",
    leadTime: "Order 24h in Advance",
  },
  {
    id: "occ-wedding",
    title: "Weddings & Grand Receptions",
    subtitle: "Stately Centerpiece Creations",
    description: "Multi-tiered architectural masterpieces with cascading sugarcraft florals, velvet textures, and custom monograms.",
    image: REAL_PHOTOS.cakeTulipBow,
    servings: "50 to 300+ Guests",
    popularFlavour: "Belgian Truffle & Vanilla Bean",
    leadTime: "Book 3–7 Days Ahead",
  },
  {
    id: "occ-corporate",
    title: "Corporate & Milestones",
    subtitle: "Celebrate Team Victories",
    description: "Custom corporate logo cakes, retirement celebrations, opening parties, and festive gift boxes.",
    image: "/images/bakery/luxury-royal-gift-hamper.jpg",
    servings: "10 to 100+ Guests",
    popularFlavour: "Assorted Pastry & Cake Platters",
    leadTime: "24–48h Notice",
  },
];

// ============================================================================
// INSTAGRAM SHOWCASE DATA (SECTION 11)
// ============================================================================
// Add exact Instagram /p/... or /reel/... post URLs in `postUrl` to deep-link individual posts
const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: REAL_PHOTOS.cakeTulipBow,
    badge: "IG Post",
    title: "Luxury Tulip Ribbon Bow Cake",
    location: "Karshni Baker's, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Handcrafted white satin ribbon bow cake dotted with delicate pink tulip buds on a golden base ✨ #KarshniBakers #DesignerCakes",
  },
  {
    id: "ig-2",
    image: REAL_PHOTOS.cakeRomanticHeart,
    badge: "IG Post",
    title: "Romantic Heart & Calendar Cake",
    location: "Shree Ram Market, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Celebrating special dates with custom golden lettering, fresh red roses & an edible calendar plaque ❤️ #KarshniLove #CustomCakes",
  },
  {
    id: "ig-3",
    image: REAL_PHOTOS.cakeMashaBear,
    badge: "IG Reel",
    title: "Masha & The Bear Custom Cake",
    location: "Karshni Baker's, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Sweet woodland Masha & The Bear birthday cake custom-crafted in pink cream with floral accents 🐻🌸 #Dinanagar #BirthdayCake",
  },
  {
    id: "ig-4",
    image: REAL_PHOTOS.bakeryCounter,
    badge: "IG Post",
    title: "Karshni Baker's & Cafe Counter",
    location: "Shree Ram Market, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Welcome to Karshni Baker's & Cafe! Fresh celebration cakes ready daily on our Dinanagar counter 🎂✨ #KarshniBakersAndCafe",
  },
  {
    id: "ig-5",
    image: REAL_PHOTOS.cakeSupercar,
    badge: "IG Reel",
    title: "Blue McLaren Supercar Cake",
    location: "Dinanagar, Punjab",
    postUrl: BRAND.instagramUrl,
    caption: "Custom sky-blue supercar racing theme cake with chequered flags & age topper for milestone birthdays 🏎️🏁 #KidsParty #ThemeCakes",
  },
  {
    id: "ig-6",
    image: REAL_PHOTOS.cakeKanishToybox,
    badge: "IG Post",
    title: "Playful Toybox & Football Cake",
    location: "Karshni Baker's, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Hand-sculpted fondant airplane, teddy bear, football & car topper made fresh for little Kanish 🧸⚽ #FondantCake #Dinanagar",
  },
  {
    id: "ig-7",
    image: "/images/luxury-cake-craft.jpg",
    badge: "IG Reel",
    title: "Hand-Piped Two-Tier Chocolate Berry Cake",
    location: "Karshni Kitchen, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Finishing a two-tier dark chocolate ganache celebration cake with fresh berries, cream swirls & edible gold leaf ✨🍫 #KarshniBakers #CakeArt",
  },
  {
    id: "ig-8",
    image: "/images/cakes/cake-belgian-drip-clean.jpg",
    badge: "IG Post",
    title: "Belgian Chocolate Drip & Macaron Royale",
    location: "Shree Ram Market, Dinanagar",
    postUrl: BRAND.instagramUrl,
    caption: "Rich Belgian chocolate ganache drip crowned with French macarons, fresh berries & gold leaf in Dinanagar 🍫🍓 #ChocolateCake #KarshniBakers",
  },
];

// ============================================================================
// SECTION 12 – BOUTIQUE MAP ATELIER DATA
// ============================================================================
const DINANAGAR_ROUTE_ORIGINS = [
  {
    id: "bank",
    label: "Punjab & Sind Bank",
    shortLabel: "P&S Bank",
    query: "Punjab and Sind Bank, Dinanagar, Punjab 143531",
    eta: "1 min walk",
    distance: "50 m",
    note: "Right next door inside Shree Ram Market",
  },
  {
    id: "railway",
    label: "Dinanagar Railway Station",
    shortLabel: "Railway Stn",
    query: "Dinanagar Railway Station, Punjab",
    eta: "3 mins drive",
    distance: "900 m",
    note: "Straight onto Dinanagar JT Road",
  },
  {
    id: "bus",
    label: "Dinanagar Bus Stand",
    shortLabel: "Bus Stand",
    query: "Dinanagar Bus Stand, Punjab",
    eta: "4 mins drive",
    distance: "1.2 km",
    note: "Via GT Road → Shree Ram Market",
  },
  {
    id: "gurdaspur",
    label: "Gurdaspur City",
    shortLabel: "Gurdaspur",
    query: "Gurdaspur, Punjab",
    eta: "20 mins drive",
    distance: "14 km",
    note: "Direct highway route via NH-54",
  },
  {
    id: "pathankot",
    label: "Pathankot City",
    shortLabel: "Pathankot",
    query: "Pathankot, Punjab",
    eta: "30 mins drive",
    distance: "24 km",
    note: "NH-54 South exit into Dinanagar",
  },
] as const;

const ATELIER_TOUR_VIEWS = [
  {
    id: "counter",
    label: "Counter",
    title: "Warm Cake & Pastry Counter",
    badge: "Fresh Counter • Daily 9:00 AM",
    src: REAL_PHOTOS.bakeryCounter,
    caption: "Walk straight up to our chilled celebration cake & fresh pastry showcase.",
  },
  {
    id: "showcase",
    label: "Showcase",
    title: "Bespoke Theme Cake Gallery",
    badge: "Shree Ram Market, JT Road",
    src: REAL_PHOTOS.bakeryDisplay,
    caption: "Explore handcrafted custom theme cakes, gourmet brownies & gift hampers.",
  },
  {
    id: "interior",
    label: "Boutique",
    title: "Dinanagar Storefront Entrance",
    badge: "Near Punjab & Sind Bank",
    src: REAL_PHOTOS.bakeryWide,
    caption: "Step inside Karshni Baker's — easy market access & personalized consultation.",
  },
] as const;

export function CinematicBakeryExperience() {
  // Modal & Interactive states
  const [customizerProduct, setCustomizerProduct] = useState<BakeryProductItem | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] = useState<string>("All");
  const [activeGalleryCategory, setActiveGalleryCategory] = useState<string>("All");
  const [selectedLightboxPhoto, setSelectedLightboxPhoto] = useState<GalleryPhoto | null>(null);

  // Section 12: Interactive Map Atelier Console State
  const [mapLens, setMapLens] = useState<"street" | "satellite" | "atelier">("street");
  const [selectedOriginId, setSelectedOriginId] = useState<string>("bank");
  const [isWarmMapFilter, setIsWarmMapFilter] = useState<boolean>(true);
  const [activeTourIndex, setActiveTourIndex] = useState<number>(0);
  const [mapAddressCopied, setMapAddressCopied] = useState<boolean>(false);
  const [isBakeryOpenNow, setIsBakeryOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const totalMinutes = now.getHours() * 60 + now.getMinutes();
      setIsBakeryOpenNow(totalMinutes >= 540 && totalMinutes <= 1290); // 9:00 AM – 9:30 PM
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const activeRouteOrigin =
    DINANAGAR_ROUTE_ORIGINS.find((origin) => origin.id === selectedOriginId) ??
    DINANAGAR_ROUTE_ORIGINS[0];
  const activeTourView = ATELIER_TOUR_VIEWS[activeTourIndex] ?? ATELIER_TOUR_VIEWS[0];
  const mapDestinationQuery = "Karshni Bakers, Shree Ram Market, Dinanagar, Punjab 143531";
  const embeddedMapSrc =
    mapLens === "satellite"
      ? `https://maps.google.com/maps?q=${encodeURIComponent(mapDestinationQuery)}&t=h&z=18&ie=UTF8&iwloc=&output=embed`
      : `https://maps.google.com/maps?q=${encodeURIComponent(mapDestinationQuery)}&t=m&z=16&ie=UTF8&iwloc=&output=embed`;
  const originDirectionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    activeRouteOrigin.query,
  )}&destination=${encodeURIComponent(mapDestinationQuery)}`;
  const gpsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    mapDestinationQuery,
  )}`;

  const handleCopyMapAddress = () => {
    const formatted = `${BRAND.name}\n${BRAND.address}\nGoogle Maps: ${BRAND.mapsUrl}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(formatted).then(() => {
        setMapAddressCopied(true);
        setTimeout(() => setMapAddressCopied(false), 2600);
      });
    }
  };

  // Embedded Custom Cake Experience Form State (Section 6)
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formFlavour, setFormFlavour] = useState("Belgian Chocolate Truffle");
  const [formWeight, setFormWeight] = useState("2-lb");
  const [formOccasion, setFormOccasion] = useState("Birthday Party");
  const [formDate, setFormDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0] ?? "";
  });
  const [formNotes, setFormNotes] = useState("");
  const [formImagePreview, setFormImagePreview] = useState<string | null>(null);
  const [formImageName, setFormImageName] = useState<string>("");
  const [formImageFile, setFormImageFile] = useState<File | null>(null);
  const [formImagePngBlob, setFormImagePngBlob] = useState<Blob | null>(null);
  const [formPhotoCopied, setFormPhotoCopied] = useState(false);
  const [formOrderSentBanner, setFormOrderSentBanner] = useState(false);

  // Review Track Ref for smooth horizontal scroll
  const reviewTrackRef = useRef<HTMLDivElement>(null);

  // Section 7: Karshni Standards Carousel State & Ref
  const pillarsScrollRef = useRef<HTMLDivElement>(null);
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [isPillarsPaused, setIsPillarsPaused] = useState(false);

  useEffect(() => {
    if (isPillarsPaused) return;
    const timer = setInterval(() => {
      setActivePillarIndex((prev) => {
        const next = (prev + 1) % 5;
        if (pillarsScrollRef.current) {
          const container = pillarsScrollRef.current;
          const card = container.children[next] as HTMLElement | undefined;
          if (card) {
            container.scrollTo({
              left: card.offsetLeft - 16,
              behavior: "smooth",
            });
          }
        }
        return next;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [isPillarsPaused]);

  const handlePillarSelect = (index: number) => {
    setActivePillarIndex(index);
    setIsPillarsPaused(true);
    if (pillarsScrollRef.current) {
      const card = pillarsScrollRef.current.children[index] as HTMLElement | undefined;
      if (card) {
        pillarsScrollRef.current.scrollTo({
          left: card.offsetLeft - 16,
          behavior: "smooth",
        });
      }
    }
  };

  const handleReviewScroll = (direction: "left" | "right") => {
    if (!reviewTrackRef.current) return;
    const scrollAmount = 360;
    reviewTrackRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Section 11: Live GPU-Composited Sliding Instagram Feed (60/120fps Butter Smooth)
  const igTrackRef = useRef<HTMLDivElement>(null);
  const igOffsetRef = useRef(0);
  const igVelocityRef = useRef(0.044);
  const igStepDeltaRef = useRef(0);
  const igPausedRef = useRef(false);
  const igDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    lock: null as "x" | "y" | null,
    moved: false,
  });
  const igResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const igSwipeResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isIgHoverOrTouchPaused, setIsIgHoverOrTouchPaused] = useState(false);
  const [isIgUserPaused, setIsIgUserPaused] = useState(false);
  const [likedIgPosts, setLikedIgPosts] = useState<Record<string, boolean>>({});
  const [savedIgPosts, setSavedIgPosts] = useState<Record<string, boolean>>({});
  const [heartBurstPostId, setHeartBurstPostId] = useState<string | null>(null);

  const isIgSlidingPaused = isIgHoverOrTouchPaused || isIgUserPaused;

  useEffect(() => {
    igPausedRef.current = isIgSlidingPaused;
  }, [isIgSlidingPaused]);

  useEffect(() => {
    return () => {
      if (igResumeTimerRef.current) clearTimeout(igResumeTimerRef.current);
      if (igSwipeResetTimerRef.current) clearTimeout(igSwipeResetTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let frameId: number;
    let lastTime = performance.now();

    const animateGlide = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      const track = igTrackRef.current;
      const drag = igDragRef.current;

      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          // Ease cruise velocity smoothly down to 0 when paused/dragging or up to 44px/s when gliding
          const targetCruise = igPausedRef.current || (drag.active && drag.lock === "x") ? 0 : 0.044;
          const ease = 1 - Math.exp(-dt * 0.0055);
          igVelocityRef.current += (targetCruise - igVelocityRef.current) * ease;

          if (!(drag.active && drag.lock === "x")) {
            igOffsetRef.current += igVelocityRef.current * dt;

            // Smooth spring coasting for finger swipe inertia & arrow clicks
            if (Math.abs(igStepDeltaRef.current) > 0.05) {
              const step = igStepDeltaRef.current * (1 - Math.exp(-dt * 0.009));
              igOffsetRef.current += step;
              igStepDeltaRef.current -= step;
            } else {
              igStepDeltaRef.current = 0;
            }
          }

          while (igOffsetRef.current >= halfWidth) igOffsetRef.current -= halfWidth;
          while (igOffsetRef.current < 0) igOffsetRef.current += halfWidth;

          track.style.transform = `translate3d(${-igOffsetRef.current.toFixed(3)}px, 0, 0)`;
        }
      }

      frameId = requestAnimationFrame(animateGlide);
    };

    frameId = requestAnimationFrame(animateGlide);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const pauseIgTemporarily = () => {
    setIsIgHoverOrTouchPaused(true);
    if (igResumeTimerRef.current) clearTimeout(igResumeTimerRef.current);
  };

  const resumeIgAfterDelay = (delayMs = 2000) => {
    if (igResumeTimerRef.current) clearTimeout(igResumeTimerRef.current);
    igResumeTimerRef.current = setTimeout(() => {
      setIsIgHoverOrTouchPaused(false);
    }, delayMs);
  };

  const handleIgTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    if (igSwipeResetTimerRef.current) clearTimeout(igSwipeResetTimerRef.current);
    igDragRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastTime: performance.now(),
      velocity: 0,
      lock: null,
      moved: false,
    };
    igStepDeltaRef.current = 0;
    pauseIgTemporarily();
  };

  const handleIgTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    const drag = igDragRef.current;
    if (!touch || !drag.active) return;

    const totalDx = touch.clientX - drag.startX;
    const totalDy = touch.clientY - drag.startY;

    if (!drag.lock) {
      if (Math.abs(totalDx) > 7 && Math.abs(totalDx) > Math.abs(totalDy)) {
        drag.lock = "x";
        drag.moved = true;
      } else if (Math.abs(totalDy) > 7 && Math.abs(totalDy) >= Math.abs(totalDx)) {
        drag.lock = "y";
        return;
      } else {
        return;
      }
    }

    if (drag.lock === "x") {
      const now = performance.now();
      const dt = Math.max(now - drag.lastTime, 8);
      const dx = touch.clientX - drag.lastX;
      drag.velocity = drag.velocity * 0.4 + (dx / dt) * 0.6;
      drag.lastX = touch.clientX;
      drag.lastTime = now;
      drag.moved = true;

      igOffsetRef.current -= dx;
      const track = igTrackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          while (igOffsetRef.current >= halfWidth) igOffsetRef.current -= halfWidth;
          while (igOffsetRef.current < 0) igOffsetRef.current += halfWidth;
          track.style.transform = `translate3d(${-igOffsetRef.current.toFixed(3)}px, 0, 0)`;
        }
      }
    }
  };

  const handleIgTouchEnd = () => {
    const drag = igDragRef.current;
    if (drag.lock === "x") {
      const coast = Math.max(-520, Math.min(520, -drag.velocity * 220));
      igStepDeltaRef.current = coast;
    }
    drag.active = false;
    drag.lock = null;
    igSwipeResetTimerRef.current = setTimeout(() => {
      igDragRef.current.moved = false;
    }, 60);
    resumeIgAfterDelay(2200);
  };

  const handleIgArrowSlide = (direction: "left" | "right") => {
    pauseIgTemporarily();
    igStepDeltaRef.current += direction === "left" ? -310 : 310;
    resumeIgAfterDelay(2600);
  };

  const toggleLikeIgPost = (id: string, uniqueKey?: string) => {
    setLikedIgPosts((prev) => {
      const nextLiked = !prev[id];
      if (nextLiked) {
        setHeartBurstPostId(uniqueKey ?? id);
        setTimeout(() => {
          setHeartBurstPostId((cur) => (cur === (uniqueKey ?? id) ? null : cur));
        }, 900);
      }
      return { ...prev, [id]: nextLiked };
    });
  };

  const toggleSaveIgPost = (id: string) => {
    setSavedIgPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Image Upload Handler for Section 6
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormImageName(file.name);
      setFormImageFile(file);
      setFormPhotoCopied(false);
      setFormOrderSentBanner(false);
      const reader = new FileReader();
      reader.onload = () => {
        setFormImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      void convertImageFileToPngBlob(file).then((blob) => {
        setFormImagePngBlob(blob);
      });
    }
  };

  const handleRemoveUploadedImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFormImageFile(null);
    setFormImagePngBlob(null);
    setFormImageName("");
    setFormImagePreview(null);
    setFormPhotoCopied(false);
    setFormOrderSentBanner(false);
  };

  const buildCustomOrderMessage = () => {
    const weightMap: Record<string, string> = {
      "1-lb": "1 Pound (0.5 Kg)",
      "2-lb": "2 Pound (1.0 Kg)",
      "3-lb": "3 Pound (1.5 Kg)",
      "4-lb": "4 Pound (2.0 Kg)",
      "5-lb-plus": "5+ Pound (Multi-Tier)",
    };

    let msg = `*NEW CUSTOM CAKE ENQUIRY — KARSHNI BAKERS*\n`;
    msg += `------------------------------------\n`;
    msg += `👤 *Customer Name:* ${formName.trim() || "Guest"}\n`;
    msg += `📞 *Phone / WhatsApp:* ${formPhone.trim() || "Provided on chat"}\n`;
    msg += `🎂 *Occasion:* ${formOccasion}\n`;
    msg += `🍫 *Flavour:* ${formFlavour}\n`;
    msg += `⚖️ *Weight / Size:* ${weightMap[formWeight] || formWeight}\n`;
    msg += `📅 *Required Date:* ${formDate}\n`;
    if (formNotes.trim()) {
      msg += `✍️ *Plaque Message / Notes:* ${formNotes.trim()}\n`;
    }
    if (formImageName) {
      msg += `📷 *Design Reference Photo:* ${formImageName} (Pasted / Attached below)\n`;
    }
    msg += `------------------------------------\n`;
    msg += `Please confirm availability and share final quote for Dinanagar delivery / pickup.`;
    return msg;
  };

  const handleCopyUploadedPhoto = async () => {
    const ok = await copyPngBlobToClipboard(formImagePngBlob);
    setFormPhotoCopied(ok);
  };

  const handleMobileShareWithPhoto = async () => {
    if (!formImageFile) return;
    const msg = buildCustomOrderMessage();
    const res = await nativeShareImageWithText(formImageFile, msg);
    if (res === "shared") {
      setFormOrderSentBanner(true);
    }
  };

  // Submit Embedded Custom Cake Order to WhatsApp (copies photo to clipboard + opens WhatsApp)
  const handleCustomOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildCustomOrderMessage();

    if (formImagePngBlob) {
      void copyPngBlobToClipboard(formImagePngBlob).then((ok) => {
        setFormPhotoCopied(ok);
      });
    }

    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setFormOrderSentBanner(true);
  };

  // Direct WhatsApp Inquiry for any item
  const handleWhatsAppOrder = (itemTitle: string, price?: string, category?: string) => {
    const text = `Hello Karshni Bakers! I would like to order / inquire about: *${itemTitle}* ${price ? `(${price})` : ""} from your ${category || "Bakery"} menu in Dinanagar. Please confirm availability.`;
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  // Open full Modal customizer
  const openCustomizer = (product: BakeryProductItem) => {
    setCustomizerProduct(product);
    setIsCustomizerOpen(true);
  };

  // Filtered menu products
  const filteredProducts = activeMenuCategory === "All"
    ? BAKERY_PRODUCTS
    : BAKERY_PRODUCTS.filter((p) => p.category === activeMenuCategory);

  // Filtered gallery photos
  const filteredGallery = activeGalleryCategory === "All"
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter((p) => p.category.includes(activeGalleryCategory));

  return (
    <div className="w-full bg-[#F7F0E5] text-[#392820] selection:bg-[#C5A16A] selection:text-[#392820]">

      {/* ====================================================================
          SECTION 3 – ABOUT KARSHNI BAKERS & FOUNDER MANOJ KUMAR SHOWCASE
          Warm Cream (#F7F0E5) & Chocolate Brown (#493126) Editorial
          ==================================================================== */}
      <section id="about" className="relative w-full py-20 lg:py-28 bg-[#F7F0E5] border-b border-[#C5A16A]/40 overflow-hidden">
        {/* Subtle decorative background watermarks */}
        <div className="absolute -left-20 top-20 text-[18vw] font-serif font-black text-[#493126]/[0.03] select-none pointer-events-none leading-none">
          CRAFT
        </div>
        <div className="absolute -right-20 bottom-10 text-[18vw] font-serif font-black text-[#493126]/[0.03] select-none pointer-events-none leading-none">
          PURITY
        </div>

        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Sparkles size={13} className="text-[#493126]" />
              <span>Section 03 • The Bakery Story</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
              Baking with Passion & Purity.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-3 leading-relaxed">
              Founded in Dinanagar, Karshni Bakers is dedicated to the purest art of European patisserie, slow-churned dairy butter, and celebration cakes that turn sweet moments into lifelong memories.
            </p>
          </div>

          {/* Master Founder Showcase Card: Manoj Kumar */}
          <div className="w-full rounded-3xl bg-[#180C06] text-[#EFE3D2] border-2 border-[#C5A16A]/50 p-6 sm:p-10 lg:p-14 shadow-2xl relative overflow-hidden mb-16">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[radial-gradient(circle,_rgba(217,191,162,0.25)_0%,_transparent_70%)] pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[radial-gradient(circle,_rgba(107,68,53,0.35)_0%,_transparent_70%)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Royal Gilded Frame with Manoj Kumar's Portrait */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="relative group p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#2D160C] via-[#1F0E07] to-[#120703] border-4 border-[#C5A16A] shadow-[0_20px_50px_rgba(0,0,0,0.85)] max-w-sm w-full">
                  {/* Antique Frame Corner Ornaments */}
                  <FrameCorner className="absolute top-2 left-2" />
                  <FrameCorner className="absolute top-2 right-2 rotate-90" />
                  <FrameCorner className="absolute bottom-2 left-2 -rotate-90" />
                  <FrameCorner className="absolute bottom-2 right-2 rotate-180" />

                  {/* Inner Cream Passe-Partout Matting */}
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#EFE3D2] border border-[#C5A16A]/70 shadow-inner">
                    <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#24130A]">
                      <img
                        src="/images/owner-manoj-kumar.jpg"
                        alt="Manoj Kumar — Founder & Master Craftsman of Karshni Bakers"
                        className="w-full h-full object-cover object-top select-none transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Engraved Heavy Brass Plaque */}
                  <div className="mt-4 py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#C5A16A] via-[#F7F0E5] to-[#C5A16A] text-[#392820] text-center shadow-md border border-[#8C5E35]/40">
                    <p className="font-serif text-xs sm:text-sm font-bold tracking-[0.16em] uppercase">
                      Manoj Kumar
                    </p>
                    <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#493126]">
                      Founder & Master Craftsman
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Founder's Story, Craftsmanship Pillars & Actions */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A16A]/20 border border-[#C5A16A]/40 text-[#C5A16A] text-xs font-semibold tracking-wider uppercase mb-2">
                    <Award size={13} />
                    <span>The Heart of Karshni Bakers</span>
                  </div>
                  <h3 className="font-gurmukhi-serif text-xl sm:text-3xl lg:text-[2rem] text-[#FFF8EE] font-semibold">
                    “ਹਰ ਕੇਕ, ਪਿਆਰ ਤੇ <span className="text-[#DFC085]">100% ਸ਼ੁੱਧ ਮੱਖਣ</span> ਨਾਲ ਬਣਾਈ ਇੱਕ ਖੂਬਸੂਰਤ ਕਲਾ ਹੈ।”
                  </h3>
                  <p className="font-gurmukhi-sans text-sm sm:text-base text-[#EFE3D2]/85 mt-3.5 max-w-2xl">
                    ਮਨੋਜ ਕੁਮਾਰ ਦੀ ਸੋਚ ਨਾਲ ਦੀਨਾਨਗਰ ਦੀ ਪਛਾਣ — ਬਿਨਾਂ ਕਿਸੇ ਪ੍ਰੀਮਿਕਸ ਜਾਂ ਮਿਲਾਵਟ ਦੇ, ਸਿਰਫ਼ ਸ਼ੁੱਧ ਡੇਅਰੀ ਮੱਖਣ, ਬੈਲਜੀਅਨ ਚਾਕਲੇਟ ਤੇ ਦਿਲੋਂ ਬਣਾਈ ਮਿਠਾਸ।
                  </p>
                </div>

                {/* Craftsmanship Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A16A]/50 transition-colors">
                    <span className="text-[#C5A16A] font-serif text-lg font-bold block mb-1">100%</span>
                    <h4 className="text-xs font-semibold text-white tracking-wide uppercase">Pure Dairy Butter</h4>
                    <p className="text-[11px] text-[#EFE3D2]/70 mt-1">Zero margarine, zero artificial cake premixes.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A16A]/50 transition-colors">
                    <span className="text-[#C5A16A] font-serif text-lg font-bold block mb-1">70%</span>
                    <h4 className="text-xs font-semibold text-white tracking-wide uppercase">Belgian Dark Cocoa</h4>
                    <p className="text-[11px] text-[#EFE3D2]/70 mt-1">Rich Valrhona and imported chocolate ganache.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A16A]/50 transition-colors">
                    <span className="text-[#C5A16A] font-serif text-lg font-bold block mb-1">Bespoke</span>
                    <h4 className="text-xs font-semibold text-white tracking-wide uppercase">3D Sculptural Art</h4>
                    <p className="text-[11px] text-[#EFE3D2]/70 mt-1">Custom fondant ribbons, characters & dates.</p>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-3">
                  <a
                    href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hello Manoj Kumar ji! I would like to consult with you about designing a custom milestone cake for an upcoming celebration.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C5A16A] via-[#F7F0E5] to-[#C5A16A] text-[#392820] text-xs font-bold tracking-wider uppercase shadow-[0_4px_20px_rgba(217,191,162,0.4)] hover:scale-105 active:scale-95 transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>Connect with Manoj Kumar on WhatsApp</span>
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href={`tel:${BRAND.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 text-xs font-semibold tracking-wider uppercase transition-all"
                  >
                    <Phone size={14} className="text-[#C5A16A]" />
                    <span>Call Store: {BRAND.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Luxury Bakery Craft & Atmosphere (3 High-End Editorial Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-luxury-3d rounded-2xl overflow-hidden p-3 bg-[#E8D8C4]">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#C5A16A]/30 mb-3">
                <img
                  src="/images/luxury-fresh-pastries.jpg"
                  alt="Artisan Pastries & Golden Croissants — Karshni Bakers"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="px-2 pb-1">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#493126]">Oven-Fresh Daily</span>
                <h4 className="font-serif text-lg font-medium text-[#392820] mt-0.5">Artisan Pastries & Croissants</h4>
                <p className="text-xs text-[#392820]/75 mt-1 leading-relaxed">
                  Slow-baked European butter croissants, glossy berry custard tarts, and delicate breakfast bakes crafted fresh every morning.
                </p>
              </div>
            </div>

            <div className="card-luxury-3d rounded-2xl overflow-hidden p-3 bg-[#E8D8C4]">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#C5A16A]/30 mb-3">
                <img
                  src="/images/luxury-bakery-cafe.jpg"
                  alt="Barista Coffee & Warm Patisserie — Karshni Cafe Dinanagar"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="px-2 pb-1">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#493126]">Boutique Cafe</span>
                <h4 className="font-serif text-lg font-medium text-[#392820] mt-0.5">Barista Coffee & Brownies</h4>
                <p className="text-xs text-[#392820]/75 mt-1 leading-relaxed">
                  Specialty rosetta latte art, velvety hot chocolate, and warm Belgian fudge brownies in a welcoming, cozy ambience.
                </p>
              </div>
            </div>

            <div className="card-luxury-3d rounded-2xl overflow-hidden p-3 bg-[#E8D8C4]">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#C5A16A]/30 mb-3">
                <img
                  src="/images/luxury-cake-craft.jpg"
                  alt="Master Pastry Chef Decorating Celebration Cake"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="px-2 pb-1">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#493126]">Master Atelier</span>
                <h4 className="font-serif text-lg font-medium text-[#392820] mt-0.5">Handmade Milestone Cakes</h4>
                <p className="text-xs text-[#392820]/75 mt-1 leading-relaxed">
                  Every tiered celebration cake is hand-sculpted to order with 100% pure butter, 24K edible gold leaf, and bespoke sugarcraft.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4 – SIGNATURE CAKES CURATED SHOWCASE
          Soft Ivory (#EFE3D2) with 5 Main Cake Categories
          ==================================================================== */}
      <section id="signature-gallery" className="relative w-full py-20 lg:py-28 bg-[#EFE3D2] border-b border-[#C5A16A]/40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                <Sparkles size={13} className="text-[#493126]" />
                <span>Section 04 • Signature Creations</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
                Celebrated Celebration Cakes
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2 max-w-xl">
                Explore our signature birthday, anniversary, chocolate, designer, and bespoke custom theme creations.
              </p>
            </div>
            <a
              href="#custom-cake"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#493126] text-[#FFF8EE] text-xs font-bold tracking-wider uppercase hover:bg-[#35231D] transition-all self-start md:self-auto cursor-pointer"
            >
              <span>Build Custom Cake</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 5-Card Grid of Signature Cake Styles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SIGNATURE_CAKE_CATEGORIES.map((cakeItem) => (
              <div
                key={cakeItem.id}
                className="card-luxury-3d rounded-3xl overflow-hidden bg-[#E8D8C4] border border-[#C5A16A] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden bg-[#F7F0E5]">
                    <img
                      src={cakeItem.image}
                      alt={cakeItem.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#493126]/90 text-white text-[11px] font-semibold tracking-wider uppercase backdrop-blur-sm shadow-md">
                      {cakeItem.tag}
                    </div>
                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#E8D8C4]/95 text-[#493126] border border-[#C5A16A] text-[11px] font-bold tracking-wider shadow-sm">
                      {cakeItem.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#493126] block mb-1">
                      {cakeItem.category}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-[#392820] group-hover:text-[#493126] transition-colors">
                      {cakeItem.title}
                    </h3>
                    <p className="text-xs text-[#392820]/80 mt-2 leading-relaxed">
                      {cakeItem.description}
                    </p>
                    <div className="mt-3.5 pt-3 border-t border-[#C5A16A]/50 flex items-center gap-1.5 text-xs text-[#493126] font-medium">
                      <Sparkles size={13} className="text-[#C5A16A]" />
                      <span>{cakeItem.flavour}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppOrder(cakeItem.title, cakeItem.price, cakeItem.category)}
                    className="w-full py-3 px-4 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <MessageCircle size={14} />
                    <span>Inquire on WhatsApp</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}

            {/* 6th Card: Custom 3D Bespoke Cake Atelier (Upgraded with Rich Imagery, Micro-Animations & Dual Actions) */}
            <div className="card-luxury-3d rounded-3xl overflow-hidden bg-gradient-to-br from-[#2D180F] via-[#20100A] to-[#140804] border-2 border-[#C5A16A]/80 flex flex-col justify-between group shadow-2xl relative">
              {/* Antique Corner Filigree Ornaments */}
              <FrameCorner className="absolute top-2 left-2 z-20 pointer-events-none opacity-80" />
              <FrameCorner className="absolute top-2 right-2 z-20 rotate-90 pointer-events-none opacity-80" />

              <div>
                {/* 1:1 Aspect Ratio Master Visual Stage with Hover Zoom & Floating Badges */}
                <div className="relative aspect-square w-full overflow-hidden bg-[#170B06]">
                  <img
                    src="/images/cakes/bespoke-cake-atelier.jpg"
                    alt="Master Artisan Decorating Bespoke Cake from Reference Photo"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 will-change-transform"
                  />

                  {/* Gradient Vignette Overlays for Maximum Contrast & Atmosphere */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20100A] via-transparent to-black/30 pointer-events-none" />

                  {/* Top-Left: Sparkling Gold Atelier Pill */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#180C06]/90 border border-[#C5A16A]/70 text-[#C5A16A] text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg flex items-center gap-1.5">
                    <Sparkles size={11} className="text-[#DFC085] animate-sparkle-twinkle" />
                    <span>Bespoke Atelier</span>
                  </div>

                  {/* Top-Right: Chef Consultation Badge */}
                  <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#C5A16A] text-[#24130A] text-[11px] font-bold tracking-wider uppercase shadow-md">
                    Custom 3D Art
                  </div>

                  {/* Bottom Image Overlay Pill with Shimmer Sweep */}
                  <div className="absolute bottom-3 inset-x-3.5">
                    <div className="relative overflow-hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#140804]/90 backdrop-blur-md border border-[#C5A16A]/60 text-[#FFF8EE] text-[11px] font-medium shadow-lg w-full justify-center">
                      <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer-sweep pointer-events-none" />
                      <span className="text-[#DFC085]">✦</span>
                      <span>Pinterest & Instagram Reference Friendly</span>
                      <span className="text-[#DFC085]">✦</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C5A16A]">
                      Bespoke Milestone Studio
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Kitchen
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-white group-hover:text-[#DFC085] transition-colors leading-tight">
                    Have a Unique Design in Mind?
                  </h3>

                  <p className="text-xs text-[#EFE3D2]/85 mt-2 leading-relaxed">
                    Share any photo from Instagram or Pinterest, or describe your vision. Master craftsman Manoj Kumar sculpts it with 100% pure butter and culinary perfection.
                  </p>

                  {/* 3 Craft Pillars */}
                  <div className="mt-4 pt-3.5 border-t border-[#C5A16A]/30 grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[10px] font-semibold text-[#DFC085] block">Any Theme</span>
                      <span className="text-[9px] text-[#EFE3D2]/70 block mt-0.5">3D / Cartoon / Floral</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[10px] font-semibold text-[#DFC085] block">Pure Butter</span>
                      <span className="text-[9px] text-[#EFE3D2]/70 block mt-0.5">100% Pure Dairy</span>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[10px] font-semibold text-[#DFC085] block">Direct WhatsApp</span>
                      <span className="text-[9px] text-[#EFE3D2]/70 block mt-0.5">Instant Quote</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="p-6 pt-0 space-y-2.5">
                <a
                  href="#custom-cake"
                  className="group/btn relative overflow-hidden w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#C5A16A] via-[#E8D8C4] to-[#C5A16A] hover:from-[#DFC085] hover:to-[#B97942] text-[#24130A] text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_4px_25px_rgba(197,161,106,0.6)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  <Upload size={14} className="transition-transform group-hover/btn:-translate-y-0.5" />
                  <span>Upload Design Reference</span>
                  <ArrowRight size={13} className="transition-transform group-hover/btn:translate-x-1" />
                  <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer-sweep pointer-events-none" />
                </a>

                <a
                  href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                    "Hello Manoj Kumar ji! I have a unique cake design reference photo from Pinterest/Instagram that I would like to create with Karshni Bakers. Please review!"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-white/10 hover:bg-[#25D366] text-white hover:text-white border border-[#C5A16A]/50 hover:border-[#25D366] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
                  </span>
                  <MessageCircle size={14} className="text-[#DFC085] group-hover:text-white" />
                  <span>Consult Manoj Kumar on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5 – COMPLETE BAKERY MENU
          Warm Cream (#F7F0E5) with Category Filters & Product Grid
          ==================================================================== */}
      <section id="menu" className="relative w-full py-20 lg:py-28 bg-[#F7F0E5] border-b border-[#C5A16A]/40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Utensils size={13} className="text-[#493126]" />
              <span>Section 05 • Complete Bakery Menu</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
              Oven-Fresh Daily Delights
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2">
              From signature cakes and European pastries to fudgy brownies, cookies, breads, and barista coffee.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
            <button
              type="button"
              onClick={() => setActiveMenuCategory("All")}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeMenuCategory === "All"
                  ? "bg-[#493126] text-[#FFF8EE] shadow-md scale-105"
                  : "bg-[#E8D8C4] text-[#392820] hover:bg-[#C5A16A]/40 border border-[#C5A16A]/60"
              }`}
            >
              All Items ({BAKERY_PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = BAKERY_PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveMenuCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    activeMenuCategory === cat
                      ? "bg-[#493126] text-[#FFF8EE] shadow-md scale-105"
                      : "bg-[#E8D8C4] text-[#392820] hover:bg-[#C5A16A]/40 border border-[#C5A16A]/60"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Active Category Special Banner for Gift Hampers */}
          {activeMenuCategory === "Gift Hampers" && (
            <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#35231D] via-[#2A1710] to-[#35231D] border-2 border-[#C5A16A] text-[#FFF8EE] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#DFC085] block mb-1">
                  ✦ Bespoke Celebration Gifting & Bulk Favours ✦
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-white font-medium">
                  Planning Wedding Favours or Festive Gift Packets?
                </h4>
                <p className="text-xs text-[#EFE3D2]/85 mt-1 max-w-xl">
                  We customize keepsake boxes, satin ribbons, and artisan treats (macarons, cookies, brownies & chocolates) tailored to your theme and guest count in Dinanagar.
                </p>
              </div>
              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                  "Hello Manoj Kumar ji! I would like to enquire about bulk custom Gift Packets / Hampers for a wedding or family celebration in Dinanagar."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-5 py-2.5 rounded-full bg-[#C5A16A] hover:bg-[#DFC085] text-[#24130A] text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Enquire Bulk Gifting</span>
              </a>
            </div>
          )}

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="card-luxury-3d rounded-2xl overflow-hidden bg-[#E8D8C4] border border-[#C5A16A] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE3D2]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {product.dietary && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#180C06]/85 backdrop-blur-sm text-[#C5A16A] text-[10px] font-semibold uppercase tracking-wider">
                        {product.dietary}
                      </span>
                    )}
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#E8D8C4] text-[#493126] border border-[#C5A16A] text-[10px] font-bold">
                      {product.priceNote}
                    </span>
                  </div>

                  <div className="p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#493126]">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-lg font-medium text-[#392820] mt-0.5 line-clamp-1 group-hover:text-[#493126] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#392820]/75 mt-1.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppOrder(product.name, product.priceNote, product.category)}
                    className="w-full py-2.5 px-3 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    <MessageCircle size={13} />
                    <span>Order on WhatsApp</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6 – CUSTOM CAKE EXPERIENCE (Interactive Builder)
          Soft Ivory (#EFE3D2) with Embedded Design, Reference Upload & WhatsApp
          ==================================================================== */}
      <section id="custom-cake" className="relative w-full py-20 lg:py-28 bg-[#EFE3D2] border-b border-[#C5A16A]/40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Sparkles size={13} className="text-[#493126]" />
              <span>Section 06 • Custom Cake Atelier</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
              Design Your Dream Cake
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2">
              Select your flavour, weight, date, and upload a design photo from your phone or gallery. Our master bakers in Dinanagar will craft it to perfection.
            </p>
          </div>

          {/* Form Card */}
          <div className="max-w-4xl mx-auto bg-[#E8D8C4] border-2 border-[#C5A16A] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl">
            <form onSubmit={handleCustomOrderSubmit} className="space-y-8">
              {/* Row 1: Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Sukhman Singh"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="e.g. 98150 94145"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  />
                </div>
              </div>

              {/* Row 2: Flavour & Occasion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    Cake Flavour *
                  </label>
                  <select
                    value={formFlavour}
                    onChange={(e) => setFormFlavour(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  >
                    <option value="Belgian Chocolate Truffle">Belgian Chocolate Truffle (70% Valrhona)</option>
                    <option value="Red Velvet Cream Cheese">Red Velvet & Cream Cheese</option>
                    <option value="Grand Black Forest & Cherries">Grand Black Forest & Kirsch Cherries</option>
                    <option value="Golden Butterscotch Crunch">Golden Butterscotch & Praline</option>
                    <option value="Fresh Pineapple & Seasonal Fruit">Fresh Pineapple & Tropical Fruit</option>
                    <option value="Madagascar Vanilla Bean">Madagascar Vanilla Bean</option>
                    <option value="Rich Coffee Mocha">Rich Coffee Mocha</option>
                    <option value="Custom Flavour Request">Other / Custom Flavour</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    Occasion / Theme *
                  </label>
                  <select
                    value={formOccasion}
                    onChange={(e) => setFormOccasion(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  >
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Anniversary & Romance">Anniversary & Romance</option>
                    <option value="Wedding & Engagement">Wedding & Engagement</option>
                    <option value="Luxury Gift Hampers & Return Favours">Luxury Gift Hampers & Return Favours</option>
                    <option value="Kids Theme / Cartoon">Kids Theme / Cartoon</option>
                    <option value="Baby Shower / Welcome">Baby Shower / Welcome</option>
                    <option value="Milestone / Corporate">Milestone / Corporate Celebration</option>
                    <option value="Other Special Moment">Other Special Moment</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Cake Weight / Size Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                  Select Weight / Size *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { id: "1-lb", label: "1 Pound", serves: "3–5 Guests" },
                    { id: "2-lb", label: "2 Pound", serves: "6–10 Guests", popular: true },
                    { id: "3-lb", label: "3 Pound", serves: "12–15 Guests" },
                    { id: "4-lb", label: "4 Pound", serves: "18–20 Guests" },
                    { id: "5-lb-plus", label: "5+ Lb Multi-Tier", serves: "Grand Event" },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setFormWeight(w.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        formWeight === w.id
                          ? "bg-[#493126] text-[#FFF8EE] border-[#493126] shadow-md scale-102"
                          : "bg-white text-[#392820] border-[#C5A16A] hover:bg-[#F7F0E5]"
                      }`}
                    >
                      <span className="font-bold text-sm block">{w.label}</span>
                      <span className="text-[10px] opacity-75 block mt-0.5">{w.serves}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Required Date & Special Plaque Text */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    Required Delivery / Pickup Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                    Message to Pipe on Cake Plaque
                  </label>
                  <input
                    type="text"
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    placeholder="e.g. Happy 25th Anniversary Mom & Dad"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A16A] text-[#392820] text-sm focus:outline-none focus:ring-2 focus:ring-[#493126]"
                  />
                </div>
              </div>

              {/* Row 5: Reference Image Upload from Gallery */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#493126] mb-2">
                  Upload Reference Photo (From your Phone or Computer Gallery)
                </label>
                <div className="p-6 rounded-2xl bg-white border-2 border-dashed border-[#C5A16A] text-center hover:border-[#493126] transition-colors relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  {formImagePreview ? (
                    <div className="flex flex-col items-center relative z-10">
                      <div className="w-28 h-28 rounded-xl overflow-hidden border-2 border-[#493126] mb-3 shadow-md">
                        <img src={formImagePreview} alt="Reference Preview" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-xs font-semibold text-[#493126]">{formImageName}</span>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[11px] text-[#392820]/65">Tap box to replace photo</span>
                        <button
                          type="button"
                          onClick={handleRemoveUploadedImage}
                          className="text-[11px] font-bold text-red-700 hover:underline cursor-pointer relative z-20"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-[#F7F0E5] text-[#493126] flex items-center justify-center mb-2">
                        <Upload size={20} />
                      </div>
                      <span className="text-sm font-semibold text-[#392820]">Click to upload design image from gallery</span>
                      <span className="text-xs text-[#392820]/60 mt-1">PNG, JPG, WebP supported • Auto-copied for instant WhatsApp paste</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="text-center pt-2 space-y-3">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] font-bold text-xs uppercase tracking-[0.18em] shadow-xl hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle size={18} />
                    <span>
                      {formImagePreview
                        ? "Send Order & Copy Photo for WhatsApp"
                        : "Send Custom Cake Order on WhatsApp"}
                    </span>
                    <ArrowRight size={16} />
                  </button>

                  {formImageFile && canNativeShareImageFile(formImageFile) && (
                    <button
                      type="button"
                      onClick={() => void handleMobileShareWithPhoto()}
                      className="w-full sm:w-auto px-6 py-4 rounded-full bg-gradient-to-r from-[#C5A16A] via-[#DFC085] to-[#C5A16A] text-[#24130A] font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Share2 size={16} />
                      <span>Share Photo + Message (Mobile)</span>
                    </button>
                  )}
                </div>

                {formOrderSentBanner && formImagePreview && (
                  <div className="max-w-xl mx-auto p-3.5 rounded-2xl bg-[#FFF8EE] border border-[#C5A16A] shadow-md flex flex-col sm:flex-row items-center gap-3 text-left">
                    <img
                      src={formImagePreview}
                      alt="Copied preview"
                      className="w-12 h-12 rounded-lg object-cover border border-[#493126] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#392820] flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                        <span>
                          {formPhotoCopied
                            ? "Photo copied! Press Ctrl+V / Paste in WhatsApp chat to attach it."
                            : "WhatsApp opened! Tap Copy Photo below or attach directly inside chat."}
                        </span>
                      </p>
                      <p className="text-[10px] text-[#796253] mt-0.5">
                        WhatsApp web links only carry text automatically — pasting (`Ctrl+V`) sends the exact image right underneath!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyUploadedPhoto()}
                      className="shrink-0 px-3 py-1.5 rounded-full bg-[#493126] text-[#FFF8EE] text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer hover:bg-[#35231D]"
                    >
                      <Copy size={11} />
                      <span>{formPhotoCopied ? "Copied" : "Copy Photo"}</span>
                    </button>
                  </div>
                )}

                <p className="text-[11px] text-[#392820]/70 mt-1">
                  Direct kitchen review with master baker Manoj Kumar • Immediate response via WhatsApp
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 7 – WHY CHOOSE US (Compact, Animated & Living Suite)
          Warm Cream (#F7F0E5) with Ambient Gold Dust & Active Card Glow
          ==================================================================== */}
      <section id="why-choose-us" className="relative w-full py-10 sm:py-14 bg-[#F7F0E5] border-b border-[#C5A16A]/40 overflow-hidden">
        {/* Ambient Floating Golden Orbs in Background */}
        <div className="absolute top-2 left-10 w-24 h-24 rounded-full bg-[#C5A16A]/10 blur-xl animate-ambient-drift pointer-events-none" />
        <div className="absolute bottom-4 right-12 w-32 h-32 rounded-full bg-[#DFC085]/15 blur-2xl animate-ambient-drift pointer-events-none" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-gradient-to-r from-transparent via-[#C5A16A]/15 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Header — Compact & Punchy with Live Pulse */}
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-2 shadow-sm animate-gold-border-flow">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A16A] animate-ping" />
              <ShieldCheck size={13} className="text-[#493126]" />
              <span>The Karshni Standard</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#493126] tracking-tight">
              Why Dinanagar Chooses Karshni
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#392820]/75 mt-1 leading-relaxed">
              5 sacred kitchen promises crafted into every celebration cake & artisan bake.
            </p>
          </div>

          {/* Cards Track with Live Staggered Shimmers & Mobile Auto-Scroll */}
          <div className="relative">
            <div
              ref={pillarsScrollRef}
              onMouseEnter={() => setIsPillarsPaused(true)}
              onMouseLeave={() => setIsPillarsPaused(false)}
              onTouchStart={() => setIsPillarsPaused(true)}
              className="flex lg:grid lg:grid-cols-5 gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-x-visible pb-3 pt-1 px-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
            >
              {[
                {
                  num: "01",
                  tag: "100% PURE",
                  icon: Award,
                  title: "Pure Dairy Butter",
                  desc: "Slow-churned pure dairy butter & fresh farm cream. Zero dalda, zero margarine, zero compromise.",
                  highlight: "Zero Hydrogenated Fats",
                  image: "/images/standards/pure-dairy-butter.jpg",
                },
                {
                  num: "02",
                  tag: "BELGIAN",
                  icon: Flame,
                  title: "Belgian Chocolate",
                  desc: "Real imported cocoa solids and 70% Valrhona dark chocolate for an authentic melt-in-mouth finish.",
                  highlight: "70% Valrhona Cacao",
                  image: "/images/standards/belgian-chocolate.jpg",
                },
                {
                  num: "03",
                  tag: "SAME DAY",
                  icon: Clock,
                  title: "Baked Fresh Daily",
                  desc: "Every milestone cake is baked freshly on your event day. Oven-warm craft, never pre-frozen.",
                  highlight: "Bespoke Oven Fresh",
                  image: "/images/standards/baked-fresh-daily.jpg",
                },
                {
                  num: "04",
                  tag: "3D ART",
                  icon: Sparkles,
                  title: "Handmade Sugar Art",
                  desc: "Sculpted ribbon bows, character figures, and delicate date plaques crafted by master artists.",
                  highlight: "Fondant & Sugarcraft",
                  image: "/images/standards/handmade-sugar-art.jpg",
                },
                {
                  num: "05",
                  tag: "WHITE GLOVE",
                  icon: Truck,
                  title: "Punctual Delivery",
                  desc: "Carefully transported in reinforced luxury boxes across Dinanagar & neighboring towns.",
                  highlight: "Reinforced Cake Box",
                  image: "/images/standards/luxury-safe-delivery.jpg",
                },
              ].map((pillar, idx) => {
                const isActive = activePillarIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => handlePillarSelect(idx)}
                    className={`w-[240px] sm:w-[260px] lg:w-auto shrink-0 snap-center rounded-2xl p-3 sm:p-3.5 text-left flex flex-col justify-between group transition-all duration-500 relative overflow-hidden cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-b from-[#FFF8EE] via-[#EFE3D2] to-[#E8D8C4] border-2 border-[#C5A16A] shadow-[0_10px_35px_rgba(197,161,106,0.35)] scale-[1.02]"
                        : "bg-gradient-to-b from-[#EFE3D2] to-[#E8D8C4] border border-[#C5A16A]/70 hover:border-[#C5A16A] shadow-md hover:-translate-y-1 hover:shadow-lg"
                    }`}
                  >
                    {/* Live Diagonal Shimmer Light Sweep (Always Running with Staggered Wave) */}
                    <div
                      className="absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none animate-pillar-shimmer z-20"
                      style={{ animationDelay: `${idx * 0.9}s` }}
                    />

                    <div>
                      {/* 1. Culinary Image Showcase Window with Floating Badge & Vignette */}
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#24130A] mb-3 shadow-inner">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          loading="lazy"
                          className={`w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform ${
                            isActive ? "scale-110 animate-image-breathe" : "group-hover:scale-110"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

                        {/* Top-Left: Mini Pill Tag */}
                        <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#180C06]/85 backdrop-blur-sm border border-[#C5A16A]/60 text-[#DFC085] text-[9px] font-bold tracking-wider uppercase">
                          <pillar.icon size={11} className="text-[#DFC085]" />
                          <span>{pillar.tag}</span>
                        </div>

                        {/* Top-Right: Number Pill */}
                        <span className="absolute top-2 right-2 z-10 px-1.5 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-[#DFC085] font-serif text-[11px] font-bold">
                          {pillar.num}
                        </span>
                      </div>

                      {/* 2. Text Details */}
                      <h3
                        className={`font-serif text-base sm:text-lg font-medium leading-snug transition-colors mb-1 ${
                          isActive ? "text-[#493126] font-semibold" : "text-[#392820]"
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#392820]/80 leading-relaxed line-clamp-2">
                        {pillar.desc}
                      </p>
                    </div>

                    {/* 3. Bottom Micro Highlight Pill with Twinkling Sparkle */}
                    <div className="mt-3 pt-2.5 border-t border-[#C5A16A]/30 flex items-center gap-1.5 text-[10px] font-semibold text-[#493126]">
                      <Sparkles
                        size={10}
                        className={`text-[#C5A16A] ${isActive ? "animate-spin" : "animate-sparkle-twinkle"}`}
                        style={{ animationDuration: "3s" }}
                      />
                      <span>{pillar.highlight}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile / Tablet Interactive Controls: Prev/Next & Glowing Dot Indicators */}
            <div className="flex lg:hidden items-center justify-between gap-3 mt-3 px-2">
              <button
                type="button"
                onClick={() => handlePillarSelect((activePillarIndex - 1 + 5) % 5)}
                className="w-7 h-7 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
                aria-label="Previous standard"
              >
                <ChevronLeft size={14} />
              </button>

              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handlePillarSelect(i)}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      activePillarIndex === i
                        ? "w-6 h-2 bg-[#493126] shadow-sm"
                        : "w-2 h-2 bg-[#C5A16A]/50 hover:bg-[#C5A16A]"
                    }`}
                    aria-label={`Go to standard ${i + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => handlePillarSelect((activePillarIndex + 1) % 5)}
                className="w-7 h-7 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
                aria-label="Next standard"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8 – SPECIAL OCCASIONS
          Soft Ivory (#EFE3D2) with Occasion Cards
          ==================================================================== */}
      <section id="occasions" className="relative w-full py-20 lg:py-28 bg-[#EFE3D2] border-b border-[#C5A16A]/40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Gift size={13} className="text-[#493126]" />
              <span>Section 08 • Special Occasions</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
              Cakes for Every Milestone
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2">
              Every milestone deserves a bespoke centerpiece crafted to honor the joy of the moment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIAL_OCCASIONS.map((occ) => (
              <div
                key={occ.id}
                className="card-luxury-3d rounded-2xl overflow-hidden bg-[#E8D8C4] border border-[#C5A16A] flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F0E5]">
                    <img
                      src={occ.image}
                      alt={occ.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#392820]/60 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-white font-serif text-xl font-medium">
                      {occ.title}
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#493126] uppercase tracking-wider block mb-1">
                      {occ.subtitle}
                    </span>
                    <p className="text-xs text-[#392820]/80 leading-relaxed mt-1">
                      {occ.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#C5A16A]/50 space-y-1 text-[11px] text-[#392820]/70">
                      <div><strong className="text-[#493126]">Servings:</strong> {occ.servings}</div>
                      <div><strong className="text-[#493126]">Best Flavour:</strong> {occ.popularFlavour}</div>
                      <div><strong className="text-[#493126]">Notice:</strong> {occ.leadTime}</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppOrder(occ.title, undefined, "Special Occasions")}
                    className="w-full py-2.5 px-3 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    <MessageCircle size={13} />
                    <span>Inquire for {occ.title}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 9 – PHOTO GALLERY WITH LIGHTBOX MODAL
          Rich Chocolate (#35231D) Contrast Backdrop + Animated Patisserie Art
          ==================================================================== */}
      <section
        id="gallery"
        className="relative w-full py-20 lg:py-28 bg-gradient-to-b from-[#2A1913] via-[#35231D] to-[#23140F] border-y border-[#C5A16A]/55 overflow-hidden"
      >
        {/* Slow-Panning Animated Bakery Photography Backdrop Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <img
            src="/images/gallery/gal-8-patisserie-lounge.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-[0.18] mix-blend-luminosity animate-gallery-bg-pan"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A1913]/92 via-[#35231D]/82 to-[#22120D]/95" />
          {/* Ambient Drifting Champagne Gold Light Orbs */}
          <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-[#C5A16A]/18 blur-3xl animate-ambient-drift" />
          <div
            className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#DFC085]/14 blur-3xl animate-ambient-drift"
            style={{ animationDelay: "2.5s" }}
          />
          <div
            className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full bg-[#B97942]/18 blur-3xl animate-ambient-drift"
            style={{ animationDelay: "4.5s" }}
          />
        </div>

        {/* Luminous Gold Hairline Accents */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#DFC085]/70 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#DFC085]/70 to-transparent pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#493126]/85 border border-[#C5A16A]/75 text-[#DFC085] text-xs font-semibold tracking-[0.2em] uppercase mb-3 shadow-[0_0_18px_rgba(197,161,106,0.25)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFC085] animate-ping" />
              <Sparkles size={13} className="text-[#DFC085]" />
              <span>Section 09 • Visual Gallery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#FFF8EE] tracking-tight">
              A Glimpse into <span className="italic text-[#DFC085]">Our Atelier</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#EFE3D2]/85 mt-2">
              Curated showcase of bespoke celebration cakes, golden croissants, fudge brownies, and warm patisserie ambience.
            </p>
          </div>

          {/* Gallery Category Filter */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap mb-10">
            {["All", "Cakes", "Pastries", "Ambience"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveGalleryCategory(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  activeGalleryCategory === tab
                    ? "bg-gradient-to-r from-[#DFC085] via-[#C5A16A] to-[#DFC085] text-[#24130A] font-bold shadow-[0_4px_20px_rgba(197,161,106,0.45)] scale-105"
                    : "bg-[#493126]/70 text-[#EFE3D2] hover:bg-[#493126] hover:text-white border border-[#C5A16A]/45 hover:border-[#DFC085]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Responsive Editorial Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredGallery.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedLightboxPhoto(photo)}
                className="card-luxury-3d group rounded-2xl overflow-hidden bg-gradient-to-b from-[#FFF8EE] to-[#EFE3D2] border-2 border-[#C5A16A]/80 hover:border-[#DFC085] cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.42)] hover:shadow-[0_18px_42px_rgba(223,192,133,0.35)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24130A]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#180C06]/55 via-transparent to-black/15 opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#180C06]/85 border border-[#C5A16A]/60 text-[#DFC085] text-[10px] font-semibold uppercase tracking-wider">
                    {photo.category}
                  </span>

                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#FFF8EE]/95 text-[#493126] text-[10px] font-bold flex items-center gap-1 shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Eye size={11} />
                    <span>View</span>
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#FFF8EE] to-[#EFE3D2]">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-medium text-[#392820] group-hover:text-[#493126] leading-snug transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#796253] line-clamp-2 mt-1 leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 10 – CUSTOMER REVIEWS (Google 5-Star Reviews)
          Soft Ivory (#EFE3D2) with Google Rating & Horizontal Card Track
          ==================================================================== */}
      <section id="reviews" className="relative w-full py-20 lg:py-28 bg-[#EFE3D2] border-b border-[#C5A16A]/40">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10">
          {/* Header & Google Rating Badge */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                <GoogleGIcon size={14} />
                <span>Section 10 • Google 5-Star Reviews</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
                Loved by Dinanagar Patrons
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2">
                Real customer feedback from celebrations across Dinanagar, Gurdaspur, and beyond.
              </p>
            </div>

            {/* Google Maps Verified Score Card */}
            <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#E8D8C4] border border-[#C5A16A] shadow-sm">
              <GoogleGIcon size={32} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xl font-bold text-[#392820]">4.9</span>
                  <div className="flex text-[#FBBC05]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" stroke="none" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-[#392820]/70 font-medium">Over 280+ Verified Google Reviews</span>
              </div>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 text-xs font-semibold text-[#493126] hover:underline flex items-center gap-1"
              >
                <span>Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Horizontal Sliding Track with Controls */}
          <div className="relative">
            {/* Arrows */}
            <button
              type="button"
              onClick={() => handleReviewScroll("left")}
              aria-label="Previous Reviews"
              className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#C5A16A] text-[#493126] shadow-lg items-center justify-center hover:bg-[#493126] hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => handleReviewScroll("right")}
              aria-label="Next Reviews"
              className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#C5A16A] text-[#493126] shadow-lg items-center justify-center hover:bg-[#493126] hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>

            {/* Track */}
            <div
              ref={reviewTrackRef}
              className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-4 select-none"
              style={{ scrollbarWidth: "none" }}
            >
              {GOOGLE_REVIEWS_DATA.map((rev) => (
                <div
                  key={rev.id}
                  className="card-luxury-3d w-[320px] sm:w-[380px] flex-shrink-0 snap-center rounded-2xl bg-[#E8D8C4] border border-[#C5A16A] p-6 flex flex-col justify-between"
                >
                  <div>
                    {/* Author & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={rev.avatar}
                          alt={rev.author}
                          className="w-11 h-11 rounded-full object-cover border border-[#C5A16A]"
                        />
                        <div>
                          <h4 className="font-serif text-base font-bold text-[#392820]">{rev.author}</h4>
                          <span className="text-[11px] text-[#392820]/60">{rev.badge}</span>
                        </div>
                      </div>
                      <GoogleGIcon size={20} />
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1 text-[#FBBC05] mb-3">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" stroke="none" />
                      ))}
                      <span className="text-xs text-[#392820]/60 ml-2">{rev.date}</span>
                    </div>

                    {/* Review text */}
                    <p className="text-xs text-[#392820]/85 leading-relaxed italic">
                      "{rev.text}"
                    </p>
                  </div>

                  {/* Delivered Cake Reference */}
                  <div className="mt-5 pt-3.5 border-t border-[#C5A16A]/60 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.cakeImage}
                        alt={rev.cakeName}
                        className="w-9 h-9 rounded-lg object-cover border border-[#C5A16A]"
                      />
                      <div>
                        <span className="text-[10px] text-[#493126] font-semibold uppercase block">{rev.occasion}</span>
                        <span className="text-xs font-medium text-[#392820] line-clamp-1">{rev.cakeName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 11 – INSTAGRAM SHOWCASE (Authentic Sliding Post Cards)
          Warm Cream (#F7F0E5) with @karshni_bakers Live Feed Carousel
          ==================================================================== */}
      <section id="instagram" className="relative w-full py-14 lg:py-20 bg-[#F7F0E5] border-b border-[#C5A16A]/40 overflow-hidden">
        {/* Ambient Soft Warm Backdrop Glow */}
        <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-[#F58529]/10 via-[#DD2A7B]/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-0 w-96 h-96 rounded-full bg-[#C5A16A]/15 blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Header Row with Story Gradient Avatar & Follow CTA */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
            <div className="flex items-start sm:items-center gap-4">
              {/* Official Instagram Story Ring Profile Avatar */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-[3px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shadow-lg hover:scale-105 transition-transform"
                aria-label="Open @karshni_bakers on Instagram"
              >
                <div className="p-[2px] rounded-full bg-[#F7F0E5]">
                  <img
                    src={REAL_PHOTOS.logo}
                    alt="Karshni Baker's Instagram Profile"
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover"
                  />
                </div>
              </a>

              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase mb-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#F58529] to-[#DD2A7B] animate-pulse" />
                  <span>Live Instagram Feed</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-medium text-[#493126] tracking-tight flex items-center gap-2 flex-wrap">
                  <span>{BRAND.instagram}</span>
                  <BadgeCheck size={22} className="text-[#0095F6] shrink-0" />
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#392820]/80 mt-1">
                  Fresh cakes, custom hamper boxes & behind-the-scenes stories straight from our Dinanagar kitchen.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#493126] via-[#5C3A2B] to-[#493126] hover:from-[#35231D] hover:to-[#493126] text-[#FFF8EE] text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg hover:scale-[1.02] border border-[#C5A16A]/60"
              >
                <Instagram size={15} className="text-[#DFC085]" />
                <span>Follow on Instagram</span>
                <ExternalLink size={12} className="opacity-80" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Continuous Sliding Instagram Post Feed */}
        <div className="relative max-w-[1440px] mx-auto">
          {/* TOP SLIDING NEON-GOLD LUMINOUS RAIL (Utte Slide) */}
          <div className="ribbon-container relative overflow-hidden bg-gradient-to-r from-[#24130A] via-[#35231D] to-[#24130A] border-y border-[#DFC085]/35 shadow-[0_0_24px_rgba(223,192,133,0.22)] mb-3">
            <div className="h-[2px] w-full bg-gradient-to-r from-[#C5A16A] via-[#F58529] via-[#DD2A7B] to-[#C5A16A] animate-neon-edge" />
            <div className="py-2.5 overflow-hidden">
              <div className="animate-ribbon-left items-center">
                {[
                  { thumb: REAL_PHOTOS.logo, text: "@KARSHNI_BAKERS • LIVE FEED", href: BRAND.instagramUrl, glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.cakeTulipBow, text: "CUSTOM 3D & WEDDING CAKES", href: "#custom-cake", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/bakery/luxury-royal-gift-hamper.jpg", text: "ROYAL GIFT HAMPERS & BOXES", href: "#menu", glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.cakeRomanticHeart, text: "100% PURE DAIRY BUTTER", href: "#why-choose-us", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/cakes/cake-belgian-drip-clean.jpg", text: "BELGIAN CHOCOLATE NOIR", href: "#menu", glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.bakeryCounter, text: "SHREE RAM MARKET • DINANAGAR", href: BRAND.mapsUrl, glow: "text-[#FFF8EE]" },
                  { thumb: REAL_PHOTOS.logo, text: "@KARSHNI_BAKERS • LIVE FEED", href: BRAND.instagramUrl, glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.cakeTulipBow, text: "CUSTOM 3D & WEDDING CAKES", href: "#custom-cake", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/bakery/luxury-royal-gift-hamper.jpg", text: "ROYAL GIFT HAMPERS & BOXES", href: "#menu", glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.cakeRomanticHeart, text: "100% PURE DAIRY BUTTER", href: "#why-choose-us", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/cakes/cake-belgian-drip-clean.jpg", text: "BELGIAN CHOCOLATE NOIR", href: "#menu", glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.bakeryCounter, text: "SHREE RAM MARKET • DINANAGAR", href: BRAND.mapsUrl, glow: "text-[#FFF8EE]" },
                ].map((item, i) => (
                  <a
                    key={`top-rail-${i}`}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="mr-6 sm:mr-9 inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.04] border border-[#DFC085]/35 shadow-[0_0_12px_rgba(223,192,133,0.2)] hover:border-[#F58529]/70 hover:shadow-[0_0_16px_rgba(245,133,41,0.45)] transition-all shrink-0"
                  >
                    <img
                      src={item.thumb}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover ring-1 ring-[#DFC085] shadow-[0_0_8px_rgba(223,192,133,0.7)]"
                    />
                    <span className={`text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase drop-shadow-[0_0_8px_rgba(223,192,133,0.45)] ${item.glow}`}>
                      {item.text}
                    </span>
                    <Sparkles size={10} className="text-[#F58529]" />
                  </a>
                ))}
              </div>
            </div>
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DFC085]/60 to-transparent" />
          </div>

          {/* Desktop Left/Right Floating Gradient Edge Masks */}
          <div className="hidden md:block absolute left-0 top-12 bottom-12 w-16 bg-gradient-to-r from-[#F7F0E5] to-transparent z-20 pointer-events-none" />
          <div className="hidden md:block absolute right-0 top-12 bottom-12 w-16 bg-gradient-to-l from-[#F7F0E5] to-transparent z-20 pointer-events-none" />

          {/* Desktop Quick Arrows */}
          <button
            type="button"
            onClick={() => handleIgArrowSlide("left")}
            aria-label="Previous Instagram Post"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFF8EE]/95 border border-[#C5A16A] text-[#493126] shadow-xl items-center justify-center hover:bg-[#493126] hover:text-[#FFF8EE] transition-all cursor-pointer hover:scale-110 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => handleIgArrowSlide("right")}
            aria-label="Next Instagram Post"
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFF8EE]/95 border border-[#C5A16A] text-[#493126] shadow-xl items-center justify-center hover:bg-[#493126] hover:text-[#FFF8EE] transition-all cursor-pointer hover:scale-110 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>

          {/* Horizontally Sliding Feed Viewport (GPU Composited 60/120fps) */}
          <div
            onMouseEnter={pauseIgTemporarily}
            onMouseLeave={() => resumeIgAfterDelay(700)}
            onTouchStart={handleIgTouchStart}
            onTouchMove={handleIgTouchMove}
            onTouchEnd={handleIgTouchEnd}
            className="overflow-hidden px-4 sm:px-8 py-3 select-none touch-pan-y"
          >
            <div
              ref={igTrackRef}
              onClickCapture={(e) => {
                if (igDragRef.current.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
              className="flex w-max will-change-transform"
              style={{ backfaceVisibility: "hidden" }}
            >
              {[...INSTAGRAM_POSTS, ...INSTAGRAM_POSTS].map((post, loopIdx) => {
                const uniqueKey = `${post.id}-${loopIdx}`;
                const isLiked = Boolean(likedIgPosts[post.id]);
                const isSaved = Boolean(savedIgPosts[post.id]);
                const isBursting = heartBurstPostId === uniqueKey;

                return (
                  <article
                    key={uniqueKey}
                    className="w-[270px] sm:w-[300px] mr-4 sm:mr-5 shrink-0 rounded-2xl bg-[#FFF8EE] border border-[#C5A16A]/80 shadow-[0_10px_28px_rgba(73,49,38,0.08)] hover:shadow-[0_14px_34px_rgba(197,161,106,0.28)] hover:border-[#C5A16A] transition-shadow duration-300 flex flex-col overflow-hidden group relative"
                  >
                  {/* 1. Authentic Instagram Post Header */}
                  <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-[#C5A16A]/25 bg-gradient-to-r from-[#FFF8EE] to-[#F7F0E5]">
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 min-w-0"
                    >
                      <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shrink-0">
                        <div className="p-[1.5px] rounded-full bg-[#FFF8EE]">
                          <img
                            src={REAL_PHOTOS.logo}
                            alt="karshni_bakers"
                            className="w-7 h-7 rounded-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-[#392820] truncate">
                            karshni_bakers
                          </span>
                          <BadgeCheck size={13} className="text-[#0095F6] shrink-0" />
                        </div>
                        <span className="text-[10px] text-[#796253] block truncate">
                          {post.location}
                        </span>
                      </div>
                    </a>

                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${post.title} on Instagram`}
                      className="p-1.5 rounded-full text-[#493126]/70 hover:text-[#392820] hover:bg-[#E8D8C4]/60 transition-colors"
                    >
                      <MoreHorizontal size={16} />
                    </a>
                  </div>

                  {/* 2. Instagram Photo Showcase (Click anywhere on post photo to open directly on Instagram!) */}
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${post.title} on Instagram`}
                    className="relative aspect-square w-full overflow-hidden bg-[#24130A] block cursor-pointer"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Top-Right IG Badge Pill */}
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#180C06]/85 border border-[#C5A16A]/60 text-[#DFC085] text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1 shadow-md">
                      <Instagram size={10} />
                      <span>{post.badge}</span>
                    </span>

                    {/* Heart Burst Animation Overlay when Heart button tapped */}
                    {isBursting && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                        <Heart
                          size={72}
                          className="text-white fill-[#E1306C] drop-shadow-[0_6px_25px_rgba(225,48,108,0.7)] animate-ig-heart-pop"
                        />
                      </div>
                    )}

                    {/* Subtle Bottom Gradient */}
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    <span className="absolute bottom-2 left-3 text-[10px] font-semibold text-white/95 tracking-wide flex items-center gap-1 pointer-events-none">
                      <span>Open on Instagram</span>
                      <ExternalLink size={10} />
                    </span>
                  </a>

                  {/* 3. Authentic Instagram Action Bar (Heart, Inquiry, Share, Bookmark) */}
                  <div className="px-3.5 pt-2.5 pb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => toggleLikeIgPost(post.id, uniqueKey)}
                        aria-label={isLiked ? "Unlike post" : "Like post"}
                        className="transition-transform active:scale-125 cursor-pointer"
                      >
                        <Heart
                          size={20}
                          className={`transition-colors ${
                            isLiked
                              ? "text-[#E1306C] fill-[#E1306C]"
                              : "text-[#392820] hover:text-[#E1306C]"
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsAppOrder(post.title, "Custom Inquiry", "Instagram Showcase")
                        }
                        aria-label={`Inquire about ${post.title} on WhatsApp`}
                        title="Order similar on WhatsApp"
                        className="text-[#392820] hover:text-[#493126] transition-transform hover:scale-110 cursor-pointer"
                      >
                        <MessageCircle size={19} />
                      </button>

                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open on Instagram"
                        className="text-[#392820] hover:text-[#493126] transition-transform hover:scale-110"
                      >
                        <Send size={18} />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaveIgPost(post.id)}
                      aria-label={isSaved ? "Remove bookmark" : "Save post"}
                      className="transition-transform active:scale-125 cursor-pointer"
                    >
                      <Bookmark
                        size={19}
                        className={`transition-colors ${
                          isSaved
                            ? "text-[#493126] fill-[#C5A16A]"
                            : "text-[#392820] hover:text-[#C5A16A]"
                        }`}
                      />
                    </button>
                  </div>

                  {/* 4. Caption & Direct Instagram Link */}
                  <div className="px-3.5 pb-3.5 flex-1 flex flex-col justify-between">
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group/cap"
                    >
                      <div className="text-[11px] font-semibold text-[#493126] mb-1">
                        {isLiked ? "♥ Loved by you & Karshni patrons" : "Handcrafted at Karshni Baker's"}
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#392820]/85 leading-relaxed line-clamp-2 group-hover/cap:text-[#493126] transition-colors">
                        <span className="font-bold text-[#392820] mr-1">karshni_bakers</span>
                        {post.caption}
                      </p>
                    </a>

                    <div className="mt-2.5 pt-2 border-t border-[#C5A16A]/25 flex items-center justify-between gap-2">
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold uppercase tracking-wider text-[#493126] hover:text-[#C5A16A] flex items-center gap-1 transition-colors"
                      >
                        <Instagram size={11} />
                        <span>Open IG Post</span>
                        <ExternalLink size={10} />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsAppOrder(post.title, "Custom Design", "Instagram Showcase")
                        }
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] transition-colors cursor-pointer"
                      >
                        Order Similar
                      </button>
                    </div>
                  </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* BOTTOM COUNTER-SLIDING NEON ROSE-AMBER RAIL (Thale Slide) */}
          <div className="ribbon-container relative overflow-hidden bg-gradient-to-r from-[#24130A] via-[#35231D] to-[#24130A] border-y border-[#DD2A7B]/35 shadow-[0_0_24px_rgba(221,42,123,0.2),0_0_16px_rgba(223,192,133,0.2)] mt-3">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DFC085]/60 to-transparent" />
            <div className="py-2.5 overflow-hidden">
              <div className="animate-ribbon-right items-center">
                {[
                  { thumb: REAL_PHOTOS.cakeSupercar, text: "TAP ANY PHOTO TO OPEN INSTAGRAM", href: BRAND.instagramUrl, glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.cakeMashaBear, text: "KIDS 3D BIRTHDAY CREATIONS", href: "#custom-cake", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/luxury-cake-craft.jpg", text: "ARTISAN SUGAR & FONDANT ART", href: "#custom-cake", glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.cakeKanishToybox, text: "SAME-DAY CELEBRATION CAKES", href: "#menu", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/bakery/wedding-favor-gift-boxes.jpg", text: "WEDDING & RETURN FAVOUR BOXES", href: "#menu", glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.ownerManoj, text: "CRAFTED BY MANOJ KUMAR • WHATSAPP ORDER", href: `https://wa.me/${BRAND.whatsapp}`, glow: "text-[#FFF8EE]" },
                  { thumb: REAL_PHOTOS.cakeSupercar, text: "TAP ANY PHOTO TO OPEN INSTAGRAM", href: BRAND.instagramUrl, glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.cakeMashaBear, text: "KIDS 3D BIRTHDAY CREATIONS", href: "#custom-cake", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/luxury-cake-craft.jpg", text: "ARTISAN SUGAR & FONDANT ART", href: "#custom-cake", glow: "text-[#DFC085]" },
                  { thumb: REAL_PHOTOS.cakeKanishToybox, text: "SAME-DAY CELEBRATION CAKES", href: "#menu", glow: "text-[#FFF8EE]" },
                  { thumb: "/images/bakery/wedding-favor-gift-boxes.jpg", text: "WEDDING & RETURN FAVOUR BOXES", href: "#menu", glow: "text-[#FDE68A]" },
                  { thumb: REAL_PHOTOS.ownerManoj, text: "CRAFTED BY MANOJ KUMAR • WHATSAPP ORDER", href: `https://wa.me/${BRAND.whatsapp}`, glow: "text-[#FFF8EE]" },
                ].map((item, i) => (
                  <a
                    key={`bot-rail-${i}`}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="mr-6 sm:mr-9 inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.04] border border-[#DD2A7B]/40 shadow-[0_0_12px_rgba(221,42,123,0.22)] hover:border-[#DFC085]/80 hover:shadow-[0_0_16px_rgba(223,192,133,0.45)] transition-all shrink-0"
                  >
                    <img
                      src={item.thumb}
                      alt=""
                      className="w-5 h-5 rounded-full object-cover ring-1 ring-[#F58529] shadow-[0_0_8px_rgba(245,133,41,0.6)]"
                    />
                    <span className={`text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase drop-shadow-[0_0_8px_rgba(221,42,123,0.4)] ${item.glow}`}>
                      {item.text}
                    </span>
                    <Heart size={10} className="text-[#DD2A7B] fill-[#DD2A7B]" />
                  </a>
                ))}
              </div>
            </div>
            <div className="h-[2px] w-full bg-gradient-to-r from-[#8134AF] via-[#DD2A7B] via-[#F58529] to-[#DFC085] animate-neon-edge" />
          </div>
        </div>

        {/* Interactive Slider Control Bar */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 mt-4 flex items-center justify-between sm:justify-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleIgArrowSlide("left")}
              aria-label="Slide left"
              className="w-8 h-8 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => setIsIgUserPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-[10px] font-bold uppercase tracking-wider shadow-sm hover:bg-[#C5A16A]/30 transition-colors cursor-pointer"
            >
              {isIgSlidingPaused ? (
                <>
                  <Play size={11} className="fill-current" />
                  <span>Resume Slide</span>
                </>
              ) : (
                <>
                  <Pause size={11} className="fill-current" />
                  <span>Auto-Sliding</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleIgArrowSlide("right")}
              aria-label="Slide right"
              className="w-8 h-8 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronRight size={15} />
            </button>
          </div>
          <span className="hidden sm:inline text-[11px] text-[#796253] font-medium">
            Swipe, hover to pause, or tap ♥ on any creation
          </span>
        </div>
      </section>

      {/* ====================================================================
          SECTION 12 – VISIT OUR BAKERY (INTERACTIVE BOUTIQUE MAP ATELIER)
          Soft Ivory (#EFE3D2) + Bespoke Espresso-Gold Map Console, Live Telemetry & Store Tour
          ==================================================================== */}
      <section id="contact" className="relative w-full py-20 lg:py-28 bg-[#EFE3D2] border-b border-[#C5A16A]/40 overflow-hidden">
        {/* Subtle Architectural Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full bg-[#C5A16A]/15 blur-3xl"
        />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8D8C4] border border-[#C5A16A] text-[#493126] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              <Compass size={13} className="text-[#493126]" />
              <span>Section 12 • Visit Karshni</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#493126] tracking-tight">
              Visit Us in Dinanagar
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#392820]/80 mt-2">
              Switch between live street navigation, aerial satellite view & our Shree Ram Market storefront tour — or plan your exact route below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* Left: Store Information Card */}
            <div className="lg:col-span-5 card-luxury-3d rounded-3xl p-7 sm:p-8 bg-[#E8D8C4] border border-[#C5A16A] flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#493126]">{BRAND.name}</h3>
                    <p className="text-xs text-[#392820]/70 font-medium uppercase tracking-wider mt-0.5">
                      Artisanal Bakery & Custom Cake Atelier
                    </p>
                  </div>

                  {/* Live Store Open Status Chip */}
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      isBakeryOpenNow === true
                        ? "bg-emerald-950/90 text-emerald-300 border-emerald-500/50"
                        : isBakeryOpenNow === false
                          ? "bg-[#392820] text-[#E6C594] border-[#C5A16A]/60"
                          : "bg-[#493126] text-[#F2DCB0] border-[#C5A16A]/50"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isBakeryOpenNow === true
                          ? "bg-emerald-400 animate-pulse"
                          : isBakeryOpenNow === false
                            ? "bg-amber-400"
                            : "bg-[#C5A16A]"
                      }`}
                    />
                    <span>
                      {isBakeryOpenNow === true
                        ? "Open Now • Til 9:30 PM"
                        : isBakeryOpenNow === false
                          ? "Opens 9:00 AM"
                          : "9 AM – 9:30 PM"}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-[#392820]">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#493126] text-[#C5A16A] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <MapPin size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="block text-xs uppercase tracking-wider text-[#493126]">Bakery Address</strong>
                        <button
                          type="button"
                          onClick={handleCopyMapAddress}
                          className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/75 hover:bg-white text-[#493126] border border-[#C5A16A]/70 transition-colors cursor-pointer"
                        >
                          {mapAddressCopied ? <Check size={11} className="text-emerald-700" /> : <Copy size={11} />}
                          <span>{mapAddressCopied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <span className="text-xs leading-relaxed mt-0.5 block">{BRAND.address}</span>
                      <span className="text-[11px] text-[#392820]/65 block mt-0.5">
                        Near Punjab & Sind Bank, Dinanagar JT Road
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#493126] text-[#C5A16A] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <Clock size={16} />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase tracking-wider text-[#493126]">Operating Hours</strong>
                      <span className="text-xs block mt-0.5">{BRAND.hours}</span>
                      <span className="text-[11px] text-[#493126] font-semibold block mt-0.5">{BRAND.days}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#493126] text-[#C5A16A] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <Phone size={16} />
                    </div>
                    <div>
                      <strong className="block text-xs uppercase tracking-wider text-[#493126]">Phone & Orders</strong>
                      <a href={`tel:${BRAND.phoneRaw}`} className="text-xs font-semibold text-[#493126] hover:underline block mt-0.5">
                        {BRAND.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Boutique Service Chips */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {["Custom Cake Desk", "Fresh Counter Pickup", "Same-Day Treats"].map((perk) => (
                    <span
                      key={perk}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBDC]/90 border border-[#C5A16A]/60 text-[11px] font-semibold text-[#493126]"
                    >
                      <Check size={11} className="text-[#8B5A2B]" />
                      {perk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#C5A16A]/60 flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-full bg-[#493126] hover:bg-[#35231D] text-[#FFF8EE] text-xs font-bold tracking-wider uppercase text-center transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Navigation size={14} />
                  <span>Get Directions</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hello Karshni Bakers! I would like to visit your bakery in Shree Ram Market, Dinanagar. Please share directions.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-full bg-white hover:bg-[#F7F0E5] text-[#493126] border border-[#493126] text-xs font-bold tracking-wider uppercase text-center transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: Innovative Espresso-Gold Interactive Map Atelier Console */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#1C0F0A] via-[#140905] to-[#26140D] border-2 border-[#C5A16A] shadow-[0_24px_60px_-15px_rgba(24,12,6,0.42)] p-3 sm:p-4 flex flex-col justify-between gap-3 relative overflow-hidden">
              {/* Top Cockpit Bar: Title & 3-Mode Lens Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-3 w-3 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E6C594] opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C5A16A]" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2DCB0]">
                      Shree Ram Market • Dinanagar
                    </p>
                    <p className="text-[10px] text-[#E6C594]/65 tracking-wider">
                      32.1467° N, 75.4608° E • JT Road Landmark
                    </p>
                  </div>
                </div>

                {/* 3-Way Mode Segmented Control */}
                <div className="inline-flex items-center p-1 rounded-full bg-black/45 border border-[#C5A16A]/40">
                  {[
                    { id: "street" as const, label: "Map", IconComp: MapIcon },
                    { id: "satellite" as const, label: "Satellite", IconComp: Layers },
                    { id: "atelier" as const, label: "Inside View", IconComp: Eye },
                  ].map(({ id, label, IconComp }) => {
                    const active = mapLens === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setMapLens(id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#F2DCB0] to-[#C5A16A] text-[#2A170F] shadow-sm"
                            : "text-[#F2DCB0]/80 hover:text-white"
                        }`}
                      >
                        <IconComp size={12} />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Interactive Viewport (Framed Map OR Storefront Interior Tour) */}
              <div className="relative rounded-2xl overflow-hidden border border-[#C5A16A]/55 bg-[#22120B] h-[340px] sm:h-[395px] flex-1">
                {/* Architectural Corner Gold Accents */}
                <FrameCorner className="pointer-events-none absolute top-2.5 left-2.5 z-20 opacity-85" />
                <FrameCorner className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 rotate-180 opacity-85" />

                {mapLens === "atelier" ? (
                  /* Mode 3: Interactive Boutique Interior Spotlight */
                  <div className="relative w-full h-full">
                    <img
                      key={activeTourView.id}
                      src={activeTourView.src}
                      alt={activeTourView.title}
                      className="absolute inset-0 w-full h-full object-cover animate-gallery-bg-pan"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120703] via-[#120703]/30 to-[#120703]/45" />

                    {/* Top Left Store Badge */}
                    <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#180C06]/85 backdrop-blur-md border border-[#C5A16A]/60 text-[11px] font-semibold text-[#F2DCB0]">
                      <Sparkles size={12} className="text-[#C5A16A]" />
                      <span>{activeTourView.badge}</span>
                    </div>

                    {/* Pulsing Animated Store Pin Overlay */}
                    <div className="hidden sm:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center pointer-events-none">
                      <span className="absolute w-16 h-16 rounded-full border-2 border-[#C5A16A] animate-radar-ring" />
                      <span className="absolute w-16 h-16 rounded-full border border-[#F2DCB0] animate-radar-ring-delayed" />
                      <div className="px-3.5 py-2 rounded-full bg-[#180C06]/90 backdrop-blur-md border border-[#C5A16A] shadow-xl flex items-center gap-2">
                        <MapPin size={14} className="text-[#F2DCB0]" />
                        <span className="text-xs font-bold text-white whitespace-nowrap">
                          {activeTourView.title}
                        </span>
                      </div>
                    </div>

                    {/* Bottom View Caption + Interactive Thumbnail Switcher */}
                    <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="bg-[#180C06]/85 backdrop-blur-md border border-[#C5A16A]/45 rounded-xl px-3.5 py-2.5 max-w-md">
                        <p className="text-xs font-bold text-[#F2DCB0]">{activeTourView.title}</p>
                        <p className="text-[11px] text-[#EFE3D2]/85 mt-0.5 leading-snug">
                          {activeTourView.caption}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {ATELIER_TOUR_VIEWS.map((view, idx) => (
                          <button
                            key={view.id}
                            type="button"
                            onClick={() => setActiveTourIndex(idx)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                              activeTourIndex === idx
                                ? "bg-[#C5A16A] text-[#1D0F09] border-[#F2DCB0]"
                                : "bg-[#180C06]/80 text-[#F2DCB0] border-[#C5A16A]/45 hover:bg-[#2E1910]"
                            }`}
                          >
                            {view.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Modes 1 & 2: Framed Live Google Maps (Street / Satellite) */
                  <>
                    <iframe
                      key={mapLens}
                      title="Karshni Bakers Dinanagar Interactive Google Maps Location"
                      src={embeddedMapSrc}
                      className={`w-full h-full border-0 transition-all duration-500 ${
                        isWarmMapFilter
                          ? "sepia-[0.24] contrast-[1.06] saturate-[0.9] brightness-[0.95]"
                          : "contrast-[1.02]"
                      }`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />

                    {/* Subtle Inner Edge Vignette */}
                    <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(24,12,6,0.35)]" />

                    {/* Top Right Map Mood Filter Toggle (Warm Atelier Gold vs Original Map) */}
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIsWarmMapFilter((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#180C06]/90 hover:bg-[#2A160D] backdrop-blur-md border border-[#C5A16A]/75 text-[#F2DCB0] text-[10px] font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                        title="Switch map aesthetic tint"
                      >
                        <Sparkles size={11} className="text-[#C5A16A]" />
                        <span>{isWarmMapFilter ? "Gold Map Tint" : "True Map Color"}</span>
                      </button>
                    </div>

                    {/* Floating Animated Pin HUD Card (Bottom-Left) */}
                    <div className="absolute bottom-3 left-3 z-20 pointer-events-none max-w-[calc(100%-5.5rem)]">
                      <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#180C06]/92 backdrop-blur-md border border-[#C5A16A]/75 shadow-2xl">
                        <div className="relative flex items-center justify-center w-8 h-8 flex-shrink-0">
                          <span className="absolute inset-0 rounded-full border border-[#C5A16A] animate-radar-ring" />
                          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F2DCB0] to-[#C5A16A] text-[#2A170F] flex items-center justify-center shadow-sm">
                            <MapPin size={14} />
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">Karshni Baker's</p>
                          <p className="text-[10px] text-[#E6C594] truncate">
                            Near Punjab & Sind Bank • JT Road
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Bottom Interactive Landmark Route Telemetry Console */}
              <div className="rounded-2xl bg-gradient-to-br from-[#24130C] to-[#120804] border border-[#C5A16A]/45 p-3.5 sm:p-4 space-y-3">
                {/* Select Starting Landmark Pills */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C594]/85 flex items-center gap-1.5">
                    <Compass size={12} className="text-[#C5A16A]" />
                    <span>Instant Route From Landmark:</span>
                  </span>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
                    {DINANAGAR_ROUTE_ORIGINS.map((origin) => {
                      const active = origin.id === activeRouteOrigin.id;
                      return (
                        <button
                          key={origin.id}
                          type="button"
                          onClick={() => setSelectedOriginId(origin.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                            active
                              ? "bg-[#C5A16A] text-[#1D0F09] border-[#F2DCB0] font-bold shadow-sm"
                              : "bg-white/5 text-[#EFE3D2]/85 border-[#C5A16A]/30 hover:bg-white/10"
                          }`}
                        >
                          {origin.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Animated Golden Signal Telemetry Path + CTAs */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#C5A16A]/25">
                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#F2DCB0] truncate max-w-[130px] sm:max-w-none">
                        {activeRouteOrigin.shortLabel}
                      </span>

                      {/* Animated Route Progress Track */}
                      <div className="relative flex-1 h-1.5 rounded-full bg-[#3A2117] overflow-hidden min-w-[54px]">
                        <div className="absolute inset-0 border-t border-dashed border-[#C5A16A]/45 top-0.5" />
                        <span className="animate-route-signal absolute top-0 bottom-0 w-7 rounded-full bg-gradient-to-r from-transparent via-[#F7E3BD] to-transparent" />
                      </div>

                      <span className="inline-flex items-center gap-1 font-bold text-[#F2DCB0] whitespace-nowrap">
                        <Cake size={12} className="text-[#C5A16A]" />
                        <span>Karshni Baker's</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#E6C594]/80">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-950/75 text-emerald-300 border border-emerald-500/35 font-bold">
                        {activeRouteOrigin.eta}
                      </span>
                      <span className="font-semibold text-[#F2DCB0]">{activeRouteOrigin.distance}</span>
                      <span className="text-[#EFE3D2]/70 truncate">• {activeRouteOrigin.note}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={originDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 md:flex-initial py-2 px-3.5 rounded-full bg-gradient-to-r from-[#F2DCB0] to-[#C5A16A] hover:brightness-110 text-[#1E0F09] text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 shadow-md transition-all whitespace-nowrap"
                    >
                      <Navigation size={12} />
                      <span>Route</span>
                    </a>
                    <a
                      href={gpsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-full bg-white/10 hover:bg-white/20 text-[#F2DCB0] border border-[#C5A16A]/55 text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
                      title="Open live GPS turn-by-turn directions from your exact location"
                    >
                      <LocateFixed size={12} className="text-[#C5A16A]" />
                      <span>My GPS</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          LIGHTBOX MODAL FOR GALLERY
          ==================================================================== */}
      {selectedLightboxPhoto && (
        <div
          className="lightbox-backdrop fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#180C06] border-2 border-[#C5A16A] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLightboxPhoto(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-white hover:text-black flex items-center justify-center transition-all cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            <div className="aspect-[16/10] sm:aspect-[16/9] w-full bg-[#100602]">
              <img
                src={selectedLightboxPhoto.src}
                alt={selectedLightboxPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 bg-[#221008] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C5A16A] font-semibold">
                  {selectedLightboxPhoto.category}
                </span>
                <h3 className="font-serif text-xl text-white font-medium mt-0.5">
                  {selectedLightboxPhoto.title}
                </h3>
                <p className="text-xs text-white/70 mt-1 max-w-xl">
                  {selectedLightboxPhoto.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleWhatsAppOrder(selectedLightboxPhoto.title, undefined, selectedLightboxPhoto.category)}
                className="py-2.5 px-5 rounded-full bg-[#C5A16A] hover:bg-white text-[#392820] text-xs font-bold tracking-wider uppercase flex items-center gap-2 shadow-md transition-all flex-shrink-0 cursor-pointer"
              >
                <MessageCircle size={14} />
                <span>Order This Design</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Cake Customizer Modal */}
      {isCustomizerOpen && (
        <CakeCustomizerModal
          isOpen={isCustomizerOpen}
          onClose={() => setIsCustomizerOpen(false)}
          product={customizerProduct}
        />
      )}
    </div>
  );
}
