const Car = require('../models/Car');
const cloudinary = require('../config/cloudinary');

// @desc    Get all cars (public, with filters & pagination)
// @route   GET /api/cars
// @access  Public
exports.getCars = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      brand,
      fuelType,
      transmission,
      minPrice,
      maxPrice,
      minYear,
      maxYear,
      bodyType,
      sort = '-createdAt',
      availability,
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
      ];
    }

    if (brand) filter.brand = { $regex: brand, $options: 'i' };
    if (fuelType) filter.fuelType = fuelType;
    if (transmission) filter.transmission = transmission;
    if (bodyType) filter.bodyType = bodyType;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (minYear || maxYear) {
      filter.year = {};
      if (minYear) filter.year.$gte = Number(minYear);
      if (maxYear) filter.year.$lte = Number(maxYear);
    }

    if (availability !== undefined) {
      filter.availability = availability === 'true';
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [cars, total] = await Promise.all([
      Car.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Car.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        cars,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(total / Number(limit)),
          limit: Number(limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured cars
// @route   GET /api/cars/featured
// @access  Public
exports.getFeaturedCars = async (req, res, next) => {
  try {
    const cars = await Car.find({ featured: true, availability: true })
      .sort('-createdAt')
      .limit(8);

    res.status(200).json({
      success: true,
      data: cars,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest cars
// @route   GET /api/cars/latest
// @access  Public
exports.getLatestCars = async (req, res, next) => {
  try {
    const cars = await Car.find({ availability: true })
      .sort('-createdAt')
      .limit(8);

    res.status(200).json({
      success: true,
      data: cars,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single car by ID
// @route   GET /api/cars/:id
// @access  Public
exports.getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    res.status(200).json({
      success: true,
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get related cars
// @route   GET /api/cars/:id/related
// @access  Public
exports.getRelatedCars = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    const relatedCars = await Car.find({
      _id: { $ne: car._id },
      availability: true,
      $or: [
        { brand: car.brand },
        { bodyType: car.bodyType },
        { price: { $gte: car.price * 0.8, $lte: car.price * 1.2 } },
      ],
    })
      .limit(4)
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      data: relatedCars,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all brands
// @route   GET /api/cars/brands
// @access  Public
exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Car.distinct('brand');

    res.status(200).json({
      success: true,
      data: brands.sort(),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private (Admin)
exports.createCar = async (req, res, next) => {
  try {
    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      req.body.images = req.files.map((file) => file.path || file.location || `/uploads/${file.filename}`);
    }

    const car = await Car.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Car created successfully',
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private (Admin)
exports.updateCar = async (req, res, next) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    // Handle new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => file.path || file.location || `/uploads/${file.filename}`);
      // Append new images to existing or replace
      if (req.body.replaceImages === 'true') {
        req.body.images = newImages;
      } else {
        req.body.images = [...(car.images || []), ...newImages];
      }
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Car updated successfully',
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private (Admin)
exports.deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    // Delete images from Cloudinary
    if (car.images && car.images.length > 0) {
      for (const imageUrl of car.images) {
        try {
          // Extract public_id from Cloudinary URL
          const parts = imageUrl.split('/');
          const filename = parts[parts.length - 1];
          const publicId = `ghar-ki-car/${filename.split('.')[0]}`;
          await cloudinary.uploader.destroy(publicId);
        } catch (err) {
          console.error('Error deleting image from Cloudinary:', err.message);
        }
      }
    }

    await Car.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Car deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get car stats for dashboard
// @route   GET /api/cars/stats
// @access  Private (Admin)
exports.getCarStats = async (req, res, next) => {
  try {
    const [
      totalCars,
      availableCars,
      featuredCars,
      brandStats,
      fuelStats,
      priceStats,
    ] = await Promise.all([
      Car.countDocuments(),
      Car.countDocuments({ availability: true }),
      Car.countDocuments({ featured: true }),
      Car.aggregate([
        { $group: { _id: '$brand', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      Car.aggregate([
        { $group: { _id: '$fuelType', count: { $sum: 1 } } },
      ]),
      Car.aggregate([
        {
          $group: {
            _id: null,
            avgPrice: { $avg: '$price' },
            minPrice: { $min: '$price' },
            maxPrice: { $max: '$price' },
          },
        },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalCars,
        availableCars,
        soldCars: totalCars - availableCars,
        featuredCars,
        brandStats,
        fuelStats,
        priceStats: priceStats[0] || { avgPrice: 0, minPrice: 0, maxPrice: 0 },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Compare cars
// @route   POST /api/cars/compare
// @access  Public
exports.compareCars = async (req, res, next) => {
  try {
    const { carIds } = req.body;

    if (!carIds || !Array.isArray(carIds) || carIds.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least 2 car IDs to compare',
      });
    }

    if (carIds.length > 4) {
      return res.status(400).json({
        success: false,
        message: 'Cannot compare more than 4 cars at a time',
      });
    }

    const cars = await Car.find({ _id: { $in: carIds } });

    res.status(200).json({
      success: true,
      data: cars,
    });
  } catch (error) {
    next(error);
  }
};
