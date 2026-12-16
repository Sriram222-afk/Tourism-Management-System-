import taj from "@/assets/taj.jpg";
import goa from "@/assets/goa.jpg";
import jaipur from "@/assets/jaipur.jpg";
import kerala from "@/assets/kerala.jpg";
import varanasi from "@/assets/varanasi.jpg";
import manali from "@/assets/manali.jpg";
import kashmir from "@/assets/kashmir.jpg";
import mysore from "@/assets/mysore.jpg";
import hampi from "@/assets/hampi.jpg";
import rishikesh from "@/assets/rishikesh.jpg";

export type Category = "Heritage" | "Beach" | "Mountains" | "Spiritual" | "Nature";

export type Destination = {
  id: string;
  name: string;
  location: string;
  state: string;
  region: "North" | "South" | "West" | "East";
  category: Category;
  image: string;
  description: string;
  price: number;
  rating: number;
  bestTime: string;
};

export const destinations: Destination[] = [
  { id: "taj-mahal", name: "Taj Mahal", location: "Agra, Uttar Pradesh", state: "Uttar Pradesh", region: "North", category: "Heritage", image: taj, description: "The ivory-white marble mausoleum on the Yamuna, a timeless symbol of love and one of the Seven Wonders of the World.", price: 8999, rating: 4.9, bestTime: "Oct – Mar" },
  { id: "goa", name: "Goa", location: "Goa", state: "Goa", region: "West", category: "Beach", image: goa, description: "Sun-kissed beaches, Portuguese churches, vibrant nightlife and fresh seafood along India's favourite coastline.", price: 12499, rating: 4.7, bestTime: "Nov – Feb" },
  { id: "jaipur", name: "Jaipur", location: "Jaipur, Rajasthan", state: "Rajasthan", region: "North", category: "Heritage", image: jaipur, description: "The Pink City of royal palaces, hilltop forts, bustling bazaars and the iconic Hawa Mahal.", price: 9999, rating: 4.8, bestTime: "Oct – Mar" },
  { id: "kerala", name: "Kerala", location: "Munnar & Alleppey, Kerala", state: "Kerala", region: "South", category: "Nature", image: kerala, description: "God's Own Country — misty tea hills, tranquil backwaters, houseboats and Ayurvedic retreats.", price: 15999, rating: 4.9, bestTime: "Sep – Mar" },
  { id: "varanasi", name: "Varanasi", location: "Varanasi, Uttar Pradesh", state: "Uttar Pradesh", region: "North", category: "Spiritual", image: varanasi, description: "One of the world's oldest living cities, with sacred ghats and the mesmerising Ganga Aarti at dusk.", price: 7499, rating: 4.7, bestTime: "Oct – Mar" },
  { id: "manali", name: "Manali", location: "Manali, Himachal Pradesh", state: "Himachal Pradesh", region: "North", category: "Mountains", image: manali, description: "Snow-capped peaks, pine forests, Solang Valley adventures and the road to Rohtang Pass.", price: 13999, rating: 4.8, bestTime: "Mar – Jun" },
  { id: "kashmir", name: "Kashmir", location: "Srinagar, Jammu & Kashmir", state: "Jammu & Kashmir", region: "North", category: "Mountains", image: kashmir, description: "Paradise on Earth — shikara rides on Dal Lake, Mughal gardens and the meadows of Gulmarg.", price: 18999, rating: 4.9, bestTime: "Apr – Oct" },
  { id: "mysore", name: "Mysore Palace", location: "Mysuru, Karnataka", state: "Karnataka", region: "South", category: "Heritage", image: mysore, description: "A dazzling Indo-Saracenic palace lit by nearly 100,000 bulbs, the jewel of the royal city of Mysuru.", price: 6999, rating: 4.6, bestTime: "Oct – Feb" },
  { id: "hampi", name: "Hampi", location: "Hampi, Karnataka", state: "Karnataka", region: "South", category: "Heritage", image: hampi, description: "A UNESCO World Heritage site of Vijayanagara ruins, stone chariots and boulder-strewn landscapes.", price: 7999, rating: 4.7, bestTime: "Oct – Feb" },
  { id: "rishikesh", name: "Rishikesh", location: "Rishikesh, Uttarakhand", state: "Uttarakhand", region: "North", category: "Spiritual", image: rishikesh, description: "The Yoga Capital of the World — river rafting, suspension bridges and ashrams on the holy Ganges.", price: 8499, rating: 4.8, bestTime: "Sep – Jun" },
];

export const hotels = [
  { id: "h1", name: "The Oberoi Amarvilas", city: "Agra", image: taj, price: 32000, rating: 4.9, amenities: ["Taj view", "Spa", "Pool"] },
  { id: "h2", name: "Taj Exotica Resort", city: "Goa", image: goa, price: 21500, rating: 4.8, amenities: ["Beachfront", "Pool", "Breakfast"] },
  { id: "h3", name: "Rambagh Palace", city: "Jaipur", image: jaipur, price: 45000, rating: 4.9, amenities: ["Heritage", "Spa", "Fine dining"] },
  { id: "h4", name: "Kumarakom Lake Resort", city: "Kerala", image: kerala, price: 18500, rating: 4.8, amenities: ["Backwaters", "Ayurveda", "Pool"] },
  { id: "h5", name: "The Himalayan", city: "Manali", image: manali, price: 9800, rating: 4.6, amenities: ["Mountain view", "Fireplace", "Wi-Fi"] },
  { id: "h6", name: "Sukoon Houseboat", city: "Srinagar", image: kashmir, price: 14200, rating: 4.7, amenities: ["Lake view", "Shikara", "Meals"] },
];

export const packages = [
  { id: "p1", name: "Golden Triangle Explorer", route: "Delhi • Agra • Jaipur", days: 6, image: jaipur, price: 24999, rating: 4.8, includes: ["Hotels", "Breakfast", "Guide", "AC Cab"] },
  { id: "p2", name: "Kerala Backwater Bliss", route: "Kochi • Munnar • Alleppey", days: 5, image: kerala, price: 21999, rating: 4.9, includes: ["Houseboat", "Hotels", "Transfers"] },
  { id: "p3", name: "Himalayan Escape", route: "Manali • Solang • Kasol", days: 7, image: manali, price: 26499, rating: 4.7, includes: ["Volvo", "Hotels", "Activities"] },
  { id: "p4", name: "Kashmir Paradise", route: "Srinagar • Gulmarg • Pahalgam", days: 6, image: kashmir, price: 32999, rating: 4.9, includes: ["Flights", "Houseboat", "Meals"] },
  { id: "p5", name: "Spiritual India", route: "Varanasi • Rishikesh • Haridwar", days: 6, image: varanasi, price: 19999, rating: 4.7, includes: ["Hotels", "Aarti tours", "Train"] },
  { id: "p6", name: "Karnataka Heritage Trail", route: "Mysuru • Hampi • Coorg", days: 5, image: hampi, price: 18499, rating: 4.6, includes: ["Hotels", "Guide", "AC Cab"] },
];

export const transport = [
  { id: "t1", mode: "Flights", desc: "Domestic flights across 100+ cities with instant e-tickets.", from: 2499 },
  { id: "t2", mode: "Trains", desc: "Book IRCTC trains with live seat availability and PNR tracking.", from: 450 },
  { id: "t3", mode: "Buses", desc: "AC Volvo & sleeper buses from trusted operators.", from: 599 },
  { id: "t4", mode: "Cabs", desc: "Outstation and airport cabs with verified drivers.", from: 11 },
];

export const reviews = [
  { name: "Priya Sharma", city: "Mumbai", rating: 5, text: "Our Kerala backwater trip was magical. The houseboat, the food, the planning — everything was flawless!" },
  { name: "Rahul Verma", city: "Bengaluru", rating: 5, text: "Booked the Golden Triangle package for my parents. Excellent guides and super comfortable hotels." },
  { name: "Ananya Iyer", city: "Chennai", rating: 4, text: "Kashmir was a dream. Booking was quick and the support team responded within minutes." },
  { name: "Arjun Mehta", city: "Delhi", rating: 5, text: "Rafting in Rishikesh and the evening aarti — The Art of Travel made it so easy to plan." },
];

export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
