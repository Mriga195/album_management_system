const Album = require("../model/albumModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const Song = require("../model/SongModel");
const multer = require("multer");

const multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/img/song_covers");
  },
  filename: (req, file, cb) => {
    const ext = file.mimetype.split("/")[1];
    cb(null, `${Date.now()}.${ext}`);
  },
});

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) cb(null, true);
  else return cb(new AppError("Please provide an image", 400));
};

const uploadAlbum = multer();
const uploadSongCover = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

exports.formData = uploadAlbum.none();
exports.formDataForSongs = uploadSongCover.single("cover_image");

exports.getAllAlbums = catchAsync(async (req, res, next) => {
  const allAlbums = await Album.find();

  res.status(200).json({
    status: "success",
    data: {
      albums: allAlbums,
    },
  });
});

exports.createAlbum = catchAsync(async (req, res, next) => {
  const album = await Album.create({
    ...req.body,
    release_year: Number(req.body.release_year),
  });

  res.status(201).json({
    success: true,
    data: album,
  });
});

exports.getAlbumById = catchAsync(async (req, res, next) => {
  const album = await Album.findById(req.params.album_id);

  res.status(200).json({
    success: true,
    data: {
      album,
    },
  });
});

exports.getSongsInAlbum = catchAsync(async (req, res, next) => {
  const album = await Album.findById(req.params.album_id).populate("songs");

  const songs = album.songs;

  res.status(200).json({
    success: true,
    data: songs,
  });
});

exports.updateAlbum = catchAsync(async (req, res, next) => {
  const album = await Album.findByIdAndUpdate(req.params.album_id, req.body);

  res.status(200).json({
    success: true,
    data: album,
  });
});

exports.addSongsToAlbum = catchAsync(async (req, res, next) => {
  const song = await Song.create({
    ...req.body,
    album_id: req.params.album_id,
    cover_image: req.file.filename,
  });

  res.status(201).json({
    success: true,
    data: {
      song,
    },
  });
});

exports.updateSongDetails = catchAsync(async (req, res, next) => {
  console.log(req.file);
  const song = await Song.findByIdAndUpdate(req.params.song_id, {
    ...req.body,
    cover_image: req.file.filename,
  });

  if (song.album_id.toString() !== req.params.album_id)
    return next(new AppError("song is not from the album", 400));

  res.status(200).json({
    success: true,
    data: {
      song,
    },
  });
});

exports.deleteAlbum = catchAsync(async (req, res, next) => {
  const album = await Album.findByIdAndUpdate(req.params.album_id, {
    active: false,
  });

  res.status(200).json({
    success: true,
  });
});

exports.deleteSongFromAlbum = catchAsync(async (req, res, next) => {
  const song = await Song.findByIdAndUpdate(req.params.song_id, {
    active: false,
  });

  res.status(200).json({
    success: true,
  });
});
