
require("dotenv").config();

const mongoose = require("mongoose");
const Place = require("./models/Place");

const cities = [
  {
    city: "Lucknow",
    state: "Uttar Pradesh",
    areas: ["Gomti Nagar", "Hazratganj", "Indira Nagar", "Aliganj", "Sushant Golf City"],
  },
  {
    city: "Jaipur",
    state: "Rajasthan",
    areas: ["Vaishali Nagar", "Malviya Nagar", "C-Scheme", "Mansarovar", "Tonk Road"],
  },
  {
    city: "Delhi",
    state: "Delhi",
    areas: ["Saket", "Dwarka", "Vasant Kunj", "Rohini", "Greater Kailash"],
  },
  {
    city: "Mumbai",
    state: "Maharashtra",
    areas: ["Andheri", "Bandra", "Powai", "Juhu", "Thane"],
  },
  {
    city: "Goa",
    state: "Goa",
    areas: ["Candolim", "Calangute", "Anjuna", "Baga", "Colva"],
  },
  {
    city: "Manali",
    state: "Himachal Pradesh",
    areas: ["Old Manali", "Mall Road", "Vashisht", "Naggar", "Prini"],
  },
  {
    city: "Varanasi",
    state: "Uttar Pradesh",
    areas: ["Assi Ghat", "Lanka", "Sigra", "Bhelupur", "Dashashwamedh"],
  },
  {
    city: "Bengaluru",
    state: "Karnataka",
    areas: ["Whitefield", "Indiranagar", "Koramangala", "Electronic City", "Hebbal"],
  },
  {
    city: "Rishikesh",
    state: "Uttarakhand",
    areas: ["Tapovan", "Laxman Jhula", "Swarg Ashram", "Shivpuri", "Bharat Mandir"],
  },
  {
    city: "Udaipur",
    state: "Rajasthan",
    areas: ["Lake Pichola", "Fateh Sagar", "Hiran Magri", "Ambamata", "City Palace Road"],
  },
];

const propertyTypes = [
  {
    name: "Modern Apartment",
    description:
      "Enjoy a comfortable stay in this thoughtfully designed apartment with modern interiors and convenient facilities.",
    price: 2200,
    guests: 4,
    perks: ["WiFi", "Air conditioning", "Kitchen", "Free parking"],
    extraInfo: "A sample accommodation listing for browsing and testing.",
    photos: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    ],
  },
  {
    name: "Luxury Villa",
    description:
      "Relax in a spacious villa with elegant interiors, comfortable bedrooms and a peaceful atmosphere.",
    price: 5500,
    guests: 8,
    perks: ["WiFi", "Swimming pool", "Air conditioning", "Free parking"],
    extraInfo: "A sample accommodation listing for browsing and testing.",
    photos: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    ],
  },
  {
    name: "Boutique Hotel Room",
    description:
      "Experience a relaxing hotel-style stay with comfortable furnishings and convenient access to nearby attractions.",
    price: 3000,
    guests: 2,
    perks: ["WiFi", "Air conditioning", "TV", "Room service"],
    extraInfo: "A sample accommodation listing for browsing and testing.",
    photos: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    ],
  },
  {
    name: "Cozy Homestay",
    description:
      "Feel at home in this welcoming homestay, ideal for families and travellers looking for a peaceful experience.",
    price: 1800,
    guests: 5,
    perks: ["WiFi", "Kitchen", "Free parking", "Garden"],
    extraInfo: "A sample accommodation listing for browsing and testing.",
    photos: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    ],
  },
  {
    name: "Premium Guest House",
    description:
      "A budget-friendly and comfortable guest house with essential amenities for a pleasant stay.",
    price: 1400,
    guests: 3,
    perks: ["WiFi", "Free parking", "TV", "Kitchen"],
    extraInfo: "A sample accommodation listing for browsing and testing.",
    photos: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    ],
  },
];

async function seedPlaces() {
  try {
    if (!process.env.DB_URL) {
      throw new Error("DB_URL is missing from your .env file.");
    }

    await mongoose.connect(process.env.DB_URL);

    console.log("MongoDB connected successfully.");

    // Use the owner of an existing property.
    const existingPlace = await Place.findOne().select("owner");

    if (!existingPlace || !existingPlace.owner) {
      throw new Error(
        "No existing property owner found. Please check your existing listings."
      );
    }

    const ownerId = existingPlace.owner;

    const newPlaces = [];

    cities.forEach((location, cityIndex) => {
      propertyTypes.forEach((type, typeIndex) => {
        const area = location.areas[typeIndex];

        newPlaces.push({
          owner: ownerId,
          title: `${type.name} in ${location.city} - ${area}`,
          address: `${area}, ${location.city}, ${location.state}, India`,
          description: type.description,
          photos: type.photos,
          perks: type.perks,
          extraInfo: type.extraInfo,
          maxGuests: type.guests,
          price: type.price + cityIndex * 150,
        });
      });
    });

    // Check existing titles before inserting.
    const titles = newPlaces.map((place) => place.title);

    const existingTitles = await Place.find({
      title: { $in: titles },
    }).distinct("title");

    const existingTitleSet = new Set(existingTitles);

    const placesToInsert = newPlaces.filter(
      (place) => !existingTitleSet.has(place.title)
    );

    if (placesToInsert.length === 0) {
      console.log("All sample properties already exist. No duplicates added.");
      return;
    }

    await Place.insertMany(placesToInsert);

    console.log(
      `${placesToInsert.length} new sample properties added successfully!`
    );
    console.log(
      `Total properties generated by this seeder: ${newPlaces.length}`
    );
  } catch (error) {
    console.error("Property seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedPlaces();
