import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Heart, Users, Star, Check, Wifi, Coffee, Tv, Wind,
  Utensils, Car, Shield, Sparkles, CalendarCheck,
  Clock, Tag, Flame, Crown, Droplets,
  Dumbbell, Music, Camera, Phone, Gift, BadgeCheck, TrendingUp,
  Bed, Bath, Eye, MapPin, ChevronDown, ChevronLeft, ChevronRight,
  Pause, Play
} from 'lucide-react';
import BookingModal from '../components/home/BookingModal';
import {
  bachelorHome20,
  coupleHome20,
  familyHome20
} from '../components/home/homeImagesData';

/* ─────────────────────────────────────────────
   DATA: 10 BACHELOR ROOMS
───────────────────────────────────────────── */
const bachelorRooms = [
  {
    id: 'b1',
    name: 'Standard Solo Room',
    subtitle: 'Quiet, modern comfort for business & solo travelers',
    badge: 'Best Value',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    accentColor: 'blue',
    priceWeekday: 1499,
    priceWeekend: 1899,
    size: '220 sq ft',
    occupancy: '1 Guest',
    view: 'City View',
    bed: 'Single Bed',
    popular: false,
    image: bachelorHome20[0],
    highlights: ['Free High-Speed WiFi (100 Mbps)', 'Smart TV (43")', 'Daily Housekeeping', 'Ergonomic Work Desk', 'Mini Fridge'],
    facilities: [Wifi, Tv, Coffee, Wind, Car],
    offer: '10% off on 3+ nights',
    rating: 4.5,
    reviews: 312,
  },
  {
    id: 'b2',
    name: 'Deluxe Bachelor Room',
    subtitle: 'Elevated space with premium bedding & poolside view',
    badge: 'Most Popular',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentColor: 'indigo',
    priceWeekday: 2199,
    priceWeekend: 2799,
    size: '280 sq ft',
    occupancy: '1–2 Guests',
    view: 'Pool View',
    bed: 'Double Bed',
    popular: true,
    image: bachelorHome20[1],
    highlights: ['Ultra-Fast WiFi (150 Mbps)', 'Smart TV (55") + Netflix', 'Rainfall Shower', 'Complimentary Breakfast', 'Evening Tea/Coffee'],
    facilities: [Wifi, Tv, Coffee, Wind, Utensils],
    offer: 'Free Airport Pickup on 5+ nights',
    rating: 4.7,
    reviews: 528,
  },
  {
    id: 'b3',
    name: 'Executive Studio Loft',
    subtitle: 'Business-class living for the ambitious nomad',
    badge: 'Premium Studio',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
    accentColor: 'violet',
    priceWeekday: 3299,
    priceWeekend: 3999,
    size: '380 sq ft',
    occupancy: '1–2 Guests',
    view: 'Sea View',
    bed: 'King Bed',
    popular: false,
    image: bachelorHome20[2],
    highlights: ['Dedicated Work Lounge', 'Smart Automation Controls', 'Espresso Capsule Bar', 'In-room Dumbbell Set', 'Priority Express Check-in'],
    facilities: [Wifi, Tv, Coffee, Dumbbell, Shield],
    offer: '15% off monthly stays',
    rating: 4.8,
    reviews: 216,
  },
  {
    id: 'b4',
    name: 'Bachelor Party Suite',
    subtitle: 'The ultimate group celebration and friends hangout',
    badge: 'Party Special',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    accentColor: 'sky',
    priceWeekday: 5499,
    priceWeekend: 6999,
    size: '620 sq ft',
    occupancy: 'Up to 4 Guests',
    view: 'Terrace & Bay',
    bed: '2 King Beds',
    popular: false,
    image: bachelorHome20[3],
    highlights: ['Private Sunset Terrace', 'Party Lighting & Décor', 'Dedicated Room Butler', 'Unlimited Snack Bar', 'JBL Harman DJ Sound'],
    facilities: [Music, Tv, Utensils, Droplets, Car],
    offer: 'Free welcome cocktail bucket',
    rating: 4.9,
    reviews: 184,
  },
  {
    id: 'b5',
    name: 'Gamer Pro Sanctuary',
    subtitle: 'Next-gen esports studio with dual high-end rigs',
    badge: 'Esports Hub',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    accentColor: 'blue',
    priceWeekday: 3899,
    priceWeekend: 4799,
    size: '340 sq ft',
    occupancy: '1–2 Guests',
    view: 'Skyline View',
    bed: 'Queen Bed',
    popular: false,
    image: bachelorHome20[4],
    highlights: ['Dual PS5 Pro & 4K 144Hz Displays', 'Secretlab Ergonomic Chairs', '1 Gbps Ultra-low Ping Fiber', 'Soundproof Acoustic Panels', 'Mini Energy Drink Bar'],
    facilities: [Tv, Wifi, Music, Coffee, Shield],
    offer: 'Free game pass library access',
    rating: 4.9,
    reviews: 241,
  },
  {
    id: 'b6',
    name: 'Urban Nomad Sky Pod',
    subtitle: 'Minimalist high-altitude pod for digital remote work',
    badge: 'Nomad Choice',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentColor: 'indigo',
    priceWeekday: 2899,
    priceWeekend: 3599,
    size: '300 sq ft',
    occupancy: '1 Guest',
    view: 'Ocean Breeze',
    bed: 'Double Bed',
    popular: false,
    image: bachelorHome20[5],
    highlights: ['Height-adjustable Standing Desk', 'Herman Miller Chair', 'High-Speed Fiber & USB-C Docks', 'Gourmet French Press', 'Quiet Floor Guarantee'],
    facilities: [Wifi, Coffee, Wind, Tv, Shield],
    offer: 'Complimentary Co-working passes',
    rating: 4.6,
    reviews: 175,
  },
  {
    id: 'b7',
    name: 'Friends Quad Bunk Loft',
    subtitle: 'Custom timber quad pods with private lockers for travel groups',
    badge: 'Group Value',
    badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
    accentColor: 'violet',
    priceWeekday: 4499,
    priceWeekend: 5699,
    size: '450 sq ft',
    occupancy: 'Up to 4 Guests',
    view: 'Courtyard View',
    bed: '4 Privacy Pod Bunks',
    popular: false,
    image: bachelorHome20[6],
    highlights: ['4 Private Curtain Bunk Pods', 'Individual Charging & Lamp Hubs', '4 Secure Luggage Lockers', 'Smart 65" Movie Lounge', 'Complimentary Midnight Snacks'],
    facilities: [Wifi, Tv, Coffee, Utensils, Car],
    offer: 'Free group board game set',
    rating: 4.7,
    reviews: 198,
  },
  {
    id: 'b8',
    name: 'Penthouse Chillout Loft',
    subtitle: 'Rooftop haven with panoramic horizons and outdoor BBQ',
    badge: 'Rooftop Deck',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    accentColor: 'sky',
    priceWeekday: 6799,
    priceWeekend: 8499,
    size: '580 sq ft',
    occupancy: '2 Guests',
    view: 'Panoramic Sky & Sea',
    bed: 'King Bed',
    popular: false,
    image: bachelorHome20[7],
    highlights: ['Private Open-Air Sky Deck', 'Craft Beer Mini Fridge', 'Outdoor Lounge Hammock', 'Bose Surround System', 'Sunset Cocktail Delivery'],
    facilities: [Music, Tv, Utensils, Droplets, Wind],
    offer: 'Free craft beer bucket on arrival',
    rating: 4.9,
    reviews: 160,
  },
  {
    id: 'b9',
    name: 'Minimalist Zen Studio',
    subtitle: 'Japanese-inspired clean lines, cedar wood & tranquil vibe',
    badge: 'Zen Retreat',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    accentColor: 'blue',
    priceWeekday: 2499,
    priceWeekend: 3199,
    size: '290 sq ft',
    occupancy: '1–2 Guests',
    view: 'Zen Garden',
    bed: 'Low-profile Queen',
    popular: false,
    image: bachelorHome20[8],
    highlights: ['Organic Cotton Linens', 'Deep Soaking Wooden Tub', 'Green Tea Ceremony Kit', 'Noise-canceling Walls', 'Morning Meditation Kit'],
    facilities: [Wifi, Coffee, Wind, Droplets, Shield],
    offer: 'Complimentary herbal tea kit',
    rating: 4.7,
    reviews: 142,
  },
  {
    id: 'b10',
    name: 'Elite VIP Bachelor Haven',
    subtitle: 'Top-tier luxury with private billiard table & private steam',
    badge: 'Ultra VIP',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentColor: 'indigo',
    priceWeekday: 8999,
    priceWeekend: 11499,
    size: '750 sq ft',
    occupancy: 'Up to 4 Guests',
    view: 'Sea & Marina',
    bed: '2 King Master Beds',
    popular: false,
    image: bachelorHome20[9],
    highlights: ['Full-size Billiard Pool Table', 'Private In-room Steam Bath', '24/7 Dedicated Butler Service', 'Top-shelf Bar Stocking', 'Luxury Chauffeur Transfer'],
    facilities: [Crown, Car, Music, Droplets, Shield],
    offer: 'Free Airport Luxury Chauffeur',
    rating: 5.0,
    reviews: 94,
  },
];

/* ─────────────────────────────────────────────
   DATA: 10 COUPLE ROOMS
───────────────────────────────────────────── */
const coupleRooms = [
  {
    id: 'c1',
    name: 'Romantic Standard Suite',
    subtitle: 'Warm, cozy romance with ambient lighting & floral decor',
    badge: 'Great Value',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    accentColor: 'rose',
    priceWeekday: 2799,
    priceWeekend: 3499,
    size: '320 sq ft',
    occupancy: '2 Guests',
    view: 'Garden View',
    bed: 'Queen Bed',
    popular: false,
    image: coupleHome20[0],
    highlights: ['Rose Petal Welcome Setup', 'Complimentary Belgian Chocolates', 'Couple Spa Discount 20%', 'Candlelight Dinner Option', 'Smart TV 50"'],
    facilities: [Wifi, Tv, Coffee, Utensils, Gift],
    offer: 'Free anniversary cake & flower vase',
    rating: 4.6,
    reviews: 423,
  },
  {
    id: 'c2',
    name: 'Deluxe Couple Suite',
    subtitle: 'Panoramic ocean romance with private balcony & bubbly',
    badge: 'Most Popular',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    accentColor: 'pink',
    priceWeekday: 3999,
    priceWeekend: 4999,
    size: '420 sq ft',
    occupancy: '2 Guests',
    view: 'Sea View',
    bed: 'King Bed',
    popular: true,
    image: coupleHome20[1],
    highlights: ['Private Balcony Jacuzzi', 'Complimentary Hot Breakfast', 'Evening Wine & Artisan Cheese', 'Ocean Sunset View', 'Spa Access 1hr/day'],
    facilities: [Droplets, Coffee, Utensils, Wind, Sparkles],
    offer: '1 Free Couple Swedish Massage',
    rating: 4.8,
    reviews: 641,
  },
  {
    id: 'c3',
    name: 'Honeymoon Ocean Suite',
    subtitle: 'Fairytale sanctuary with private plunge pool & starlit bath',
    badge: 'Honeymoon Choice',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    accentColor: 'fuchsia',
    priceWeekday: 5999,
    priceWeekend: 7499,
    size: '560 sq ft',
    occupancy: '2 Guests',
    view: 'Ocean View',
    bed: 'Emperor King Bed',
    popular: false,
    image: coupleHome20[2],
    highlights: ['Private Terrace Plunge Pool', 'Candlelit 4-Course Dinner Included', 'Luxury L\'Occitane Bath Kit', 'Personal Honeymoon Concierge', 'Guaranteed 4 PM Late Checkout'],
    facilities: [Droplets, Utensils, Sparkles, Shield, Gift],
    offer: 'Free couple photography session',
    rating: 4.9,
    reviews: 298,
  },
  {
    id: 'c4',
    name: 'Sunset Horizon Jacuzzi Suite',
    subtitle: 'Open-air hydrotherapy tub positioned directly facing sunset',
    badge: 'Scenic Sunset',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    accentColor: 'rose',
    priceWeekday: 6899,
    priceWeekend: 8699,
    size: '590 sq ft',
    occupancy: '2 Guests',
    view: 'Sunset Horizon',
    bed: 'King Bed',
    popular: false,
    image: coupleHome20[3],
    highlights: ['Heated Outdoor Jacuzzi Jet Tub', 'Chilled Prosecco on Arrival', 'Silk Bathrobes & Slippers', 'Panoramic Sea Glazing', 'Breakfast in Bed Daily'],
    facilities: [Droplets, Utensils, Wind, Gift, Sparkles],
    offer: 'Complimentary French Champagne',
    rating: 4.9,
    reviews: 310,
  },
  {
    id: 'c5',
    name: 'Candlelight Botanical Suite',
    subtitle: 'Enclosed botanical glass terrace with hanging swing & canopy bed',
    badge: 'Botanical Bloom',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    accentColor: 'pink',
    priceWeekday: 4899,
    priceWeekend: 6199,
    size: '460 sq ft',
    occupancy: '2 Guests',
    view: 'Botanical Garden',
    bed: 'Royal Canopy Bed',
    popular: false,
    image: coupleHome20[4],
    highlights: ['Botanical Glass Greenhouse Terrace', 'Rattan Couple Daybed & Swing', 'Aromatherapy Essential Diffusers', 'Floating Breakfast Setup', 'Marble Twin Vanities'],
    facilities: [Droplets, Coffee, Utensils, Sparkles, Wind],
    offer: 'Free candlelit terrace decor',
    rating: 4.8,
    reviews: 235,
  },
  {
    id: 'c6',
    name: 'Starlight Glass Pavilion',
    subtitle: 'Retractable glass roof for romantic stargazing from your bed',
    badge: 'Stargazing VIP',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    accentColor: 'fuchsia',
    priceWeekday: 7499,
    priceWeekend: 9299,
    size: '640 sq ft',
    occupancy: '2 Guests',
    view: '360° Night Sky',
    bed: 'Circular Emperor King',
    popular: false,
    image: coupleHome20[5],
    highlights: ['Retractable Glass Ceiling', 'In-room Floating Fireplace', 'Celestron Telescope for Stargazing', 'Truffle & Berry Platters', 'Sonos Ambient Acoustics'],
    facilities: [Sparkles, Music, Utensils, Droplets, Shield],
    offer: 'Free midnight dessert & wine setup',
    rating: 5.0,
    reviews: 182,
  },
  {
    id: 'c7',
    name: 'Riviera Romance Haven',
    subtitle: 'Mediterranean-style coastal suite with marble soaking tub',
    badge: 'Mediterranean',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    accentColor: 'rose',
    priceWeekday: 5299,
    priceWeekend: 6699,
    size: '490 sq ft',
    occupancy: '2 Guests',
    view: 'Lagoon Bay',
    bed: 'King Bed',
    popular: false,
    image: coupleHome20[6],
    highlights: ['Free-standing Clawfoot Soaking Tub', 'Double Juliet Balconies', 'Italian Espresso Machine', 'Satin Bedding Set', 'Evening Turn-down Cocktails'],
    facilities: [Coffee, Droplets, Utensils, Wind, Shield],
    offer: 'Free romantic dinner voucher ₹2,000',
    rating: 4.8,
    reviews: 219,
  },
  {
    id: 'c8',
    name: 'Beachfront Cabana Suite',
    subtitle: 'Direct footstep access to golden sands with private sun loungers',
    badge: 'Beachfront',
    badgeColor: 'bg-pink-100 text-pink-800 border-pink-200',
    accentColor: 'pink',
    priceWeekday: 8499,
    priceWeekend: 10699,
    size: '720 sq ft',
    occupancy: '2 Guests',
    view: 'Private Beach',
    bed: 'Emperor King',
    popular: false,
    image: coupleHome20[7],
    highlights: ['Direct Private Beach Boardwalk', 'Cabana Bed with Sheer Drapes', 'Outdoor Rain Shower Under Palms', 'Complimentary Kayak & Paddleboards', 'Private Beach Bonfire Setup'],
    facilities: [Droplets, Utensils, Car, Wind, Sparkles],
    offer: 'Free private seaside bonfire setup',
    rating: 4.9,
    reviews: 195,
  },
  {
    id: 'c9',
    name: 'Serenity Spa & Wellness Suite',
    subtitle: 'Integrated Himalayan salt sauna, dual massage tables & herbal bath',
    badge: 'Spa Sanctuary',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    accentColor: 'fuchsia',
    priceWeekday: 6299,
    priceWeekend: 7899,
    size: '530 sq ft',
    occupancy: '2 Guests',
    view: 'Zen Fountain',
    bed: 'King Bed',
    popular: false,
    image: coupleHome20[8],
    highlights: ['In-suite Private Infrared Sauna', 'Twin Massage Treatment Beds', 'Herbal Botanical Soaking Tub', 'Cold Plunge Shower', 'Daily Organic Wellness Juices'],
    facilities: [Droplets, Dumbbell, Sparkles, Wind, Gift],
    offer: 'Unlimited private sauna sessions',
    rating: 4.9,
    reviews: 167,
  },
  {
    id: 'c10',
    name: 'Royal Penthouse Ocean Suite',
    subtitle: 'The pinnacle of romantic luxury with private chef & helicopter option',
    badge: 'Crown Jewel',
    badgeColor: 'bg-red-100 text-red-800 border-red-200',
    accentColor: 'redrose',
    priceWeekday: 12999,
    priceWeekend: 16999,
    size: '1100 sq ft',
    occupancy: '2 Guests',
    view: '360° Ocean Bay',
    bed: 'Emperor King + Grand Lounge',
    popular: false,
    image: coupleHome20[9],
    highlights: ['Private Rooftop Infinity Edge Pool', 'Personal Chef for 3 Course Dinners', 'Helicopter Transfer Option', 'Bvlgari Diamond Amenity Kit', '24/7 Dedicated Butler Service'],
    facilities: [Crown, Droplets, Utensils, Car, Shield],
    offer: 'Complimentary Dom Pérignon & Caviar',
    rating: 5.0,
    reviews: 97,
  },
];

/* ─────────────────────────────────────────────
   DATA: 10 FAMILY ROOMS
───────────────────────────────────────────── */
const familyRooms = [
  {
    id: 'f1',
    name: 'Family Comfort Room',
    subtitle: 'Interconnected rooms with baby crib & kids welcome hamper',
    badge: 'Budget Friendly',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    accentColor: 'amber',
    priceWeekday: 3499,
    priceWeekend: 4299,
    size: '480 sq ft',
    occupancy: 'Up to 4 Guests',
    view: 'Garden View',
    bed: '1 King + 2 Singles',
    popular: false,
    image: familyHome20[0],
    highlights: ['Kids Play Corner & Board Games', 'Complimentary Buffet Breakfast', 'Baby Cot & High Chair on Request', 'Smart 55" TV with Disney+', 'Connecting Room Door'],
    facilities: [Tv, Coffee, Utensils, Wifi, Car],
    offer: 'Kids under 10 stay & dine FREE',
    rating: 4.5,
    reviews: 389,
  },
  {
    id: 'f2',
    name: 'Deluxe Family Suite',
    subtitle: 'Separate master & children’s bedroom with kitchenette and dining',
    badge: 'Most Popular',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    accentColor: 'orange',
    priceWeekday: 4999,
    priceWeekend: 6299,
    size: '680 sq ft',
    occupancy: 'Up to 6 Guests',
    view: 'Pool View',
    bed: '1 King + 2 Double Beds',
    popular: true,
    image: familyHome20[1],
    highlights: ['Separate Kids Bedroom', 'Fully Equipped Kitchenette', 'Complimentary Kids Club Access', 'Daily Family Laundry Service', 'All-Day Resort Pool Access'],
    facilities: [Utensils, Droplets, Wifi, Tv, Shield],
    offer: 'Free Family Italian Dinner on Day 1',
    rating: 4.7,
    reviews: 512,
  },
  {
    id: 'f3',
    name: 'Grand Family Villa',
    subtitle: 'Standalone private villa with private pool, garden BBQ & butler',
    badge: 'Luxury Villa',
    badgeColor: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    accentColor: 'yellow',
    priceWeekday: 7999,
    priceWeekend: 9999,
    size: '1200 sq ft',
    occupancy: 'Up to 8 Guests',
    view: 'Sea & Garden View',
    bed: '2 King + 2 Double Beds',
    popular: false,
    image: familyHome20[2],
    highlights: ['Private Walled Swimming Pool', '2 Full Luxury Marble Bathrooms', 'Private Lawn with Barbecue Grill', 'Personal Family Butler', 'Complimentary Airport Van Transfer'],
    facilities: [Droplets, Utensils, Car, Dumbbell, Shield],
    offer: 'Free Island Excursion for the family',
    rating: 4.8,
    reviews: 207,
  },
  {
    id: 'f4',
    name: 'Wonderland Kids Bunk Villa',
    subtitle: 'Custom slide bunk beds, gaming arena & shallow toddler splash',
    badge: 'Kids Favourite',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    accentColor: 'amber',
    priceWeekday: 6499,
    priceWeekend: 8199,
    size: '820 sq ft',
    occupancy: 'Up to 6 Guests',
    view: 'Splash Lagoon',
    bed: '1 Master King + 4 Slide Bunks',
    popular: false,
    image: familyHome20[3],
    highlights: ['Built-in Castle Slide Bunk System', 'PlayStation 5 & Nintendo Switch Pod', 'Safety-padded Toddler Play Floor', 'Complimentary Cookie Workshops', 'Shallow Splash Tub'],
    facilities: [Tv, Wifi, Utensils, Droplets, Sparkles],
    offer: 'Free daily kids gelato vouchers',
    rating: 4.9,
    reviews: 284,
  },
  {
    id: 'f5',
    name: 'Seaside Family Residence',
    subtitle: 'Sprawling 3-bedroom residence with beachfront lawn and patio',
    badge: 'Beachfront Residence',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    accentColor: 'orange',
    priceWeekday: 9499,
    priceWeekend: 11999,
    size: '1400 sq ft',
    occupancy: 'Up to 8 Guests',
    view: 'Direct Beach & Ocean',
    bed: '3 King Bedrooms',
    popular: false,
    image: familyHome20[4],
    highlights: ['Direct Boardwalk to Beach', 'Large 8-Seat Dining Terrace', 'Full Gourmet Kitchen Setup', 'Daily Private Yoga or Aqua Aerobics', 'Complimentary Beach Water Toys'],
    facilities: [Utensils, Droplets, Car, Wind, Shield],
    offer: 'Free beachside family barbecue night',
    rating: 4.9,
    reviews: 176,
  },
  {
    id: 'f6',
    name: 'Heritage Royal Family Suite',
    subtitle: 'Colonial heritage woodwork, chandeliers & grand living parlor',
    badge: 'Heritage Luxury',
    badgeColor: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    accentColor: 'yellow',
    priceWeekday: 8499,
    priceWeekend: 10599,
    size: '1100 sq ft',
    occupancy: 'Up to 6 Guests',
    view: 'Heritage Courtyard',
    bed: '2 King Beds + Living Parlor',
    popular: false,
    image: familyHome20[5],
    highlights: ['Authentic Teak Wood Heritage Decor', 'Expansive 10-Seat Living Parlor', 'High Afternoon Tea Included', '24/7 White Glove Butler Service', 'Complimentary Museum Passes'],
    facilities: [Crown, Utensils, Coffee, Shield, Car],
    offer: 'Complimentary High Tea for 6 guests',
    rating: 4.8,
    reviews: 153,
  },
  {
    id: 'f7',
    name: 'Duplex Family Penthouse',
    subtitle: 'Two-story luxury penthouse with spiral staircase & private cinema',
    badge: 'Duplex Penthouse',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    accentColor: 'amber',
    priceWeekday: 11999,
    priceWeekend: 14999,
    size: '1600 sq ft',
    occupancy: 'Up to 8 Guests',
    view: 'Panoramic Sky & Bay',
    bed: '3 King Beds + Media Room',
    popular: false,
    image: familyHome20[6],
    highlights: ['120" 4K Laser Cinema Room with Popcorn', 'Private Heated Jacuzzi on Balcony', 'Two Floors with Marble Staircase', 'Gourmet Wine & Snack Pantry', 'Priority Restaurant Seating'],
    facilities: [Tv, Music, Droplets, Utensils, Crown],
    offer: 'Unlimited private cinema movie nights',
    rating: 5.0,
    reviews: 118,
  },
  {
    id: 'f8',
    name: 'Garden Pool Family Cottage',
    subtitle: 'Secluded cottage surrounded by tropical flora with heated pool',
    badge: 'Private Garden',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    accentColor: 'orange',
    priceWeekday: 7299,
    priceWeekend: 8999,
    size: '950 sq ft',
    occupancy: 'Up to 6 Guests',
    view: 'Private Heated Pool',
    bed: '2 King Beds + Sofa Bed',
    popular: false,
    image: familyHome20[7],
    highlights: ['Heated Private Lagoon Pool', 'Outdoor Firepit with S\'mores Station', 'Lush Enclosed Tropical Garden', 'Complimentary Bicycles for All', 'Shaded Gazebo Dining Table'],
    facilities: [Droplets, Utensils, Car, Wind, Shield],
    offer: 'Free nightly firepit s\'mores basket',
    rating: 4.8,
    reviews: 191,
  },
  {
    id: 'f9',
    name: 'Executive Family Suite',
    subtitle: 'Modern executive suite for traveling families who balance work & fun',
    badge: 'Executive Comfort',
    badgeColor: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    accentColor: 'yellow',
    priceWeekday: 5899,
    priceWeekend: 7399,
    size: '780 sq ft',
    occupancy: 'Up to 6 Guests',
    view: 'City & Ocean Skyline',
    bed: '1 King + 2 Queen Beds',
    popular: false,
    image: familyHome20[8],
    highlights: ['Separate Executive Study Nook', 'Kids Game Corner & High-Speed WiFi', 'Marble Bathtub & Rain Shower', '24/7 Room Service Priority', 'Complimentary Breakfast Buffet'],
    facilities: [Wifi, Tv, Coffee, Utensils, Shield],
    offer: 'Free Executive Lounge Access',
    rating: 4.7,
    reviews: 228,
  },
  {
    id: 'f10',
    name: 'Presidential Family Palace Estate',
    subtitle: 'The grandest 5-bedroom private resort estate with private helipad',
    badge: 'Presidential Tier',
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-300',
    accentColor: 'dark',
    priceWeekday: 18999,
    priceWeekend: 24999,
    size: '3000 sq ft',
    occupancy: 'Up to 12 Guests',
    view: '360° Ocean & City',
    bed: '5 King Master Bedrooms',
    popular: false,
    image: familyHome20[9],
    highlights: ['5 Master Suites with En-suite Spas', 'Private Olympic Size Infinity Pool', 'Full Dedicated Chef & Butler Team', 'Private 12-Seat Dolby Cinema', 'Exclusive Helipad & Yacht Access'],
    facilities: [Crown, Utensils, Dumbbell, Car, Camera],
    offer: 'VIP Airport Van & Yacht Tour Included',
    rating: 5.0,
    reviews: 63,
  },
];

/* ─────────────────────────────────────────────
   ACCENT STYLES MAP
───────────────────────────────────────────── */
const accentStyles = {
  blue:    { border: 'border-blue-400',    ring: 'ring-blue-500/20',    badge: 'bg-blue-600',    btn: 'from-blue-600 to-indigo-600 shadow-blue-500/30',    text: 'text-blue-600',    bg: 'bg-blue-50',    glow: 'bg-blue-100'    },
  indigo:  { border: 'border-indigo-400',  ring: 'ring-indigo-500/20',  badge: 'bg-indigo-600',  btn: 'from-indigo-600 to-violet-600 shadow-indigo-500/30',  text: 'text-indigo-600',  bg: 'bg-indigo-50',  glow: 'bg-indigo-100'  },
  violet:  { border: 'border-violet-400',  ring: 'ring-violet-500/20',  badge: 'bg-violet-600',  btn: 'from-violet-600 to-purple-600 shadow-violet-500/30',  text: 'text-violet-600',  bg: 'bg-violet-50',  glow: 'bg-violet-100'  },
  sky:     { border: 'border-sky-400',     ring: 'ring-sky-500/20',     badge: 'bg-sky-600',     btn: 'from-sky-600 to-blue-600 shadow-sky-500/30',         text: 'text-sky-600',     bg: 'bg-sky-50',     glow: 'bg-sky-100'     },
  rose:    { border: 'border-rose-400',    ring: 'ring-rose-500/20',    badge: 'bg-rose-600',    btn: 'from-rose-600 to-pink-600 shadow-rose-500/30',       text: 'text-rose-600',    bg: 'bg-rose-50',    glow: 'bg-rose-100'    },
  pink:    { border: 'border-pink-400',    ring: 'ring-pink-500/20',    badge: 'bg-pink-600',    btn: 'from-pink-600 to-rose-600 shadow-pink-500/30',       text: 'text-pink-600',    bg: 'bg-pink-50',    glow: 'bg-pink-100'    },
  fuchsia: { border: 'border-fuchsia-400', ring: 'ring-fuchsia-500/20', badge: 'bg-fuchsia-600', btn: 'from-fuchsia-600 to-pink-600 shadow-fuchsia-500/30', text: 'text-fuchsia-600', bg: 'bg-fuchsia-50', glow: 'bg-fuchsia-100' },
  redrose: { border: 'border-red-400',     ring: 'ring-red-500/20',     badge: 'bg-red-600',     btn: 'from-red-600 to-rose-700 shadow-red-500/30',         text: 'text-red-600',     bg: 'bg-red-50',     glow: 'bg-red-100'     },
  amber:   { border: 'border-amber-400',   ring: 'ring-amber-500/20',   badge: 'bg-amber-600',   btn: 'from-amber-600 to-orange-600 shadow-amber-500/30',   text: 'text-amber-600',   bg: 'bg-amber-50',   glow: 'bg-amber-100'   },
  orange:  { border: 'border-orange-400',  ring: 'ring-orange-500/20',  badge: 'bg-orange-600',  btn: 'from-orange-600 to-amber-600 shadow-orange-500/30',  text: 'text-orange-600',  bg: 'bg-orange-50',  glow: 'bg-orange-100'  },
  yellow:  { border: 'border-yellow-400',  ring: 'ring-yellow-500/20',  badge: 'bg-yellow-500',  btn: 'from-yellow-500 to-amber-500 shadow-yellow-500/30',  text: 'text-yellow-600',  bg: 'bg-yellow-50',  glow: 'bg-yellow-100'  },
  dark:    { border: 'border-stone-400',   ring: 'ring-stone-500/20',   badge: 'bg-stone-700',   btn: 'from-stone-700 to-stone-900 shadow-stone-500/30',    text: 'text-stone-700',   bg: 'bg-stone-100',  glow: 'bg-stone-200'   },
};

const getAccent = (color) => accentStyles[color] || accentStyles.amber;
const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

/* ─────────────────────────────────────────────
   ROOM CARD
───────────────────────────────────────────── */
const RoomCard = ({ room, index, category, onBook }) => {
  const a = getAccent(room.accentColor);
  const [imgErr, setImgErr] = useState(false);

  return (
    <div
      className={`relative group rounded-3xl bg-white border ${a.border} shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1.5 h-full`}
    >
      {/* Popular Ribbon */}
      {room.popular && (
        <div className={`text-center py-1 text-[11px] font-bold uppercase tracking-widest text-white ${a.badge}`}>
          ⭐ Most Popular Choice
        </div>
      )}

      {/* Image & Badge Header */}
      <div className="relative overflow-hidden" style={{ height: '190px' }}>
        {!imgErr ? (
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className={`w-full h-full ${a.glow} flex items-center justify-center`}>
            <Bed className={`w-16 h-16 ${a.text} opacity-30`} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full border ${room.badgeColor} backdrop-blur-sm shadow-xs`}>
          {room.badge}
        </span>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-bold">{room.rating}</span>
          <span className="text-white/70">({room.reviews})</span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-amber-500/95 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full max-w-[60%] shadow-xs">
          <Tag className="w-3 h-3 shrink-0" />
          <span className="truncate">{room.offer}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-stone-900 leading-tight group-hover:text-amber-700 transition-colors">
          {room.name}
        </h3>
        <p className="text-xs text-stone-500 mt-1 mb-3 line-clamp-2 leading-relaxed">{room.subtitle}</p>

        {/* Quick Info */}
        <div className="grid grid-cols-2 gap-1.5 mb-4">
          {[
            { icon: Bed, label: room.bed },
            { icon: Users, label: room.occupancy },
            { icon: Eye, label: room.view },
            { icon: MapPin, label: room.size },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className={`flex items-center gap-1.5 px-2 py-1.5 rounded-xl ${a.bg} text-xs font-medium ${a.text}`}>
              <Icon className="w-3 h-3 shrink-0" />
              <span className="truncate leading-none">{label}</span>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-4 flex-1">
          {room.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-stone-600">
              <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${a.text}`} />
              <span className="line-clamp-1">{h}</span>
            </li>
          ))}
        </ul>

        {/* Facilities */}
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-stone-100">
          {room.facilities.map((Icon, i) => (
            <div key={i} className={`w-8 h-8 rounded-lg ${a.bg} flex items-center justify-center`}>
              <Icon className={`w-4 h-4 ${a.text}`} />
            </div>
          ))}
          <span className="text-[10px] text-stone-400 ml-auto font-medium">& more</span>
        </div>

        {/* Pricing */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold mb-0.5">Weekday</p>
            <p className="text-xl font-extrabold text-stone-900 leading-none">
              {fmt(room.priceWeekday)}<span className="text-xs font-normal text-stone-400">/night</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold mb-0.5">Weekend</p>
            <p className="text-base font-bold text-stone-700">{fmt(room.priceWeekend)}</p>
          </div>
        </div>

        {/* CTA — opens booking modal with pre-selected room */}
        <button
          type="button"
          onClick={() => onBook?.({ category, roomName: room.name, price: room.priceWeekday })}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r ${a.btn} shadow-lg hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer`}
        >
          <CalendarCheck className="w-4 h-4" />
          Book This Room
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   CONTINUOUS AUTO-SCROLLING ROW CAROUSEL
   (Auto-scrolls left-to-right & right-to-left + manual buttons)
───────────────────────────────────────────── */
const RoomRowCarousel = ({ rooms, category, onBook, themeColor = 'amber' }) => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Update indicators and progress
  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  // Continuous auto-scroll effect (ping-pong left-to-right and right-to-left)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationFrameId;
    let lastTime = performance.now();
    const speed = 45; // pixels per second

    const step = (now) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (!isPaused && el) {
        const { scrollLeft, scrollWidth, clientWidth } = el;
        const maxScroll = scrollWidth - clientWidth;

        if (maxScroll > 0) {
          let nextScroll = scrollLeft + speed * delta * direction;

          if (nextScroll >= maxScroll) {
            nextScroll = maxScroll;
            setDirection(-1); // Reverse to scroll left
          } else if (nextScroll <= 0) {
            nextScroll = 0;
            setDirection(1); // Reverse to scroll right
          }

          el.scrollLeft = nextScroll;
          updateScrollState();
        }
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, direction]);

  const handleManualScroll = (deltaDirection) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 350; // Card width + gap
    el.scrollBy({ left: deltaDirection * cardWidth, behavior: 'smooth' });
    setDirection(deltaDirection > 0 ? 1 : -1);
    setTimeout(updateScrollState, 350);
  };

  return (
    <div className="relative">
      {/* Top Controls Strip: Room count, Auto-scroll status & Left/Right buttons */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-stone-600 uppercase tracking-wider bg-stone-100 px-3 py-1 rounded-full border border-stone-200/70">
            {rooms.length} Suites in Row
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-800 bg-white border border-stone-200 px-3 py-1 rounded-full transition-colors cursor-pointer"
            title={isPaused ? "Resume Auto-scroll" : "Pause Auto-scroll"}
          >
            {isPaused ? <Play className="w-3 h-3 text-emerald-600" /> : <Pause className="w-3 h-3 text-amber-600" />}
            <span>{isPaused ? 'Auto-scroll Paused' : (direction === 1 ? 'Auto-scrolling Right ➔' : 'Auto-scrolling Left ⬅')}</span>
          </button>
        </div>

        {/* Left & Right Manual Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleManualScroll(-1)}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-2xl bg-white border border-stone-200/90 shadow-sm hover:shadow-md hover:bg-stone-50 active:scale-95 text-stone-700 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            type="button"
            onClick={() => handleManualScroll(1)}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-2xl bg-white border border-stone-200/90 shadow-sm hover:shadow-md hover:bg-stone-50 active:scale-95 text-stone-700 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Row with 10 Cards */}
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto pb-6 pt-2 px-1 scroll-smooth select-none cursor-grab active:cursor-grabbing"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {rooms.map((room, i) => (
          <div key={room.id} className="w-[300px] sm:w-[330px] md:w-[350px] shrink-0">
            <RoomCard room={room} index={i} category={category} onBook={onBook} />
          </div>
        ))}
      </div>

      {/* Subtle Progress Bar */}
      <div className="w-full bg-stone-200/70 h-1.5 rounded-full overflow-hidden mt-2 max-w-sm mx-auto">
        <div
          className="bg-amber-600 h-full rounded-full transition-all duration-150"
          style={{ width: `${Math.max(10, scrollProgress)}%` }}
        />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   SECTION HEADER
───────────────────────────────────────────── */
const SectionHeader = ({ icon: Icon, title, subtitle, barColor, tagClass }) => (
  <div className="text-center max-w-3xl mx-auto mb-10 px-4">
    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border mb-4 ${tagClass}`}>
      <Icon className="w-3.5 h-3.5" /> {title} Suites & Rooms
    </div>
    <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-stone-900 mb-3 leading-tight">{subtitle}</h2>
    <div className={`w-20 h-1 rounded-full mx-auto ${barColor}`} />
  </div>
);

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
const Prices = () => {
  const [activeTab, setActiveTab] = useState('bachelor');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});
  const bachelorRef = useRef(null);
  const coupleRef = useRef(null);
  const familyRef = useRef(null);

  const handleOpenBookingModal = (data = {}) => {
    setModalInitialData(data);
    setIsBookingModalOpen(true);
  };

  const sectionRefs = { bachelor: bachelorRef, couple: coupleRef, family: familyRef };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTab(entry.target.dataset.section);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    [bachelorRef, coupleRef, familyRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (section) => {
    sectionRefs[section]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tabs = [
    { key: 'bachelor', label: 'Bachelor (10 Rooms)',  icon: User,  activeClass: 'bg-blue-600 text-white shadow-md',  inactiveClass: 'text-blue-600 hover:bg-blue-50' },
    { key: 'couple',   label: 'Couple (10 Rooms)',    icon: Heart, activeClass: 'bg-rose-600 text-white shadow-md',  inactiveClass: 'text-rose-600 hover:bg-rose-50'  },
    { key: 'family',   label: 'Family (10 Rooms)',    icon: Users, activeClass: 'bg-amber-600 text-white shadow-md', inactiveClass: 'text-amber-600 hover:bg-amber-50' },
  ];

  return (
    <div className="bg-stone-50 text-stone-800 selection:bg-amber-500 selection:text-white">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 py-20 md:py-28">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" /> 30 Curated Luxury Rooms Across 3 Categories
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-extrabold text-white leading-tight mb-5">
            Explore All{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Room Options
            </span>{' '}
            & Rates
          </h1>
          <p className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Browse through 10 unique room types in each category with interactive horizontal auto-scrolling, detailed inclusions, and instant reservations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              { icon: Bed,        value: '30',   label: 'Unique Rooms'         },
              { icon: Star,       value: '4.8',  label: 'Avg Star Rating'      },
              { icon: BadgeCheck, value: '2000+',label: 'Verified Reviews'     },
              { icon: Shield,     value: '100%', label: 'Best Rate Guarantee'  },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span className="text-2xl font-extrabold text-white">{value}</span>
                </div>
                <p className="text-xs text-stone-400 uppercase tracking-wider font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFFERS RIBBON ── */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 py-3 px-4">
        <div className="flex items-center justify-center gap-3 flex-wrap text-sm font-semibold text-white">
          <Flame className="w-4 h-4 shrink-0" />
          <span>Weekend Special: Up to <strong>25% OFF</strong> on select Suites!</span>
          <span className="hidden sm:inline text-white/60">|</span>
          <span className="hidden sm:flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            Use promo code <strong className="bg-white/20 px-2 py-0.5 rounded ml-1">RKWEEKEND</strong>
          </span>
        </div>
      </div>

      {/* ── STICKY TAB NAV ── */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {tabs.map(({ key, label, icon: Icon, activeClass, inactiveClass }) => (
              <button
                key={key}
                id={`prices-tab-${key}`}
                onClick={() => scrollTo(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeTab === key ? activeClass : `text-stone-600 ${inactiveClass}`
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {activeTab === key && <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-stone-500">
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            <span>24/7 Booking Support:</span>
            <a href="tel:+919876543210" className="text-stone-800 font-bold hover:text-amber-600 transition-colors">
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>

      {/* ── 1. BACHELOR SECTION (10 CARDS CONTINUOUS AUTO-SCROLL) ── */}
      <section ref={bachelorRef} data-section="bachelor" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            icon={User}
            title="Bachelor"
            subtitle="10 Vibrant, High-Tech Rooms for Solo Travelers & Friends"
            barColor="bg-blue-500"
            tagClass="bg-blue-50 text-blue-700 border-blue-200"
          />

          {/* Continuous Auto-Scrolling Row with 10 Cards */}
          <RoomRowCarousel
            rooms={bachelorRooms}
            category="bachelor"
            onBook={handleOpenBookingModal}
            themeColor="blue"
          />

          <div className="mt-10 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-white text-xl font-bold mb-1">Planning a Group Getaway with Friends?</h3>
              <p className="text-blue-100 text-sm">Book 3+ rooms together and get up to 20% discount + complimentary cocktail bucket.</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenBookingModal({ category: 'batchelor' })}
              className="shrink-0 flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-blue-700 font-bold text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" /> Get Group Quote
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="border-t border-dashed border-stone-300" /></div>

      {/* ── 2. COUPLE SECTION (10 CARDS CONTINUOUS AUTO-SCROLL) ── */}
      <section ref={coupleRef} data-section="couple" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-rose-50/40">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            icon={Heart}
            title="Couple"
            subtitle="10 Romantic Suites Designed for Intimate Memories"
            barColor="bg-rose-500"
            tagClass="bg-rose-50 text-rose-700 border-rose-200"
          />

          {/* Continuous Auto-Scrolling Row with 10 Cards */}
          <RoomRowCarousel
            rooms={coupleRooms}
            category="couple"
            onBook={handleOpenBookingModal}
            themeColor="rose"
          />

          <div className="mt-10 rounded-3xl bg-gradient-to-r from-rose-600 to-pink-700 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-white text-xl font-bold mb-1">Celebrating an Anniversary or Honeymoon?</h3>
              <p className="text-rose-100 text-sm">Let our romance concierge arrange rose petal setups, candlelight dinners, and spa sessions.</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenBookingModal({ category: 'couple' })}
              className="shrink-0 flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-rose-700 font-bold text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Plan Romance Stay
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6"><div className="border-t border-dashed border-stone-300" /></div>

      {/* ── 3. FAMILY SECTION (10 CARDS CONTINUOUS AUTO-SCROLL) ── */}
      <section ref={familyRef} data-section="family" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            icon={Users}
            title="Family"
            subtitle="10 Spacious Suites & Villas Built for Every Family"
            barColor="bg-amber-500"
            tagClass="bg-amber-50 text-amber-700 border-amber-200"
          />

          {/* Continuous Auto-Scrolling Row with 10 Cards */}
          <RoomRowCarousel
            rooms={familyRooms}
            category="family"
            onBook={handleOpenBookingModal}
            themeColor="amber"
          />

          <div className="mt-10 rounded-3xl bg-gradient-to-r from-amber-600 to-orange-700 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="text-white text-xl font-bold mb-1">Large Family Reunion or Corporate Retreat?</h3>
              <p className="text-amber-100 text-sm">Bespoke multi-villa packages with dedicated butler, catering, and kids activities.</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenBookingModal({ category: 'family' })}
              className="shrink-0 flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-amber-700 font-bold text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" /> Contact Family Concierge
            </button>
          </div>
        </div>
      </section>

      {/* ── TRUST & PERKS STRIP ── */}
      <section className="bg-stone-900 py-14 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Shield,     title: 'Best Price Guarantee', desc: "Direct bookings always receive our lowest available rates."    },
            { icon: Clock,      title: 'Free 24h Cancellation',desc: 'Flexible bookings with no cancellation penalties.'              },
            { icon: BadgeCheck, title: 'Verified 5-Star Rooms', desc: 'Every suite is inspected and sanitized before check-in.'       },
            { icon: TrendingUp, title: 'VIP Loyalty Perks',    desc: 'Earn loyalty points and complimentary room upgrades.'           },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Icon className="w-6 h-6 text-amber-400" />
              </div>
              <h4 className="text-white font-bold text-sm">{title}</h4>
              <p className="text-stone-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL BOOKING CTA ── */}
      <section className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <Crown className="w-12 h-12 text-amber-200 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-white mb-3">
            Ready for a 5-Star Experience?
          </h2>
          <p className="text-amber-100 text-base mb-8 leading-relaxed">
            Reserve your stay directly with us for guaranteed best rates, complimentary breakfast, and personalized concierge care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpenBookingModal({})}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-amber-800 font-extrabold text-sm shadow-2xl hover:scale-105 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5" /> Book Your Stay Now
            </button>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-all"
            >
              <Phone className="w-5 h-5" /> +91 98765 43210
            </a>
          </div>
        </div>
      </section>

      {/* ── INSTANT RESERVATION MODAL ── */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialData={modalInitialData}
      />
    </div>
  );
};

export default Prices;
