import { Product, Review } from "./types";

import imgKidsWalkieTalkieWatch from "./assets/images/kids_walkie_talkie_watch_1783159434786.jpg";
import imgRCJetFighterDrone from "./assets/images/rc_jet_fighter_drone_1783159451958.jpg";
import imgSUVBluetoothSpeaker from "./assets/images/suv_bluetooth_speaker_1783159473616.jpg";
import imgGlidingRailCarToy from "./assets/images/gliding_rail_car_toy_1783159491956.jpg";
import imgElectricBubbleGun from "./assets/images/electric_bubble_gun_1783159506891.jpg";
import imgBluetoothHeadphones from "./assets/images/bluetooth_headphones_1783159524291.jpg";
import imgRCHelicopter from "./assets/images/rc_helicopter_1783159543181.jpg";

export const BRAND_NAME = "Smart Haven";
export const TAGLINE = "Unique Gadgets & Toys That Everyone Loves.";
export const EMAIL = "breathwork3@gmail.com";
export const WHATSAPP_NUMBER = "+923334733314"; // Without spaces for easy links

export const CATEGORIES = [
  "All Products",
  "Smart Gadgets",
  "Kids Toys",
  "Bluetooth Speakers",
  "RC Toys",
  "Bubble Toys",
  "Audio Accessories",
  "Trending Products"
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Kids Walkie Talkie Watch",
    price: 2450,
    description: "Cute wireless walkie-talkie watch for kids with two-way communication, adorable design, long battery life, lightweight, and perfect for indoor & outdoor fun.",
    image: imgKidsWalkieTalkieWatch,
    category: "Kids Toys",
    rating: 4.8,
    reviewsCount: 34,
    isTrending: true
  },
  {
    id: "2",
    name: "RC Jet Fighter Drone",
    price: 2850,
    description: "High-speed RC jet fighter with exciting flying experience, lightweight design, durable body, and beginner-friendly controls.",
    image: imgRCJetFighterDrone,
    category: "RC Toys",
    rating: 4.9,
    reviewsCount: 52,
    isTrending: true
  },
  {
    id: "3",
    name: "Car Wireless Bluetooth Speaker X-706",
    price: 1750,
    description: "Stylish SUV-shaped Bluetooth speaker with clear sound, wireless connectivity, rechargeable battery, and portable design.",
    image: imgSUVBluetoothSpeaker,
    category: "Bluetooth Speakers",
    rating: 4.7,
    reviewsCount: 28,
    isTrending: true
  },
  {
    id: "4",
    name: "Gliding Rail Car Toy",
    price: 850,
    description: "Multi-level racing track toy with colorful cars that glide smoothly from top to bottom, perfect for kids.",
    image: imgGlidingRailCarToy,
    category: "Kids Toys",
    rating: 4.6,
    reviewsCount: 19,
    isTrending: false
  },
  {
    id: "5",
    name: "Electric Bubble Gun",
    price: 1150,
    description: "Automatic bubble gun with colorful bubbles, LED lighting, easy operation, and perfect for parties and outdoor fun.",
    image: imgElectricBubbleGun,
    category: "Bubble Toys",
    rating: 4.8,
    reviewsCount: 41,
    isTrending: true
  },
  {
    id: "6",
    name: "Wireless Bluetooth Headphones",
    price: 1080,
    description: "Comfortable wireless headphones with HD sound, soft ear cushions, long battery backup, and stylish modern design.",
    image: imgBluetoothHeadphones,
    category: "Audio Accessories",
    rating: 4.5,
    reviewsCount: 23,
    isTrending: false
  },
  {
    id: "7",
    name: "Remote Control Helicopter",
    price: 1150,
    description: "Easy-to-fly RC helicopter with stable flight, rechargeable battery, durable build, and beginner-friendly controls.",
    image: imgRCHelicopter,
    category: "RC Toys",
    rating: 4.7,
    reviewsCount: 37,
    isTrending: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Zeeshan Ahmed",
    rating: 5,
    comment: "Amazing quality! Exactly as shown in the picture. The walkie-talkie watch has clear sound over quite a distance.",
    date: "June 28, 2026",
    verified: true
  },
  {
    id: "r2",
    author: "Ayesha Khan",
    rating: 5,
    comment: "Very fast response on WhatsApp. I ordered the RC Jet drone and got it delivered safely within 2 days.",
    date: "June 25, 2026",
    verified: true
  },
  {
    id: "r3",
    author: "Mohammad Bilawal",
    rating: 5,
    comment: "My kids absolutely loved the Gliding Rail Track and the Bubble Gun! High quality matte finish, works perfect.",
    date: "July 01, 2026",
    verified: true
  },
  {
    id: "r4",
    author: "Sarah Yousuf",
    rating: 5,
    comment: "Premium quality at a great price. SUV Bluetooth speaker sounds unexpectedly loud and bassy! Highly recommended.",
    date: "July 03, 2026",
    verified: true
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Premium Imported Products",
    description: "We source unique, high-quality gadgets and toys that are not easily found in local markets."
  },
  {
    title: "Affordable Prices",
    description: "Luxury designs and features, imported directly to keep prices highly competitive."
  },
  {
    title: "Quality Checked",
    description: "Every item undergoes rigorous checking before shipment to guarantee total customer satisfaction."
  },
  {
    title: "Fast Response",
    description: "Our active support agents answer queries and confirm orders on WhatsApp within minutes."
  },
  {
    title: "WhatsApp Ordering",
    description: "Skip complex forms. Click a button to order instantly through your WhatsApp app."
  },
  {
    title: "Secure Shopping",
    description: "Cash on delivery available nationwide for hassle-free and risk-free transactions."
  },
  {
    title: "Excellent Customer Support",
    description: "Got questions? We offer lifetime post-purchase guidance and warm, friendly support."
  }
];
