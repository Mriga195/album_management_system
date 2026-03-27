const songController = require("../controller/songController");
const authController = require("../controller/authController");
const express = require("express");

const router = express.Router();

router.route("/").get(songController.getAllSongs);

router
  .route("/:song_id")
  .get(
    authController.protect,
    authController.restrictTo("Admin"),
    songController.getSong
  );

router.route("/:song_id/cover").get(songController.getSongCover);
module.exports = router;
