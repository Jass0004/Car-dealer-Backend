require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Car = require('../models/Car');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create admin
    await Admin.deleteMany({});
    const admin = await Admin.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@gharkicar.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
    });
    console.log(`Admin created: ${admin.email}`);

    // Seed sample cars
    await Car.deleteMany({});

    const sampleCars = [
      {
        title: 'Maruti Suzuki Swift VXI 2022',
        brand: 'Maruti Suzuki',
        model: 'Swift',
        year: 2022,
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 15000,
        color: 'Red',
        price: 650000,
        description: 'Well maintained Maruti Suzuki Swift VXI with single owner. Regular service from authorized showroom. All documents clear. New tyres and battery.',
        images: [
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 1197,
        seatingCapacity: 5,
        bodyType: 'Hatchback',
      },
      {
        title: 'Hyundai Creta SX 2023',
        brand: 'Hyundai',
        model: 'Creta',
        year: 2023,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        mileage: 8000,
        color: 'White',
        price: 1450000,
        description: 'Almost new Hyundai Creta SX with top-end features. Panoramic sunroof, ventilated seats, Bose sound system. Under warranty.',
        images: [
          'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 1493,
        seatingCapacity: 5,
        bodyType: 'SUV',
      },
      {
        title: 'Honda City V CVT 2021',
        brand: 'Honda',
        model: 'City',
        year: 2021,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 25000,
        color: 'Silver',
        price: 980000,
        description: 'Honda City V CVT in excellent condition. Automatic transmission, premium interiors, Honda Connect features. Service history available.',
        images: [
          'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 1498,
        seatingCapacity: 5,
        bodyType: 'Sedan',
      },
      {
        title: 'Tata Nexon EV Max LR 2023',
        brand: 'Tata',
        model: 'Nexon EV',
        year: 2023,
        fuelType: 'Electric',
        transmission: 'Automatic',
        mileage: 5000,
        color: 'Blue',
        price: 1750000,
        description: 'Tata Nexon EV Max Long Range. 437km range, fast charging support, connected car tech. Perfect for eco-conscious buyers.',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 0,
        seatingCapacity: 5,
        bodyType: 'SUV',
      },
      {
        title: 'Mahindra XUV700 AX7 2022',
        brand: 'Mahindra',
        model: 'XUV700',
        year: 2022,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        mileage: 18000,
        color: 'Black',
        price: 2100000,
        description: 'Mahindra XUV700 AX7 with ADAS features, dual screen setup, panoramic sunroof, and 7 seats. Well maintained with full service history.',
        images: [
          'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 2184,
        seatingCapacity: 7,
        bodyType: 'SUV',
      },
      {
        title: 'Toyota Fortuner 4x4 AT 2021',
        brand: 'Toyota',
        model: 'Fortuner',
        year: 2021,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        mileage: 30000,
        color: 'White Pearl',
        price: 3500000,
        description: 'Toyota Fortuner 4x4 Automatic. Legendary reliability, powerful diesel engine, 4WD capability. Perfect for highways and off-road.',
        images: [
          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800',
        ],
        availability: true,
        featured: false,
        owners: 1,
        engineCC: 2755,
        seatingCapacity: 7,
        bodyType: 'SUV',
      },
      {
        title: 'Kia Seltos HTX 2022',
        brand: 'Kia',
        model: 'Seltos',
        year: 2022,
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 20000,
        color: 'Grey',
        price: 1100000,
        description: 'Kia Seltos HTX with 10.25 inch touchscreen, connected car features, and sporty design. Single owner with clean service record.',
        images: [
          'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800',
        ],
        availability: true,
        featured: false,
        owners: 1,
        engineCC: 1497,
        seatingCapacity: 5,
        bodyType: 'SUV',
      },
      {
        title: 'Maruti Suzuki Baleno Alpha 2023',
        brand: 'Maruti Suzuki',
        model: 'Baleno',
        year: 2023,
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 6000,
        color: 'Nexa Blue',
        price: 850000,
        description: 'Brand new Maruti Suzuki Baleno Alpha. Head-up display, 360 degree camera, cruise control. Premium hatchback experience.',
        images: [
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
        ],
        availability: true,
        featured: true,
        owners: 1,
        engineCC: 1197,
        seatingCapacity: 5,
        bodyType: 'Hatchback',
      },
      {
        title: 'Volkswagen Virtus GT Plus 2023',
        brand: 'Volkswagen',
        model: 'Virtus',
        year: 2023,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 10000,
        color: 'Carbon Steel',
        price: 1600000,
        description: 'Volkswagen Virtus GT Plus with 1.5L TSI engine, DSG automatic, ventilated seats, and premium sound. German engineering at its best.',
        images: [
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
        ],
        availability: true,
        featured: false,
        owners: 1,
        engineCC: 1498,
        seatingCapacity: 5,
        bodyType: 'Sedan',
      },
      {
        title: 'MG Hector Sharp 2021',
        brand: 'MG',
        model: 'Hector',
        year: 2021,
        fuelType: 'Hybrid',
        transmission: 'Manual',
        mileage: 28000,
        color: 'Starry Black',
        price: 1200000,
        description: 'MG Hector Sharp Hybrid with 14 inch touchscreen, iSmart connected tech, panoramic sunroof. Best-in-class features at great value.',
        images: [
          'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800',
        ],
        availability: true,
        featured: false,
        owners: 2,
        engineCC: 1451,
        seatingCapacity: 5,
        bodyType: 'SUV',
      },
      {
        title: 'Tata Altroz XZ Plus 2022',
        brand: 'Tata',
        model: 'Altroz',
        year: 2022,
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 12000,
        color: 'Opera Blue',
        price: 750000,
        description: 'Tata Altroz XZ Plus - 5 star GNCAP safety rated. Premium interiors, connected car features. Perfect city car with premium feel.',
        images: [
          'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
        ],
        availability: true,
        featured: false,
        owners: 1,
        engineCC: 1199,
        seatingCapacity: 5,
        bodyType: 'Hatchback',
      },
      {
        title: 'Skoda Kushaq Style AT 2023',
        brand: 'Skoda',
        model: 'Kushaq',
        year: 2023,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 7500,
        color: 'Tornado Red',
        price: 1350000,
        description: 'Skoda Kushaq Style 1.5 TSI with DSG automatic. Active cylinder technology, wireless charging, sunroof. Excellent driving dynamics.',
        images: [
          'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800',
        ],
        availability: false,
        featured: false,
        owners: 1,
        engineCC: 1498,
        seatingCapacity: 5,
        bodyType: 'SUV',
      },
    ];

    const cars = await Car.insertMany(sampleCars);
    console.log(`${cars.length} sample cars created`);

    console.log('\n--- Seed Complete ---');
    console.log(`Admin Email: ${process.env.ADMIN_EMAIL || 'admin@gharkicar.com'}`);
    console.log(`Admin Password: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);

    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error.message);
    process.exit(1);
  }
};

seedData();
