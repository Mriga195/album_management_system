const Song = require("../model/SongModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");

exports.getAllSongs = catchAsync(async (req, res, next) => {
  const allSongs = await Song.find();

  res.status(200).json({
    success: true,
    data: allSongs,
  });
});

exports.getSong = catchAsync(async (req, res, next) => {
  const song = await Song.findById(req.params.song_id);

  res.status(200).json({
    success: true,
    data: song,
  });
});

exports.getSongCover = catchAsync(async (req, res, next) => {
  const song = await Song.findById(req.params.song_id);

  console.log(song.cover_image);

  const filePath = path.join(
    __dirname,
    "../public/img/song_covers/",
    song.cover_image
  );

  console.log(filePath);

  res.sendFile(filePath);
});
