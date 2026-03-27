const mongoose = require("mongoose");

const songSchema = mongoose.Schema(
  {
    album_id: {
      type: mongoose.Schema.ObjectId,
      ref: "Album",
      required: [true, "An album ID is required"],
    },
    title: {
      type: String,
      required: [true, "A title is required"],
    },
    duration_seconds: {
      type: Number,
    },
    order: {
      type: Number,
    },
    is_cover: {
      type: Boolean,
      default: false,
    },
    cover_image: {
      type: String,
    },
    label: [
      {
        type: String,
        enum: {
          values: [
            "Pop",
            "Rock",
            "Hip-Hop",
            "Electronic",
            "Jazz",
            "Classical",
            "Chill",
            "Country",
          ],
          message: "Label does not match default labels",
        },
      },
    ],
    lyrics: {
      type: String,
    },
    view_count: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

songSchema.pre(/^find/, function (next) {
  this.find({ active: { $ne: false } });

  next;
});

const Song = mongoose.model("Song", songSchema);

module.exports = Song;
