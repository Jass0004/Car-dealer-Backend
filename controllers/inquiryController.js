const Inquiry = require('../models/Inquiry');

// @desc    Create an inquiry
// @route   POST /api/inquiries
// @access  Public
exports.createInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully! We will get back to you soon.',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all inquiries
// @route   GET /api/inquiries
// @access  Private (Admin)
exports.getInquiries = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;

    const filter = {};
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const [inquiries, total] = await Promise.all([
      Inquiry.find(filter)
        .populate('carId', 'title brand model price images')
        .sort('-createdAt')
        .skip(skip)
        .limit(Number(limit)),
      Inquiry.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        inquiries,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update inquiry status
// @route   PUT /api/inquiries/:id
// @access  Private (Admin)
exports.updateInquiry = async (req, res, next) => {
  try {
    const updateData = {};
    if (req.body.status) updateData.status = req.body.status;
    if (req.body.adminNotes !== undefined) updateData.adminNotes = req.body.adminNotes;
    if (req.body.carId) updateData.carId = req.body.carId;

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Inquiry updated successfully',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an inquiry
// @route   DELETE /api/inquiries/:id
// @access  Private (Admin)
exports.deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Inquiry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get inquiry stats
// @route   GET /api/inquiries/stats
// @access  Private (Admin)
exports.getInquiryStats = async (req, res, next) => {
  try {
    const [total, pending, reviewed, resolved] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'pending' }),
      Inquiry.countDocuments({ status: 'reviewed' }),
      Inquiry.countDocuments({ status: 'resolved' }),
    ]);

    res.status(200).json({
      success: true,
      data: { total, pending, reviewed, resolved },
    });
  } catch (error) {
    next(error);
  }
};
