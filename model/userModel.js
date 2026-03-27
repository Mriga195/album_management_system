const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");

const userSchema = mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Provide a name"],
      unique: [true, "username already taken"],
    },
    email: {
      type: String,
      required: [true, "Provide an email"],
      unique: [true, "Email already taken"],
      validate: [validator.isEmail, "Provide a proper email"],
    },
    role: {
      type: String,
      default: "User",
      enum: {
        values: ["User", "Admin"],
        message: "role do not match",
      },
    },
    is_banned: {
      type: Boolean,
      default: true,
    },
    password: {
      type: String,
      select: false,
    },
    deny_tokens: [
      {
        type: String,
        select: false,
      },
    ],
  },
  {
    toObject: true,
    toJSON: true,
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) next;

  this.password = await bcrypt.hash(this.password, 12);

  next;
});

userSchema.methods.confirmPassword = async (
  userPassword,
  candidatePassword
) => {
  return await bcrypt.compare(candidatePassword, userPassword);
};

const User = mongoose.model("User", userSchema);

module.exports = User;
