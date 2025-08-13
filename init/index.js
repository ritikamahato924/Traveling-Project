const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/traveling";

main().then(() => {
    console.log("connected to DB");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
};

const initDB = async () => {  //fnx
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "689bf0865ea1a1f99ac822c9"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();
