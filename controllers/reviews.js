const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);

    const newReview = new Review(req.body.review);

    newReview.author = req.user._id;

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "Review Added!");

    res.redirect("/listings/" + listing._id);
};

module.exports.deleteReview = async (req, res) => {
    const id = req.params.id;
    const reviewId = req.params.reviewId;

    const review = await Review.findById(reviewId);

    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You don't have permission");
        return res.redirect("/listings/" + id);
    }

    await Listing.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });

    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted!");

    res.redirect("/listings/" + id);
};

module.exports.updateReview = async (req, res) => {
    const id = req.params.id;
    const reviewId = req.params.reviewId;

    const review = await Review.findById(reviewId);

    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You don't have permission");
        return res.redirect("/listings/" + id);
    }

    await Review.findByIdAndUpdate(reviewId, req.body.review);

    req.flash("success", "Review Updated!");

    res.redirect("/listings/" + id);
};