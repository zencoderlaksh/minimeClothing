import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import Video from "./models/Video.js";

dotenv.config();

const womenImages = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
];

const kidsImages = [
  "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1543854589-fdd815f176e0?auto=format&fit=crop&w=800&q=80",
];

const womenNames = [
  "Floral Midi Wrap Dress",
  "Silk Satin Camisole Top",
  "High-Waisted Linen Trousers",
  "Tailored Double-Breasted Blazer",
  "Ribbed Knit Cardigan",
  "Pleated Chiffon Maxi Skirt",
  "Cropped Denim Jacket",
  "Embroidered Boho Blouse",
  "Cashmere Blend Turtleneck",
  "Wide-Leg Palazzo Pants",
  "Satin Slip Evening Dress",
  "Oversized Cotton Poplin Shirt",
  "Belted Trench Coat",
  "Ruched Bodycon Mini Dress",
  "Relaxed Loungewear Co-ord Set",
];

const kidsNames = [
  "Organic Cotton Dino Tee",
  "Denim Overall Dungarees",
  "Pastel Rainbow Tulle Dress",
  "Fleece Lined Zip Hoodie",
  "Striped Sailor Polo Shirt",
  "Cargo Joggers with Pockets",
  "Floral Smocked Sundress",
  "Quilted Puffer Vest",
  "Soft Knit Bunny Sweater",
  "Checkered Flannel Overshirt",
  "Comfy Terry Sweatshirt Set",
  "Polka Dot Party Frock",
  "Stretch Chino Shorts",
  "Hooded Rainproof Windbreaker",
  "Printed Pajama Sleep Set",
];

const womenProducts = womenNames.map((name, idx) => {
  const img1 = womenImages[idx % womenImages.length];
  const img2 = womenImages[(idx + 1) % womenImages.length];
  const images = idx % 3 === 0 ? [img1] : [img1, img2]; // 1-2 images
  const price = 1499 + (idx % 6) * 400;
  return {
    name,
    description: `Stylish ${name.toLowerCase()} crafted from breathable, premium fabric for effortless everyday elegance.`,
    price,
    originalPrice: price + 500,
    category: "Women",
    subCategory: idx % 2 === 0 ? "Dresses" : "Tops & Bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    images,
    stock: 25 + idx,
    isActive: true,
    isTrending: idx < 4,
    isBestSeller: idx >= 4 && idx < 8,
  };
});

const kidsProducts = kidsNames.map((name, idx) => {
  const img1 = kidsImages[idx % kidsImages.length];
  const img2 = kidsImages[(idx + 1) % kidsImages.length];
  const images = idx % 3 === 0 ? [img1] : [img1, img2]; // 1-2 images
  const price = 799 + (idx % 5) * 250;
  return {
    name,
    description: `Playful and ultra-soft ${name.toLowerCase()} designed for all-day comfort and active kids.`,
    price,
    originalPrice: price + 300,
    category: "Kids",
    subCategory: idx % 2 === 0 ? "Casual" : "Party & Outerwear",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    images,
    stock: 30 + idx,
    isActive: true,
    isTrending: idx < 4,
    isBestSeller: idx >= 4 && idx < 8,
  };
});

// Working women's clothing / fashion reel MP4 links
const womenClothingReels = [
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-a-floral-dress-in-a-field-42748-large.mp4",
    isActive: true,
    order: 1,
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-walking-in-a-white-dress-42749-large.mp4",
    isActive: true,
    order: 2,
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-a-pink-outfit-39882-large.mp4",
    isActive: true,
    order: 3,
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-stylish-coat-walking-in-the-city-42750-large.mp4",
    isActive: true,
    order: 4,
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-a-summer-dress-turning-around-42747-large.mp4",
    isActive: true,
    order: 5,
  },
];

async function seed() {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGO_URI / MONGODB_URI not found in .env");
    }
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    const insertedProducts = await Product.insertMany([
      ...womenProducts,
      ...kidsProducts,
    ]);
    console.log(`Inserted ${insertedProducts.length} dummy products (15 Women, 15 Kids).`);

    const deletedVideos = await Video.deleteMany({});
    console.log(`Removed ${deletedVideos.deletedCount} existing reels.`);

    const insertedVideos = await Video.insertMany(womenClothingReels);
    console.log(`Inserted ${insertedVideos.length} women clothing reels.`);

    await mongoose.disconnect();
    console.log("Done!");
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
