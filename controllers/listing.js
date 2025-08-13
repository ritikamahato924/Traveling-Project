const Listing = require("../models/listing.js");
const axios = require("axios");

module.exports.index = async (req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
};

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({    // nested populate
        path : "reviews", 
        populate : {
            path : "author"
        },
    })
    .populate("owner");
    if(!listing) { // --> flash error
        req.flash("error", "Listing you requested, it doesn't exist..");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", {listing});
};


module.exports.createListing = async (req,res,next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const locationName = req.body.listing.location;

    const response = await axios.get("https://nominatim.openstreetmap.org/search", {
        params : {
            q: locationName,
            format: "json",
            limit: 1
        },
        headers : {
            "User-Agent": "MytravelwanderLustApp/1.0"
        }
    });
    const geoData = response.data[0];
    const coordinates = [parseFloat(geoData.lon), parseFloat(geoData.lat)]; // geoJSON format is [longitude, latitude]
    console.log("Geocoded geometry:", coordinates);
    
    const listingData = req.body.listing;
    const newListing = new Listing(listingData);
    newListing.owner = req.user._id; // show error if we don't wrote this line, passport by default all info give req.user
    newListing.image = {url, filename};

    newListing.geometry = {
        type:"Point",
        coordinates: coordinates
    };

    await newListing.save();
    req.flash("success", "New Listing Created..!");
    res.redirect("/listings");

};

module.exports.renderEditForm = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing) { // --> flash error
        req.flash("error", "Listing you requested, it doesn't exist..");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url; // if you use cloudinary image then use this 2 lines 
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250"); // for quality decrease of image -->width is 250
    res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async(req,res) => {

    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
    }

    req.flash("success", "Listing Updated ...!");
    res.redirect(`/listings/${id}`);

};

module.exports.destroyListing = async(req,res) =>{
    let{id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted..!");
    res.redirect("/listings");
};