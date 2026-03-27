const albumController = require("../controller/albumController");
const authController = require("../controller/authController");
const express = require("express");

const router = express.Router();

router
  .route("/")
  .get(albumController.getAllAlbums)
  .post(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.formData,
    albumController.createAlbum
  );

router
  .route("/:album_id")
  .delete(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.deleteAlbum
  )
  .get(albumController.getAlbumById)
  .put(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.updateAlbum
  );

router
  .route("/:album_id/songs")
  .post(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.formDataForSongs,
    albumController.addSongsToAlbum
  )
  .get(albumController.getSongsInAlbum);

router
  .route("/:album_id/songs/:song_id")
  .put(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.formDataForSongs,
    albumController.updateSongDetails
  )
  .delete(
    authController.protect,
    authController.restrictTo("Admin"),
    albumController.deleteSongFromAlbum
  );

module.exports = router;
