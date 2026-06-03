const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

router.route("/")
    .post(
        isLoggedIn,
        wrapAsync(reviewController.createReview)
    );

router.route("/:reviewId")
    .put(
        isLoggedIn,
        wrapAsync(reviewController.updateReview)
    )
    .delete(
        isLoggedIn,
        wrapAsync(reviewController.deleteReview)
    );

module.exports = router;