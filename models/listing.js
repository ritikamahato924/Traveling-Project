const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const default_img = "https://plus.unsplash.com/premium_photo-1684508638760-72ad80c0055f?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description:String,
    image: {
        url:String,
        filename:String,
    },
    price: Number,
    location: String,
    country: String,
    reviews: [   //new reviews array
        {
          type: Schema.Types.ObjectId,
          ref: "Review",
        },
    ],
    owner: {
        type : Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
    type: {
        type: String, // Don't do `{ geometry: { type: String } }`
        enum: ['Point'], // 'geometry.type' must be 'Point'
        required: true
    },
    coordinates: {
      type: [Number],
      required: true,
    }
  }
});

//moongoose middleware
listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
});


const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;