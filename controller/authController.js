const User = require("../model/userModel");
const jwt = require("jsonwebtoken");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const { promisify } = require("util");

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

const createSendToken = (user, res, statusCode) => {
  const token = signToken(user._id);

  user.password = undefined;

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = catchAsync(async (req, res, next) => {
  const { username, password, email } = req.body;

  const user = await User.create({
    username,
    password,
    email,
  });

  createSendToken(user, res, 201);
});

exports.login = catchAsync(async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password)
    return next(new AppError("Please provide username and password", 404));

  const user = await User.findOne({ username }).select("+password");

  if (!user || !(await user.confirmPassword(user.password, password))) {
    return next(new AppError("username or password do not match", 400));
  }

  createSendToken(user, res, 200);
});

exports.protect = catchAsync(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  )
    token = req.headers.authorization.split(" ")[1];

  if (!token) next(new AppError("No jwt token", 400));

  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  const user = await User.findById(decoded.id);

  if (!user) next(new AppError("No user found", 400));

  req.user = user;

  next();
});

exports.restrictTo = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) next(new AppError("Unauthorized", 403));
    next();
  };
};

exports.logout = catchAsync(async (req, res, next) => {
  jwt.sign({ id }, process.env.JWT_SECRET);
});
