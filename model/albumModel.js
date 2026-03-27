const mongoose = require("mongoose");

const albumSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    artist: {
      type: String,
      required: [true, "Artist is required"],
    },
    release_year: {
      type: Date,
    },
    genre: {
      type: String,
    },
    description: {
      type: String,
    },
    publisher: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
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

albumSchema.virtual("songs", {
  ref: "Song",
  foreignField: "album_id",
  localField: "_id",
});

albumSchema.pre(/^find/, function (next) {
  this.find({ active: { $ne: false } });

  next;
});

const Album = mongoose.model("Album", albumSchema);

module.exports = Album;
