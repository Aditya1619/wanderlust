const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = initData.data.map((obj) => ({
        ...obj,

        image: {
            url: obj.image,
            filename: "listingimage",
        },

        owner: "6a0ae2ba6cb532fce65e4c33",
    }));

    await Listing.insertMany(updatedData);

    console.log("Data was initialized");
};

main()
    .then(() => {
        initDB();
    })
    .catch((err) => {
        console.log(err);
    });