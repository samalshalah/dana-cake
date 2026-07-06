export type GalleryImage = {
  slug: string;
  title: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  occasion: string;
  style: string;
  productType: string;
};

export type MenuFeatureCard = {
  title: string;
  eyebrow: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    slug: "floral-cupcake-sweet-table",
    title: "Floral Cupcake Sweet Table",
    alt: "Floral cupcakes with piped frosting and sugar florals on a sweet table",
    src: "/images/dana-cake/gallery/floral-cupcake-sweet-table.webp",
    width: 1600,
    height: 1065,
    occasion: "Birthday",
    style: "Floral",
    productType: "Cupcakes",
  },
  {
    slug: "pastel-tiered-cupcakes",
    title: "Pastel Tiered Cupcakes",
    alt: "Pastel cupcakes with roses and fondant florals on a tiered stand",
    src: "/images/dana-cake/gallery/pastel-tiered-cupcakes.webp",
    width: 1600,
    height: 1065,
    occasion: "Shower",
    style: "Pastel",
    productType: "Cupcakes",
  },
  {
    slug: "wedding-cupcake-tower",
    title: "Wedding Cupcake Tower",
    alt: "Wedding cupcake tower with white frosting, roses, berries, and glass tiers",
    src: "/images/dana-cake/gallery/wedding-cupcake-tower.webp",
    width: 1600,
    height: 1067,
    occasion: "Wedding",
    style: "Floral",
    productType: "Cupcakes",
  },
  {
    slug: "lavender-celebration-cake",
    title: "Lavender Celebration Cake",
    alt: "Blue celebration cake with white drip details and lavender styling",
    src: "/images/dana-cake/gallery/lavender-celebration-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Birthday",
    style: "Pastel",
    productType: "Cakes",
  },
  {
    slug: "rose-cupcake-details",
    title: "Rose Cupcake Details",
    alt: "Rose topped cupcakes with soft blue icing for a wedding dessert display",
    src: "/images/dana-cake/gallery/rose-cupcake-details.webp",
    width: 1600,
    height: 1067,
    occasion: "Wedding",
    style: "Romantic",
    productType: "Cupcakes",
  },
  {
    slug: "champagne-rose-wedding-cake",
    title: "Champagne Rose Wedding Cake",
    alt: "Two tier wedding cake with pink roses, champagne, lace, and candlelight",
    src: "/images/dana-cake/gallery/champagne-rose-wedding-cake.webp",
    width: 1600,
    height: 1066,
    occasion: "Wedding",
    style: "Classic",
    productType: "Wedding Cakes",
  },
  {
    slug: "red-velvet-strawberry-cake",
    title: "Red Velvet Strawberry Cake",
    alt: "Red velvet cake with piped cream and sliced strawberries on a soft table setting",
    src: "/images/dana-cake/gallery/red-velvet-strawberry-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Birthday",
    style: "Modern",
    productType: "Cakes",
  },
  {
    slug: "three-tier-reception-cake",
    title: "Three Tier Reception Cake",
    alt: "Three tier white wedding cake with roses at an indoor reception",
    src: "/images/dana-cake/gallery/three-tier-reception-cake.webp",
    width: 1600,
    height: 1068,
    occasion: "Wedding",
    style: "Minimal",
    productType: "Wedding Cakes",
  },
  {
    slug: "chocolate-cherry-celebration-cake",
    title: "Chocolate Cherry Celebration Cake",
    alt: "Chocolate cherry cake with glossy ganache and fresh cherries",
    src: "/images/dana-cake/gallery/chocolate-cherry-celebration-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Birthday",
    style: "Chocolate",
    productType: "Cakes",
  },
  {
    slug: "dessert-table-cupcakes",
    title: "Dessert Table Cupcakes",
    alt: "Cupcakes with berries arranged on a dessert table with a cake in the background",
    src: "/images/dana-cake/gallery/dessert-table-cupcakes.webp",
    width: 1068,
    height: 1600,
    occasion: "Wedding",
    style: "Dessert Table",
    productType: "Cupcakes",
  },
  {
    slug: "cake-cutting-moment",
    title: "Cake Cutting Moment",
    alt: "Newlyweds cutting a floral wedding cake during the reception",
    src: "/images/dana-cake/gallery/cake-cutting-moment.webp",
    width: 1600,
    height: 1068,
    occasion: "Wedding",
    style: "Classic",
    productType: "Wedding Cakes",
  },
  {
    slug: "strawberry-chocolate-dessert-cake",
    title: "Strawberry Chocolate Dessert Cake",
    alt: "Chocolate dessert cake with fresh strawberries and chocolate shavings",
    src: "/images/dana-cake/gallery/strawberry-chocolate-dessert-cake.webp",
    width: 1600,
    height: 1068,
    occasion: "Everyday",
    style: "Chocolate",
    productType: "Desserts",
  },
  {
    slug: "berry-layer-cake",
    title: "Berry Layer Cake",
    alt: "Layer cake with fresh berries, mint, and whipped frosting",
    src: "/images/dana-cake/gallery/berry-layer-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Birthday",
    style: "Fresh Fruit",
    productType: "Cakes",
  },
  {
    slug: "reception-cake-slicing",
    title: "Reception Cake Slicing",
    alt: "Wedding cake being sliced and served at a reception",
    src: "/images/dana-cake/gallery/reception-cake-slicing.webp",
    width: 1600,
    height: 1067,
    occasion: "Wedding",
    style: "Classic",
    productType: "Wedding Cakes",
  },
  {
    slug: "fig-berry-naked-cake",
    title: "Fig Berry Naked Cake",
    alt: "Naked cake with figs, blueberries, blackberries, and a sliced piece",
    src: "/images/dana-cake/gallery/fig-berry-naked-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Anniversary",
    style: "Fresh Fruit",
    productType: "Cakes",
  },
  {
    slug: "candy-ring-cake",
    title: "Candy Ring Cake",
    alt: "Ring cake with chocolate icing and colorful candy pieces",
    src: "/images/dana-cake/gallery/candy-ring-cake.webp",
    width: 1600,
    height: 1067,
    occasion: "Birthday",
    style: "Whimsical",
    productType: "Cakes",
  },
  {
    slug: "pink-floral-cupcakes",
    title: "Pink Floral Cupcakes",
    alt: "Cupcakes with pink and white floral decorations in lace wrappers",
    src: "/images/dana-cake/gallery/pink-floral-cupcakes.webp",
    width: 1600,
    height: 1068,
    occasion: "Shower",
    style: "Floral",
    productType: "Cupcakes",
  },
  {
    slug: "rustic-cupcake-tower",
    title: "Rustic Cupcake Tower",
    alt: "Rustic cupcake tower with small cakes and piped frosting on wood stands",
    src: "/images/dana-cake/gallery/rustic-cupcake-tower.webp",
    width: 1600,
    height: 1067,
    occasion: "Corporate",
    style: "Rustic",
    productType: "Cupcakes",
  },
  {
    slug: "christmas-gingerbread-cake",
    title: "Christmas Gingerbread Cake",
    alt: "Holiday cake decorated with gingerbread cookies and warm lights",
    src: "/images/dana-cake/gallery/christmas-gingerbread-cake.webp",
    width: 1067,
    height: 1600,
    occasion: "Holiday",
    style: "Seasonal",
    productType: "Seasonal Specials",
  },
  {
    slug: "red-rose-wedding-cakes",
    title: "Red Rose Wedding Cakes",
    alt: "Wedding cakes with red roses, glassware, and reception lighting",
    src: "/images/dana-cake/gallery/red-rose-wedding-cakes.webp",
    width: 1600,
    height: 1067,
    occasion: "Wedding",
    style: "Modern",
    productType: "Wedding Cakes",
  },
];

export const GALLERY_OCCASIONS = Array.from(
  new Set(GALLERY_IMAGES.map((image) => image.occasion))
);

export const GALLERY_STYLES = Array.from(
  new Set(GALLERY_IMAGES.map((image) => image.style))
);

export const MENU_FEATURE_CARDS: MenuFeatureCard[] = [
  {
    title: "Cakes",
    eyebrow: "Custom centerpieces",
    description:
      "Celebration cakes, layered flavors, buttercream finishes, and fully custom designs for birthdays, showers, and milestone events.",
    href: "/shop?category=Cakes",
    imageSrc: "/images/dana-cake/gallery/berry-layer-cake.webp",
    imageAlt: "Berry layer cake with fresh fruit",
  },
  {
    title: "Cupcakes",
    eyebrow: "Small-format polish",
    description:
      "Floral cupcakes, party assortments, and display-ready dozens that carry the same detail as a full cake.",
    href: "/shop?category=Cupcakes",
    imageSrc: "/images/dana-cake/gallery/pastel-tiered-cupcakes.webp",
    imageAlt: "Pastel decorated cupcakes on a tiered stand",
  },
  {
    title: "Desserts",
    eyebrow: "Table-ready sweets",
    description:
      "Dessert table favorites, chocolate-covered treats, fresh fruit cakes, and plated sweets for refined gatherings.",
    href: "/shop?category=Desserts",
    imageSrc: "/images/dana-cake/gallery/strawberry-chocolate-dessert-cake.webp",
    imageAlt: "Chocolate dessert cake with strawberries",
  },
  {
    title: "Cake Pops",
    eyebrow: "Bite-size details",
    description:
      "Cake pops and mini sweets for favors, dessert tables, kids parties, and coordinated custom dessert spreads.",
    href: "/shop?q=cake%20pops",
    imageSrc: "/images/dana-cake/gallery/rustic-cupcake-tower.webp",
    imageAlt: "Rustic dessert tower with mini cakes and cupcakes",
  },
  {
    title: "Seasonal Specials",
    eyebrow: "Limited releases",
    description:
      "Holiday cakes, seasonal flavors, limited decorations, and special occasion desserts available in rotating batches.",
    href: "/shop?occasion=Holiday",
    imageSrc: "/images/dana-cake/gallery/christmas-gingerbread-cake.webp",
    imageAlt: "Seasonal gingerbread decorated holiday cake",
  },
];
