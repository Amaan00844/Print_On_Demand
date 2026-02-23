import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Product from '../models/Product';
import connectDB from '../config/db';

dotenv.config();

const productsToSeed = [
  // APPAREL
  { 
    name: "Classic T-Shirt", 
    cat: "Apparel", 
    price: 25.00, 
    imgKey: "tshirt", 
    desc: "Blank t-shirt mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Hoodie", 
    cat: "Apparel", 
    price: 45.00, 
    imgKey: "hoodie", 
    desc: "Blank hoodie mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Crewneck Sweatshirt", 
    cat: "Apparel", 
    price: 35.00, 
    imgKey: "sweatshirt", 
    desc: "Blank sweatshirt mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Essential Tank Top", 
    cat: "Apparel", 
    price: 22.00, 
    imgKey: "tank", 
    desc: "Blank tank top mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Long Sleeve Shirt", 
    cat: "Apparel", 
    price: 28.00, 
    imgKey: "longsleeve", 
    desc: "Blank long sleeve shirt mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Polo Shirt", 
    cat: "Apparel", 
    price: 32.00, 
    imgKey: "polo", 
    desc: "Blank polo shirt mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Zip-Up Hoodie", 
    cat: "Apparel", 
    price: 48.00, 
    imgKey: "ziphoodie", 
    desc: "Blank zip-up hoodie mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Crop Top", 
    cat: "Apparel", 
    price: 24.00, 
    imgKey: "croptop", 
    desc: "Blank crop top mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Baby Onesie", 
    cat: "Apparel", 
    price: 18.00, 
    imgKey: "onesie", 
    desc: "Blank baby onesie mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Leggings", 
    cat: "Apparel", 
    price: 38.00, 
    imgKey: "leggings", 
    desc: "Blank leggings mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Sports Bra", 
    cat: "Apparel", 
    price: 34.00, 
    imgKey: "sportsbra", 
    desc: "Blank sports bra mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Comfort Socks", 
    cat: "Apparel", 
    price: 12.00, 
    imgKey: "socks", 
    desc: "Blank socks mockup on pure white background, side view pair displayed, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // BAGS & ACCESSORIES
  { 
    name: "Canvas Tote Bag", 
    cat: "Accessories", 
    price: 18.00, 
    imgKey: "tote", 
    desc: "Blank tote bag mockup on pure white background, front view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Performance Backpack", 
    cat: "Accessories", 
    price: 55.00, 
    imgKey: "backpack", 
    desc: "Blank backpack mockup on pure white background, front view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Drawstring Bag", 
    cat: "Accessories", 
    price: 16.00, 
    imgKey: "drawstring", 
    desc: "Blank drawstring bag mockup on pure white background, front view flat or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Cosmetic Bag", 
    cat: "Accessories", 
    price: 15.00, 
    imgKey: "cosmetic", 
    desc: "Blank cosmetic bag mockup on pure white background, front view flat surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Fanny Pack", 
    cat: "Accessories", 
    price: 22.00, 
    imgKey: "fannypack", 
    desc: "Blank fanny pack mockup on pure white background, front view flat surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Messenger Bag", 
    cat: "Accessories", 
    price: 45.00, 
    imgKey: "messenger", 
    desc: "Blank messenger bag mockup on pure white background, front view standing or flat, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Duffel Bag", 
    cat: "Accessories", 
    price: 65.00, 
    imgKey: "duffel", 
    desc: "Blank duffel bag mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Impact Phone Case", 
    cat: "Accessories", 
    price: 25.00, 
    imgKey: "phone", 
    desc: "Blank phone case mockup on pure white background, back view showing full surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Elite Laptop Sleeve", 
    cat: "Accessories", 
    price: 34.00, 
    imgKey: "laptop", 
    desc: "Blank laptop sleeve mockup on pure white background, front view flat or standing, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "AirPods Pro Case", 
    cat: "Accessories", 
    price: 15.00, 
    imgKey: "airpods", 
    desc: "Blank AirPods case mockup on pure white background, front view showing full surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // HEADWEAR
  { 
    name: "Baseball Cap", 
    cat: "Headwear", 
    price: 24.00, 
    imgKey: "cap", 
    desc: "Blank baseball cap mockup on pure white background, front view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Comfort Dad Hat", 
    cat: "Headwear", 
    price: 22.00, 
    imgKey: "dadhat", 
    desc: "Blank dad hat mockup on pure white background, front view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Snapback", 
    cat: "Headwear", 
    price: 26.00, 
    imgKey: "snapback", 
    desc: "Blank snapback mockup on pure white background, front view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Winter Beanie", 
    cat: "Headwear", 
    price: 19.00, 
    imgKey: "beanie", 
    desc: "Blank beanie mockup on pure white background, front view on flat surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Urban Bucket Hat", 
    cat: "Headwear", 
    price: 28.00, 
    imgKey: "buckethat", 
    desc: "Blank bucket hat mockup on pure white background, front view on flat surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Sport Visor", 
    cat: "Headwear", 
    price: 18.00, 
    imgKey: "visor", 
    desc: "Blank visor mockup on pure white background, front view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Trucker Hat", 
    cat: "Headwear", 
    price: 24.00, 
    imgKey: "truckerhat", 
    desc: "Blank trucker hat mockup on pure white background, front view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // HOME DECOR
  { 
    name: "Gallery Canvas Print", 
    cat: "Home Decor", 
    price: 75.00, 
    imgKey: "canvas", 
    desc: "Blank canvas print mockup on pure white background, front view standing or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Framed Print", 
    cat: "Home Decor", 
    price: 85.00, 
    imgKey: "framedprint", 
    desc: "Blank framed print mockup on pure white background, front view standing or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Matte Poster", 
    cat: "Home Decor", 
    price: 20.00, 
    imgKey: "poster", 
    desc: "Blank poster mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Industrial Metal Print", 
    cat: "Home Decor", 
    price: 95.00, 
    imgKey: "metalprint", 
    desc: "Blank metal print mockup on pure white background, front view standing or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Sleek Acrylic Print", 
    cat: "Home Decor", 
    price: 110.00, 
    imgKey: "acrylicprint", 
    desc: "Blank acrylic print mockup on pure white background, front view standing or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Rustic Wood Print", 
    cat: "Home Decor", 
    price: 80.00, 
    imgKey: "woodprint", 
    desc: "Blank wood print mockup on pure white background, front view standing or flat, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Wall Tapestry", 
    cat: "Home Decor", 
    price: 45.00, 
    imgKey: "tapestry", 
    desc: "Blank wall tapestry mockup on pure white background, front view hanging or flat, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Throw Pillow", 
    cat: "Home Decor", 
    price: 32.00, 
    imgKey: "pillow", 
    desc: "Blank throw pillow mockup on pure white background, front view showing front face, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Standard Pillow Case", 
    cat: "Home Decor", 
    price: 18.00, 
    imgKey: "pillowcase", 
    desc: "Blank pillow case mockup on pure white background, front view flat or on pillow form, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Essential Blanket", 
    cat: "Home Decor", 
    price: 55.00, 
    imgKey: "blanket", 
    desc: "Blank blanket mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Soft Fleece Blanket", 
    cat: "Home Decor", 
    price: 48.00, 
    imgKey: "fleeceblanket", 
    desc: "Blank fleece blanket mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Plush Sherpa Blanket", 
    cat: "Home Decor", 
    price: 75.00, 
    imgKey: "sherpablanket", 
    desc: "Blank sherpa blanket mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Luxury Duvet Cover", 
    cat: "Home Decor", 
    price: 95.00, 
    imgKey: "duvet", 
    desc: "Blank duvet cover mockup on pure white background, front view flat or draped, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Designer Shower Curtain", 
    cat: "Home Decor", 
    price: 45.00, 
    imgKey: "showercurtain", 
    desc: "Blank shower curtain mockup on pure white background, front view hanging or flat, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Non-Slip Bath Mat", 
    cat: "Home Decor", 
    price: 28.00, 
    imgKey: "bathmat", 
    desc: "Blank bath mat mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Area Rug", 
    cat: "Home Decor", 
    price: 150.00, 
    imgKey: "rug", 
    desc: "Blank area rug mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Door Mat", 
    cat: "Home Decor", 
    price: 35.00, 
    imgKey: "doormat", 
    desc: "Blank door mat mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Modern Wall Clock", 
    cat: "Home Decor", 
    price: 40.00, 
    imgKey: "clock", 
    desc: "Blank wall clock mockup on pure white background, front view showing clock face, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // DRINKWARE
  { 
    name: "Classic Coffee Mug", 
    cat: "Drinkware", 
    price: 15.00, 
    imgKey: "mug", 
    desc: "Blank coffee mug mockup on pure white background, side view showing wrap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Travel Commuter Mug", 
    cat: "Drinkware", 
    price: 28.00, 
    imgKey: "travelmug", 
    desc: "Blank travel mug mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Adventure Water Bottle", 
    cat: "Drinkware", 
    price: 32.00, 
    imgKey: "bottle", 
    desc: "Blank water bottle mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Insulated Tumbler", 
    cat: "Drinkware", 
    price: 35.00, 
    imgKey: "tumbler", 
    desc: "Blank tumbler mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Elegant Wine Glass", 
    cat: "Drinkware", 
    price: 22.00, 
    imgKey: "wineglass", 
    desc: "Blank wine glass mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Beer Mug", 
    cat: "Drinkware", 
    price: 24.00, 
    imgKey: "beermug", 
    desc: "Blank beer mug mockup on pure white background, side view showing wrap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Shot Glass", 
    cat: "Drinkware", 
    price: 10.00, 
    imgKey: "shotglass", 
    desc: "Blank shot glass mockup on pure white background, side view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Adventure Camping Mug", 
    cat: "Drinkware", 
    price: 18.00, 
    imgKey: "campmug", 
    desc: "Blank camping mug mockup on pure white background, side view showing wrap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Enamel Mug", 
    cat: "Drinkware", 
    price: 20.00, 
    imgKey: "enamelmug", 
    desc: "Blank enamel mug mockup on pure white background, side view showing wrap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // STATIONERY & PAPER GOODS
  { 
    name: "Elite Notebook", 
    cat: "Stationery", 
    price: 18.00, 
    imgKey: "notebook", 
    desc: "Blank notebook mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Classic Journal", 
    cat: "Stationery", 
    price: 20.00, 
    imgKey: "journal", 
    desc: "Blank journal mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Spiral Bound Notebook", 
    cat: "Stationery", 
    price: 16.00, 
    imgKey: "spiralnotebook", 
    desc: "Blank spiral notebook mockup on pure white background, front cover view flat or standing, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Daily Planner", 
    cat: "Stationery", 
    price: 22.00, 
    imgKey: "planner", 
    desc: "Blank planner mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Creative Sketchbook", 
    cat: "Stationery", 
    price: 25.00, 
    imgKey: "sketchbook", 
    desc: "Blank sketchbook mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Personalized Greeting Card", 
    cat: "Stationery", 
    price: 5.00, 
    imgKey: "greetingcard", 
    desc: "Blank greeting card mockup on pure white background, front view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Postcard", 
    cat: "Stationery", 
    price: 3.50, 
    imgKey: "postcard", 
    desc: "Blank postcard mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Business Cards", 
    cat: "Stationery", 
    price: 15.00, 
    imgKey: "businesscard", 
    desc: "Blank business card mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Full-Sheet Stickers", 
    cat: "Stationery", 
    price: 10.00, 
    imgKey: "stickers", 
    desc: "Blank sticker sheet mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Bookmark", 
    cat: "Stationery", 
    price: 4.00, 
    imgKey: "bookmark", 
    desc: "Blank bookmark mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Standard Wall Calendar", 
    cat: "Stationery", 
    price: 25.00, 
    imgKey: "calendar", 
    desc: "Blank calendar mockup on pure white background, front view showing cover or current month, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Executive Desk Calendar", 
    cat: "Stationery", 
    price: 20.00, 
    imgKey: "deskcalendar", 
    desc: "Blank desk calendar mockup on pure white background, front view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Wall Calendar", 
    cat: "Stationery", 
    price: 28.00, 
    imgKey: "wallcalendar", 
    desc: "Blank wall calendar mockup on pure white background, front view flat or hanging, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Wrapping Paper", 
    cat: "Stationery", 
    price: 12.00, 
    imgKey: "wrappingpaper", 
    desc: "Blank wrapping paper mockup on pure white background, top view flat lay showing pattern area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Personalized Gift Tags", 
    cat: "Stationery", 
    price: 8.00, 
    imgKey: "gifttags", 
    desc: "Blank gift tag mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // OFFICE & DESK ITEMS
  { 
    name: "Studio Mouse Pad", 
    cat: "Office", 
    price: 15.00, 
    imgKey: "mousepad", 
    desc: "Blank mouse pad mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Desk Mat", 
    cat: "Office", 
    price: 28.00, 
    imgKey: "deskmat", 
    desc: "Blank desk mat mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Professional Clipboard", 
    cat: "Office", 
    price: 18.00, 
    imgKey: "clipboard", 
    desc: "Blank clipboard mockup on pure white background, front view flat or angled, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Ceramic Pen Holder", 
    cat: "Office", 
    price: 14.00, 
    imgKey: "penholder", 
    desc: "Blank pen holder mockup on pure white background, front view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // KITCHEN ITEMS
  { 
    name: "Wooden Cutting Board", 
    cat: "Kitchen", 
    price: 35.00, 
    imgKey: "cuttingboard", 
    desc: "Blank cutting board mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Round Coaster", 
    cat: "Kitchen", 
    price: 8.00, 
    imgKey: "coaster", 
    desc: "Blank coaster mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Durable Placemat", 
    cat: "Kitchen", 
    price: 12.00, 
    imgKey: "placemat", 
    desc: "Blank placemat mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Elegant Table Runner", 
    cat: "Kitchen", 
    price: 38.00, 
    imgKey: "tablerunner", 
    desc: "Blank table runner mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium White Apron", 
    cat: "Kitchen", 
    price: 24.00, 
    imgKey: "apron", 
    desc: "Blank apron mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Padded Oven Mitt", 
    cat: "Kitchen", 
    price: 15.00, 
    imgKey: "ovenmitt", 
    desc: "Blank oven mitt mockup on pure white background, front view flat or standing, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Quilted Pot Holder", 
    cat: "Kitchen", 
    price: 12.00, 
    imgKey: "potholder", 
    desc: "Blank pot holder mockup on pure white background, top view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Absorbent Dish Towel", 
    cat: "Kitchen", 
    price: 14.00, 
    imgKey: "dishtowel", 
    desc: "Blank dish towel mockup on pure white background, front view flat lay or folded, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Pet Bandana", 
    cat: "Pet", 
    price: 12.00, 
    imgKey: "petbandana", 
    desc: "Blank pet bandana mockup on pure white background, flat lay triangular view, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Cozy Pet Bed", 
    cat: "Pet", 
    price: 45.00, 
    imgKey: "petbed", 
    desc: "Blank pet bed mockup on pure white background, angled view showing top surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Ceramic Pet Bowl", 
    cat: "Pet", 
    price: 18.00, 
    imgKey: "petbowl", 
    desc: "Blank pet bowl mockup on pure white background, angled view showing exterior, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Pet Tag", 
    cat: "Pet", 
    price: 8.00, 
    imgKey: "pettag", 
    desc: "Blank pet tag mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Soft Pet Blanket", 
    cat: "Pet", 
    price: 25.00, 
    imgKey: "petblanket", 
    desc: "Blank pet blanket mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // OUTDOOR & LIFESTYLE
  { 
    name: "Performance Yoga Mat", 
    cat: "Lifestyle", 
    price: 65.00, 
    imgKey: "yoga", 
    desc: "Blank yoga mat mockup on pure white background, rolled or unrolled top view, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Large Beach Towel", 
    cat: "Lifestyle", 
    price: 35.00, 
    imgKey: "beachtowel", 
    desc: "Blank beach towel mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Quick-Dry Gym Towel", 
    cat: "Lifestyle", 
    price: 15.00, 
    imgKey: "gymtowel", 
    desc: "Blank gym towel mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Outdoor Picnic Blanket", 
    cat: "Lifestyle", 
    price: 45.00, 
    imgKey: "picnicblanket", 
    desc: "Blank picnic blanket mockup on pure white background, folded view showing front panel, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Umbrella", 
    cat: "Lifestyle", 
    price: 30.00, 
    imgKey: "umbrella", 
    desc: "Blank umbrella mockup on pure white background, side view showing canopy panels, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Vibrant Garden Flag", 
    cat: "Lifestyle", 
    price: 18.00, 
    imgKey: "gardenflag", 
    desc: "Blank garden flag mockup on pure white background, front view hanging or flat, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Comfort Flip-Flops", 
    cat: "Lifestyle", 
    price: 22.00, 
    imgKey: "flipflops", 
    desc: "Blank flip-flops mockup on pure white background, top view showing foot bed, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Sport Slides", 
    cat: "Lifestyle", 
    price: 28.00, 
    imgKey: "slides", 
    desc: "Blank slides mockup on pure white background, top view showing strap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // NOVELTY ITEMS
  { 
    name: "Jigsaw Puzzle", 
    cat: "Novelty", 
    price: 30.00, 
    imgKey: "puzzle", 
    desc: "Blank jigsaw puzzle mockup on pure white background, top view fully assembled, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Playing Card Deck", 
    cat: "Novelty", 
    price: 15.00, 
    imgKey: "playingcards", 
    desc: "Blank playing card deck mockup on pure white background, front view showing card back design, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Holiday Ornament", 
    cat: "Novelty", 
    price: 12.00, 
    imgKey: "ornament", 
    desc: "Blank ornament mockup on pure white background, front view showing customizable surface, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Keychain", 
    cat: "Novelty", 
    price: 8.00, 
    imgKey: "keychain", 
    desc: "Blank keychain mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Magnet", 
    cat: "Novelty", 
    price: 6.00, 
    imgKey: "magnet", 
    desc: "Blank magnet mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Button Pin", 
    cat: "Novelty", 
    price: 4.00, 
    imgKey: "buttonpin", 
    desc: "Blank button pin mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Embroidered Patch", 
    cat: "Novelty", 
    price: 10.00, 
    imgKey: "patch", 
    desc: "Blank patch mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Lanyard", 
    cat: "Novelty", 
    price: 12.00, 
    imgKey: "lanyard", 
    desc: "Blank lanyard mockup on pure white background, front view showing strap area, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Silicone Wristband", 
    cat: "Novelty", 
    price: 5.00, 
    imgKey: "wristband", 
    desc: "Blank wristband mockup on pure white background, front view flat or curved, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Luggage Tag", 
    cat: "Novelty", 
    price: 12.00, 
    imgKey: "luggagetag", 
    desc: "Blank luggage tag mockup on pure white background, front view flat lay, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },

  // BOOKS
  { 
    name: "Paperback Novel", 
    cat: "Books", 
    price: 15.00, 
    imgKey: "paperback", 
    desc: "Blank paperback novel mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Hardcover Book", 
    cat: "Books", 
    price: 25.00, 
    imgKey: "hardcover", 
    desc: "Blank hardcover book mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Custom Cookbook", 
    cat: "Books", 
    price: 35.00, 
    imgKey: "cookbook", 
    desc: "Blank cookbook mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Premium Photo Book", 
    cat: "Books", 
    price: 45.00, 
    imgKey: "photobook", 
    desc: "Blank photo book mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Creative Coloring Book", 
    cat: "Books", 
    price: 12.00, 
    imgKey: "coloringbook", 
    desc: "Blank coloring book mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Comic Book", 
    cat: "Books", 
    price: 10.00, 
    imgKey: "comicbook", 
    desc: "Blank comic book mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  },
  { 
    name: "Wedding Album", 
    cat: "Books", 
    price: 65.00, 
    imgKey: "weddingalbum", 
    desc: "Blank wedding album mockup on pure white background, front cover view standing upright, customization area clearly visible, no people, no props, no additional background elements, clean isolated product shot, professional ecommerce product photography, studio lighting, centered composition" 
  }
];

const MOCKUP_MAP: Record<string, string> = {
  // APPAREL - Standardized with ?auto=format&fit=crop&q=80&w=800
  tshirt: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
  hoodie: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
  sweatshirt: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
  tank: "https://images.unsplash.com/photo-1503342452485-86b7f545479f?auto=format&fit=crop&q=80&w=800",
  longsleeve: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800",
  polo: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&q=80&w=800",
  ziphoodie: "https://images.unsplash.com/photo-1555529669-e69e7aa0bd9a?auto=format&fit=crop&q=80&w=800",
  croptop: "https://images.unsplash.com/photo-1525171254930-643fc658b64e?auto=format&fit=crop&q=80&w=800",
  onesie: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
  leggings: "https://images.unsplash.com/photo-1506629082925-630bd563604f?auto=format&fit=crop&q=80&w=800",
  sportsbra: "https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?auto=format&fit=crop&q=80&w=800",
  socks: "https://images.unsplash.com/photo-1582967702281-998177fc6759?auto=format&fit=crop&q=80&w=800",

  // BAGS & ACCESSORIES
  tote: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
  backpack: "https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=800",
  drawstring: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&q=80&w=800",
  cosmetic: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800",
  fannypack: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=800",
  messenger: "https://images.unsplash.com/photo-1548036021-3877c4423aee?auto=format&fit=crop&q=80&w=800",
  duffel: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800",
  phone: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800",
  laptop: "https://images.unsplash.com/photo-1541140532154-b024d715b90a?auto=format&fit=crop&q=80&w=800",
  airpods: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&q=80&w=800",

  // HEADWEAR
  cap: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800",
  dadhat: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&q=80&w=800",
  snapback: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800",
  beanie: "https://images.unsplash.com/photo-1576871337622-98d48d890e49?auto=format&fit=crop&q=80&w=800",
  buckethat: "https://images.unsplash.com/photo-1565452309715-99d9ed7a836a?auto=format&fit=crop&q=80&w=800",
  visor: "https://images.unsplash.com/photo-1583073359231-8caeb61f365d?auto=format&fit=crop&q=80&w=800",
  truckerhat: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800",

  // HOME DECOR
  canvas: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=800",
  framedprint: "https://images.unsplash.com/photo-1583413230550-3351336466f2?auto=format&fit=crop&q=80&w=800",
  poster: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=800",
  metalprint: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800",
  acrylicprint: "https://images.unsplash.com/photo-1484101403033-57105d2b77ca?auto=format&fit=crop&q=80&w=800",
  woodprint: "https://images.unsplash.com/photo-1590483734724-383b9f180769?auto=format&fit=crop&q=80&w=800",
  tapestry: "https://images.unsplash.com/photo-1511285513508-27750e723287?auto=format&fit=crop&q=80&w=800",
  pillow: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800",
  pillowcase: "https://images.unsplash.com/photo-1491897551567-00f7e9c56632?auto=format&fit=crop&q=80&w=800",
  blanket: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800",
  fleeceblanket: "https://images.unsplash.com/photo-1498661694025-07212a631451?auto=format&fit=crop&q=80&w=800",
  sherpablanket: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=800",
  duvet: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=800",
  showercurtain: "https://images.unsplash.com/photo-1620626011161-04a08221888e?auto=format&fit=crop&q=80&w=800",
  bathmat: "https://images.unsplash.com/photo-1600566752355-39c9ff4a2ee6?auto=format&fit=crop&q=80&w=800",
  rug: "https://images.unsplash.com/photo-1534889156217-d3c8ed408220?auto=format&fit=crop&q=80&w=800",
  doormat: "https://images.unsplash.com/photo-1582049675549-d75753039d91?auto=format&fit=crop&q=80&w=800",
  clock: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=800",

  // DRINKWARE
  mug: "https://images.unsplash.com/photo-1514228742587-6b1558fbed50?auto=format&fit=crop&q=80&w=800",
  travelmug: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&q=80&w=800",
  bottle: "https://images.unsplash.com/photo-1602143303410-73b45fd15788?auto=format&fit=crop&q=80&w=800",
  tumbler: "https://images.unsplash.com/photo-1574633966541-037613768f6a?auto=format&fit=crop&q=80&w=800",
  wineglass: "https://images.unsplash.com/photo-1513558161214-7292497640d3?auto=format&fit=crop&q=80&w=800",
  beermug: "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&q=80&w=800",
  shotglass: "https://images.unsplash.com/photo-1498144846853-60ca2d43853b?auto=format&fit=crop&q=80&w=800",
  campmug: "https://images.unsplash.com/photo-1515437887702-86ec17702674?auto=format&fit=crop&q=80&w=800",
  enamelmug: "https://images.unsplash.com/photo-1520981757751-0a6ea72456f9?auto=format&fit=crop&q=80&w=800",

  // STATIONERY
  notebook: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=800",
  journal: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800",
  spiralnotebook: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=800",
  planner: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800",
  sketchbook: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
  greetingcard: "https://images.unsplash.com/photo-1543333308-259837a28e08?auto=format&fit=crop&q=80&w=800",
  postcard: "https://images.unsplash.com/photo-1516035054744-d474c5209db5?auto=format&fit=crop&q=80&w=800",
  businesscard: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=800",
  stickers: "https://images.unsplash.com/photo-1572314610787-805a963816a3?auto=format&fit=crop&q=80&w=800",
  bookmark: "https://images.unsplash.com/photo-1509339022327-1e1e25360a41?auto=format&fit=crop&q=80&w=800",
  calendar: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800",
  deskcalendar: "https://images.unsplash.com/photo-1506784920671-852655079a40?auto=format&fit=crop&q=80&w=800",
  wallcalendar: "https://images.unsplash.com/photo-1506784365140-b1ff200028e3?auto=format&fit=crop&q=80&w=800",
  wrappingpaper: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800",
  gifttags: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800",

  // OFFICE
  mousepad: "https://images.unsplash.com/photo-1629429466624-43c393bc677c?auto=format&fit=crop&q=80&w=800",
  deskmat: "https://images.unsplash.com/photo-1616628188506-4bf9f727878d?auto=format&fit=crop&q=80&w=800",
  clipboard: "https://images.unsplash.com/photo-1484480974629-282a3024925e?auto=format&fit=crop&q=80&w=800",
  penholder: "https://images.unsplash.com/photo-1582213708182-0124740f1f0e?auto=format&fit=crop&q=80&w=800",

  // KITCHEN
  cuttingboard: "https://images.unsplash.com/photo-1565121322421-1dc5d846c48f?auto=format&fit=crop&q=80&w=800",
  coaster: "https://images.unsplash.com/photo-1591824438708-ce405f36bc32?auto=format&fit=crop&q=80&w=800",
  placemat: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&q=80&w=800",
  tablerunner: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&q=80&w=800",
  apron: "https://images.unsplash.com/photo-1590424560243-7f726715b49a?auto=format&fit=crop&q=80&w=800",
  ovenmitt: "https://images.unsplash.com/photo-1590424560243-7f726715b49a?auto=format&fit=crop&q=80&w=800",
  potholder: "https://images.unsplash.com/photo-1590424560243-7f726715b49a?auto=format&fit=crop&q=80&w=800",
  dishtowel: "https://images.unsplash.com/photo-1522031939883-8a3e9c52d765?auto=format&fit=crop&q=80&w=800",

  // PET
  petbandana: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
  petbed: "https://images.unsplash.com/photo-1491897551567-00f7e9c56632?auto=format&fit=crop&q=80&w=800",
  petbowl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800",
  pettag: "https://images.unsplash.com/photo-1576201833505-64504106847a?auto=format&fit=crop&q=80&w=800",
  petblanket: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=800",

  // LIFESTYLE
  yoga: "https://images.unsplash.com/photo-1544126592-807daa215a75?auto=format&fit=crop&q=80&w=800",
  beachtowel: "https://images.unsplash.com/photo-1522031939883-8a3e9c52d765?auto=format&fit=crop&q=80&w=800",
  gymtowel: "https://images.unsplash.com/photo-1522031939883-8a3e9c52d765?auto=format&fit=crop&q=80&w=800",
  picnicblanket: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=800",
  umbrella: "https://images.unsplash.com/photo-1514336020525-4c6020525d8b?auto=format&fit=crop&q=80&w=800",
  gardenflag: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&q=80&w=800",
  flipflops: "https://images.unsplash.com/photo-1563212876-0f81e6498bb8?auto=format&fit=crop&q=80&w=800",
  slides: "https://images.unsplash.com/photo-1594931931322-9952097e376a?auto=format&fit=crop&q=80&w=800",

  // NOVELTY
  puzzle: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800",
  playingcards: "https://images.unsplash.com/photo-1511140596394-c3d9f12d511d?auto=format&fit=crop&q=80&w=800",
  ornament: "https://images.unsplash.com/photo-1543589077-47d3d0fca889?auto=format&fit=crop&q=80&w=800",
  keychain: "https://images.unsplash.com/photo-1584208226450-482270c32d4b?auto=format&fit=crop&q=80&w=800",
  magnet: "https://images.unsplash.com/photo-1589987607627-6169741f0101?auto=format&fit=crop&q=80&w=800",
  buttonpin: "https://images.unsplash.com/photo-1588691338102-520299748641?auto=format&fit=crop&q=80&w=800",
  patch: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
  lanyard: "https://images.unsplash.com/photo-1554034483-04fda0d3507b?auto=format&fit=crop&q=80&w=800",
  wristband: "https://images.unsplash.com/photo-1555529731-1191206f667d?auto=format&fit=crop&q=80&w=800",
  luggagetag: "https://images.unsplash.com/photo-1506197357449-6cbad0317735?auto=format&fit=crop&q=80&w=800",

  // BOOKS
  paperback: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
  hardcover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
  cookbook: "https://images.unsplash.com/photo-1556910111-c198a005ee9c?auto=format&fit=crop&q=80&w=800",
  photobook: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
  coloringbook: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
  comicbook: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?auto=format&fit=crop&q=80&w=800",
  weddingalbum: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=800",
};

const getMockupUrl = (key: string) => {
  const k = key.toLowerCase();
  if (MOCKUP_MAP[k]) return MOCKUP_MAP[k];
  for (const m in MOCKUP_MAP) {
    if (k.includes(m)) return MOCKUP_MAP[m];
  }
  return `https://images.unsplash.com/photo-1583573636246-18cb2246697f?q=80&w=800&auto=format&fit=crop`;
};

const seed = async () => {
  try {
    await connectDB();
    console.log('--- Cleaning Products ---');
    await Product.deleteMany({});
    
    console.log('--- Ensuring Admin ---');
    const adminEmail = 'admin@admin.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        password: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin'
      });
      console.log('Admin created: admin / admin');
    } else {
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Admin role updated to admin.');
    }

    console.log('--- Seeding Massive Product catalog ---');
    for (const p of productsToSeed) {
      await Product.create({
        name: p.name,
        description: p.desc,
        category: p.cat,
        basePrice: p.price,
        images: [{ url: getMockupUrl(p.imgKey), alt: p.name, isPrimary: true }],
        customization: { enabled: true },
        variants: [{ name: 'Default', price: p.price, stock: 999, isAvailable: true }]
      });
    }

    console.log(`Successfully seeded ${productsToSeed.length} products.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
