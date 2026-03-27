const User = require("../model/userModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const allUsers = await User.find();

  res.status(200).json({
    status: "success",
    data: {
      users: allUsers,
    },
  });
});

exports.updateUserRole = catchAsync(async (req, res, next) => {
  if (req.user.id === req.params.id)
    return next(new AppError("cant change ones own role", 400));

  const user = await User.findByIdAndUpdate(req.params.user_id, {
    role: req.body.role,
  });

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

exports.banUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(req.params.user_id, {
    is_banned: true,
  });

  res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
});

exports.unbanUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(req.params.user_id, {
    is_banned: false,
  });

  res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
});
