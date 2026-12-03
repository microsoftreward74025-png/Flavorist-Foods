import { CatalogItem, CartItem, CustomerRecord, OrderRecord } from '../types';

const optAsset = (file: string) => `${import.meta.env.BASE_URL}assets/opt/${file}`;

export const IMAGES = {
  brandLogo: optAsset('brand_logo.webp'),
  heroFeast:
    'https://lh3.googleusercontent.com/aida/ALJJyrAb7xNmmMFTe4Hqygk3J_hWhGgrgIemqtfuQYlAZdKKMOwFsM3AcPaGCE9G7EdlU_P-fzwCVk3q8aJUKtiLxjAYY5eBOZhUnwrrjUDzlSnQxdYok7wnmk9nMQ5dvSn7AbgxixTTBCoiSHq4oBxsWgfnOHn64v5bcIaS2MV3ZU2IY85UCapziFOvGL_cd8iWmjLJMRINFF-Rq2kTdkrlQjN2__WaM7kuKdEqvgksPv59hry8qE8',
  dealZingerCombo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCcghCXu_BOKzbIoigRyEM92tYL7TF_VuXMKKBlyNN0Ig38Qc69ik1yWn9YkKbkJdz3OkPh1ouab1YvrsXBPImGYueveKvq3MbamQvkZYigwtfdq8M_z7pLaS-5-CmdUZyxZ58izSf8UvMtjFsX6j7fIsehf7BpGnhUrf-3-wDWwX6Dk4oSs3K6oUpi273ioUo3S6tvja7-M5mhnPcny5g1Zak3nV8HH-fKjBKy5XOjYF1X1v-dvoDU19nfZw',
  zingerBurger:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbCVXESoTrYY4eNojahmp0JrdNTD5qNT63NzP5Y6gWYRV4-bDXgJwRm14FEktn-HGhOiSxDSklAE0pbUGwXoo-xo7VwfnThYgGYSO3VyCp1fviTa8eTYrSMFHkgLzPMHFeMmwiamyCMC-wpcXgF6vG7w0IPrCFAi0d6jNZsQ5ybUuiq4WUT0T3N7_mpwSDYXj8_eihKjXJcRPbeRl2mygUDh6w3RKvKx07-vQ9Xbc25MUOSgLShLnTmT_np98',
  zingerCheeseBurger:
    'https://lh3.googleusercontent.com/aida/ALJJyrDrfwog2RGFVf5TQmFTklitFLn51JGNH5FIRn2E7Zdf6Zmd6mLX0sGBkIGDQP4g0h1t590nbS9-M3Aa3XhzMFCGaYxtQfgh6ZWPaLxqlnCm8FnfrZvbn6SnafAV7iRcWZR_wd7110PGoMzUKe-P27DWM7c-6bKHTdwFcUq8gSR-QbvwEK7YHbVdJVfLG1wdcYLCQ_Rzwitk5t4HOC9Jrm59wqPWubBOPKvyMqmi2aMK9wRKgQbATqsjRj3h95HOPScf6nF8',
  chickenCheeseShawarma:
    'https://lh3.googleusercontent.com/aida/ALJJyrCFpzYgHT2jWE7jM50XkUOVdtlUsaLtXUJ1RLfTPJbm3GMBVZoSm3q0ivSv000-Pqk9w5KMXprwpKLYBOElWfPZ26ph4F1qHsdn2S-Sc8NUyeZKF-ziG0XMda3m9u-7uj2dbMWbUeiH81a6kf2B7U2QDO34NRmXvPkwV7JXyxl1MZO_AlMC5G_741LmX3OWqFu3zdMtIE1lTBh2q7mkyVv0IOT6SpZ8PuEnYuJS5DqqpNR3Font77dGU5q7LmfOO306YZts3Clb',
  loadedFries:
    'https://lh3.googleusercontent.com/aida/ALJJyrDe8jXttccOddy63fl0BEQazhyeTJysE7ll5bxE7-3iGX08q6GSxqLLFAFWXcSaOB21VULopdLPSwb8uXILB0uXdTanKaNfswo1L_5JVDLhY4qk3bo15vHmyW2GKUwveJvY2XUUhr3UZ0gPGNc7UgR7YdJSfprVEgF5ESfi7VIOTKNA6LyL6Bx4HSOxCxNdWk2AYgCUVvxdEm0FZs6Xc_PuWF0Vj9--FxqQ36qPA3T2twMtdVhKvIdj9ga5BQ',
  malaiBotiPizza:
    'https://lh3.googleusercontent.com/aida/ALJJyrALSZuK-hDxXcTH0wjfblQurccUHETH4ivLzhtmyR6GYlV2TXIJfLxwbKUfWlb29-m_8n43lLIflss5oPHWuU1wT02dK2TAakGSyQy53JvUUvz1SDOk8aZttb7HQRW8kWM0Mxabh2mE1iu8Tdboxnpvi43g3yVMCBP50HkQlZ08e7z1FPonoR24zJDW5uISDPV0arXZVHf3qb5-CB0Pshn_3lBZgDUtWjOBjbMgHp5DsVT19QB8ApMWHW306LMEswU',
  chickenTikkaPizza:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTj7joQNRbPBv8y6SgHzSREIn9YomiDldQHDlKApfuJghrBvmSB2Or9S3r25PhJONlzEqVfysyHY2Lk75M2IjukV2Z2bJ-yAt1AOtt_jVyOmIWvGUbrL_NFkcDaPPCdIe52dO_L_bLVfOtkWx27Pf04w1zY2cp3tXqxxu_IlLxgNPPjxVA7t7vnmBp7nsmXeO2J9jezAfB2e-ct7OVDTUCNuIFb7FhdOSUtNDxEtOxagYzUj23rsq7AK9S7fyDa9Ewav0',
  stuffedCrustPizza:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKXQ6IQz8iQGh_Y4PReQx5CGQKXKD7EiO3TCHphq6Rkrfg4mccY1alpSnElqStZQDjoJuseQj2u5S-PFBmv8fLzQPv19U2GgO5Fa08ZLhet-sQE8SEAViZuUmQWmLvjzyAHNOFuhx_rkrtToKiSzHBB4J69DeNY0UJokBowRugLlXZw-YT8jEyBQoLXJydPV85Km94Co87DrETOA_NAnp_WcbsKNb21_1YaSffChc1kOzAQLEiDoRQ5n8tG09x93tLP0U',
  shopFront: optAsset('shop_front.webp'),
  deliveryRider: optAsset('delivery_rider.webp'),
  dishesCollage: optAsset('dishes_collage.webp'),
  menuFlyer: optAsset('menu_flyer.webp'),
  pizzaFlyer: optAsset('pizza_flyer.webp'),
  parathaRoll: optAsset('item_paratha_roll.webp'),
  friedWings: optAsset('item_fried_wings.webp'),
};

export const HERO_SLIDES = [
  { src: IMAGES.heroFeast, alt: 'Zinger Burger and Pizza Feast', itemName: 'Zinger Burger' },
  {
    src: IMAGES.deliveryRider,
    alt: 'Flavorist Free Home Delivery Rider at Shop 09, Canal Gardens',
    itemName: 'Zinger Deal No:1',
  },
  { src: IMAGES.malaiBotiPizza, alt: 'Malai Boti Pizza', itemName: 'Malai Boti' },
  { src: IMAGES.dealZingerCombo, alt: 'Zinger Deal No:1', itemName: 'Zinger Deal No:1' },
];

export const PIZZA_THUMBS = [
  { src: IMAGES.malaiBotiPizza, alt: 'Malai Boti Pizza' },
  { src: IMAGES.chickenTikkaPizza, alt: 'Chicken Tikka Pizza' },
  { src: IMAGES.stuffedCrustPizza, alt: 'Stuffed Crust Pizza' },
  { src: IMAGES.heroFeast, alt: 'Flavorist Pizza Feast' },
];

export const POPULAR_ITEM_NAMES = [
  'Zinger Burger',
  'Zinger Cheese Burger',
  'Chicken Cheese Shawarma',
  'Loaded Fries',
  'Malai Boti',
];

export const INITIAL_CATALOG: CatalogItem[] = [
  // PIZZA — Classic / Regular (S: 500, M: 1000, L: 1400)
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    cat: 'pizza',
    img: IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Smoky chicken tikka chunks with mozzarella cheese.',
    available: true,
  },
  {
    id: 'chicken-fajita',
    name: 'Chicken Fajita',
    cat: 'pizza',
    img: IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Spiced fajita chicken, bell peppers, and onions.',
    available: true,
  },
  {
    id: 'chicken-supreme',
    name: 'Chicken Supreme',
    cat: 'pizza',
    img: IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Loaded chicken, olives, capsicum, and rich cheese.',
    available: true,
  },
  {
    id: 'veggie-lover',
    name: 'Veggie Lover',
    cat: 'pizza',
    img: IMAGES.chickenTikkaPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Fresh garden vegetables over signature pizza sauce.',
    available: true,
  },
  {
    id: 'cheese-lover',
    name: 'Cheese Lover',
    cat: 'pizza',
    img: IMAGES.malaiBotiPizza,
    prices: { S: 500, M: 1000, L: 1400 },
    desc: 'Extra mozzarella and cheddar blend baked golden.',
    available: true,
  },
  // PIZZA — Special & Stuffed Crust
  {
    id: 'malai-boti',
    name: 'Malai Boti',
    cat: 'pizza',
    img: IMAGES.malaiBotiPizza,
    prices: { S: 600, M: 1100, L: 1500 },
    desc: 'Creamy malai boti chunks with bubbling mozzarella.',
    available: true,
  },
  {
    id: 'seekh-killer-kabab',
    name: 'Seekh Killer Kabab',
    cat: 'pizza',
    img: IMAGES.stuffedCrustPizza,
    prices: { M: 1100, L: 1500 },
    desc: 'Seekh kabab topping with spiced sauce and mozzarella.',
    available: true,
  },
  {
    id: 'crown-crust',
    name: 'Crown Crust',
    cat: 'pizza',
    img: IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Signature crown crust packed with savory bites and cheese.',
    available: true,
  },
  {
    id: 'cheese-stuffed-crust',
    name: 'Cheese Stuffed Crust',
    cat: 'pizza',
    img: IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Golden crust stuffed with melted mozzarella cheese.',
    available: true,
  },
  {
    id: 'kabab-stuffed-crust',
    name: 'Kabab Stuffed Crust',
    cat: 'pizza',
    img: IMAGES.stuffedCrustPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'Flavorful kabab stuffed inside a crispy crust.',
    available: true,
  },
  {
    id: 'flavorist-special',
    name: 'Flavorist Special',
    cat: 'pizza',
    img: IMAGES.malaiBotiPizza,
    prices: { M: 1200, L: 1600 },
    desc: 'House special loaded pizza with signature sauces.',
    available: true,
  },
  // BURGERS
  {
    id: 'zinger-burger',
    name: 'Zinger Burger',
    cat: 'burgers',
    img: IMAGES.zingerBurger,
    prices: { base: 370 },
    desc: 'Crispy golden chicken fillet with lettuce and mayo.',
    available: true,
  },
  {
    id: 'zinger-cheese-burger',
    name: 'Zinger Cheese Burger',
    cat: 'burgers',
    img: IMAGES.zingerCheeseBurger,
    prices: { base: 450 },
    desc: 'Crispy zinger fillet topped with melted cheese.',
    available: true,
  },
  {
    id: 'patty-burger',
    name: 'Patty Burger',
    cat: 'burgers',
    img: IMAGES.zingerBurger,
    prices: { base: 300 },
    desc: 'Classic tender chicken patty in a toasted bun.',
    available: true,
  },
  {
    id: 'beef-burger',
    name: 'Beef Burger',
    cat: 'burgers',
    img: IMAGES.zingerCheeseBurger,
    prices: { base: 500 },
    desc: 'Juicy grilled beef patty with house sauce.',
    available: true,
  },
  {
    id: 'shami-burger',
    name: 'Shami Burger',
    cat: 'burgers',
    img: IMAGES.zingerBurger,
    prices: { base: 250 },
    desc: 'Traditional spiced shami kabab burger.',
    available: true,
  },
  {
    id: 'zinger-deal-1',
    name: 'Zinger Deal No:1',
    cat: 'burgers',
    isDeal: true,
    img: IMAGES.dealZingerCombo,
    prices: { base: 550 },
    desc: 'Zinger Burger + Fries + Next Coke.',
    included: ['Zinger Burger', 'Fries', 'Next Coke'],
    available: true,
  },
  // SHAWARMA
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    cat: 'shawarma',
    img: IMAGES.chickenCheeseShawarma,
    prices: { base: 270 },
    desc: 'Spiced grilled chicken wrapped in warm pita.',
    available: true,
  },
  {
    id: 'chicken-cheese-shawarma',
    name: 'Chicken Cheese Shawarma',
    cat: 'shawarma',
    img: IMAGES.chickenCheeseShawarma,
    prices: { base: 350 },
    desc: 'Grilled chicken shawarma with melted cheese.',
    available: true,
  },
  {
    id: 'chicken-paratha-roll',
    name: 'Chicken Paratha Roll',
    cat: 'shawarma',
    img: IMAGES.parathaRoll,
    prices: { base: 350 },
    desc: 'Flaky paratha rolled with smoky chicken and sauce.',
    available: true,
  },
  {
    id: 'zinger-shawarma',
    name: 'Zinger Shawarma',
    cat: 'shawarma',
    img: IMAGES.chickenCheeseShawarma,
    prices: { base: 350 },
    desc: 'Crispy zinger strips wrapped in warm shawarma bread.',
    available: true,
  },
  {
    id: 'shawarma-platter',
    name: 'Shawarma Platter',
    cat: 'shawarma',
    img: IMAGES.chickenCheeseShawarma,
    prices: { base: 550 },
    desc: 'Generous platter with chicken, pita, salad, and dips.',
    available: true,
  },
  {
    id: 'chicken-wrap',
    name: 'Chicken Wrap',
    cat: 'shawarma',
    img: IMAGES.parathaRoll,
    prices: { base: 400 },
    desc: 'Toasted tortilla wrap filled with seasoned chicken.',
    available: true,
  },
  {
    id: 'chicken-cheese-wrap',
    name: 'Chicken Cheese Wrap',
    cat: 'shawarma',
    img: IMAGES.parathaRoll,
    prices: { base: 470 },
    desc: 'Toasted tortilla wrap with chicken and melted cheese.',
    available: true,
  },
  {
    id: 'chicken-tikka-sandwich',
    name: 'Chicken Tikka Sandwich',
    cat: 'shawarma',
    img: IMAGES.chickenCheeseShawarma,
    prices: { base: 450 },
    desc: 'Grilled chicken tikka sandwich served hot.',
    available: true,
  },
  // FRIED ITEMS
  {
    id: 'plain-masala-fries',
    name: 'Plain/Masala Fries',
    cat: 'fried',
    img: IMAGES.loadedFries,
    prices: { base: 150 },
    desc: 'Crispy golden fries, plain or masala dusted.',
    available: true,
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    cat: 'fried',
    img: IMAGES.loadedFries,
    prices: { S: 400, L: 550 },
    desc: 'Crispy fries topped with cheese sauce and chicken.',
    available: true,
  },
  {
    id: 'nuggets-5pcs',
    name: 'Nuggets 5pcs with Dip',
    cat: 'fried',
    img: IMAGES.friedWings,
    prices: { base: 300 },
    desc: '5 golden crispy chicken nuggets served with dip.',
    available: true,
  },
  {
    id: 'fried-wings-5pcs',
    name: 'Fried Wings 5pcs with Dip',
    cat: 'fried',
    img: IMAGES.friedWings,
    prices: { base: 400 },
    desc: '5 crunchy spiced fried wings served with dip.',
    available: true,
  },
  {
    id: 'fried-chicken-2pcs',
    name: 'Fried Chicken 2pcs with Dip',
    cat: 'fried',
    img: IMAGES.friedWings,
    prices: { base: 450 },
    desc: '2 pieces of crispy fried chicken served with dip.',
    available: true,
  },
  {
    id: 'garlic-mayo-dip',
    name: 'Garlic Mayo / Thousand Dip',
    cat: 'fried',
    img: IMAGES.loadedFries,
    prices: { base: 50 },
    desc: 'Signature Garlic Mayo or Thousand Island dipping sauce.',
    available: true,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: 'init-1',
    name: 'Zinger Deal No:1',
    size: '',
    extras: [],
    price: 550,
    qty: 1,
    img: IMAGES.dealZingerCombo,
  },
  {
    id: 'init-2',
    name: 'Chicken Cheese Shawarma',
    size: '',
    extras: [],
    price: 350,
    qty: 1,
    img: IMAGES.chickenCheeseShawarma,
  },
];

export const CUSTOMER_REVIEWS = [
  {
    quote:
      '"Zinger Deal No:1 is unbeatable for Rs. 550. Crispy chicken and hot fries arrived right on time in AA Block."',
    author: 'Hamza Tariq · Canal Gardens',
  },
  {
    quote:
      '"The Kabab Stuffed Crust is loaded with cheese and flavor. Our go-to family dinner spot every weekend."',
    author: 'Ayesha Siddiqui · Bahria Town',
  },
  {
    quote:
      '"Chicken Cheese Shawarma and Loaded Fries never miss. Super friendly staff and Free Home Delivery."',
    author: 'Bilal Mahmood · AA Block',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: '1048',
    customerName: 'Usman Raza',
    phone: '0301 4455667',
    address: 'House 42, Street 4, AA Block, Canal Gardens',
    area: 'Canal Gardens',
    mode: 'delivery',
    paymentMethod: 'Cash on Delivery',
    itemsSummary: '1× Zinger Deal No:1, 1× Chicken Cheese Shawarma, 1× Dip',
    total: 950,
    status: 'New',
    createdAt: 'Today, 7:45 PM',
  },
  {
    id: '1047',
    customerName: 'Ayesha Siddiqui',
    phone: '0321 8899001',
    address: 'Block C, Bahria Town, Lahore',
    area: 'Other Area',
    mode: 'delivery',
    paymentMethod: 'Online Payment',
    itemsSummary: '1× Kabab Stuffed Crust (Large), 1× Loaded Fries (Large)',
    total: 2150,
    status: 'Preparing',
    createdAt: 'Today, 7:20 PM',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cust-1',
    name: 'Usman Raza',
    phone: '0301 4455667',
    ordersCount: 6,
    area: 'Canal Gardens',
  },
  {
    id: 'cust-2',
    name: 'Ayesha Siddiqui',
    phone: '0321 8899001',
    ordersCount: 4,
    area: 'Bahria Town',
  },
];

export const WEEKLY_SALES_DATA = [
  { day: 'Mon', amount: 9200, heightClass: 'h-1/2', highlight: false },
  { day: 'Tue', amount: 11050, heightClass: 'h-3/5', highlight: false },
  { day: 'Wed', amount: 12400, heightClass: 'h-2/3', highlight: false },
  { day: 'Thu', amount: 13800, heightClass: 'h-3/4', highlight: false },
  { day: 'Fri', amount: 15400, heightClass: 'h-5/6', highlight: false },
  { day: 'Sat', amount: 18450, heightClass: 'h-full', highlight: true },
  { day: 'Sun', amount: 14900, heightClass: 'h-4/5', highlight: false },
];

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'All',
  pizza: 'Pizza',
  burgers: 'Burgers',
  shawarma: 'Shawarma',
  fried: 'Fried Items',
};

export function getDisplayPrice(item: CatalogItem): string {
  if (item.prices.base !== undefined) {
    return `Rs. ${item.prices.base}`;
  }
  const first = item.prices.S ?? item.prices.M ?? item.prices.L ?? 0;
  return `From Rs. ${first}`;
}

export function getAdminPriceSummary(item: CatalogItem): string {
  if (item.prices.base !== undefined) {
    return `Rs. ${item.prices.base}`;
  }
  const parts: string[] = [];
  if (item.prices.S !== undefined) parts.push(`S Rs. ${item.prices.S}`);
  if (item.prices.M !== undefined) parts.push(`M Rs. ${item.prices.M}`);
  if (item.prices.L !== undefined) parts.push(`L Rs. ${item.prices.L}`);
  return parts.join(' / ');
}
