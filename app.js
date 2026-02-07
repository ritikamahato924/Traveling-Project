if(process.env.NODE_ENV != "production"){
    require("dotenv").config() // --> THIS IS FOR IMAGE -->UPLOAD FILE FROM 3rd party like cloudinary & dotenv us another 3rd party
}
// console.log(process.env.SECRET) --->// remove this after you've confirmed it is working


const express = require("express");
const app = express();
const port = process.env.PORT || 8080;
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const Listing = require("./models/listing.js");
const { validateListing, isLoggedIn, isOwner}= require("./middleware.js");

const listingRouter = require("./routes/listing.js"); //express router --> listings
const reviewRouter = require("./routes/review.js");  //express router --> reviews
const userRouter = require("./routes/user.js"); //express router --> user


const dbUrl = process.env.ATLASDB_URL;

main().then(() => {
    console.log("connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(dbUrl);
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error in MONGO SESSION STORE(ATLAS)", err);
});

const sessionOptions = {
    store,
    secret : process.env.SECRET,
    resave : false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    },
};



// app.get("/", (req,res) => {
//     res.send("Hi, I am root!!");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy( User.authenticate() ));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    res.locals.country = req.country || "";
    next();
})


app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

//miniPage
app.get("/trending", (req,res) => {
    res.render("miniPage/trending.ejs");
})
app.get("/room", (req,res) => {
    res.render("miniPage/room.ejs");
})
app.get("/city", (req,res) => {
    res.render("miniPage/city.ejs");
})
app.get("/mountain", (req,res) => {
    res.render("miniPage/mountain.ejs");
})
app.get("/beach", (req,res) => {
    res.render("miniPage/beach.ejs");
})
app.get("/arctic", (req,res) => {
    res.render("miniPage/arctic.ejs");
})
app.get("/lake", (req,res) => {
    res.render("miniPage/lake.ejs");
})
app.get("/frame", (req,res) => {
    res.render("miniPage/frame.ejs");
})
app.get("/house", (req,res) => {
    res.render("miniPage/home.ejs");
})
app.get("/flat", (req,res) => {
    req.flash("error", "No flats available right now. Check back soon for updates!");
    res.redirect("/listings");
})
app.get("/capture", (req,res) => {
    res.render("miniPage/capture.ejs");
})

//search country
app.get("/search", async (req,res) => {
    let country = req.query.country;
    
    let allListings;
    if(country) {
        allListings = await Listing.find({country : country});
    } else {
        allListings = await Listing.find({});
    }
    
    res.render("listingPage.ejs", {allListings, country});
})

//error handling middlewares
app.use((err, req, res, next) => {
    let{statusCode=500, message="Something went wrong!"} = err;
    res.status(statusCode).render("error.ejs", {message});;
   
});

app.listen(port, () => {
    console.log(`app is listening on ${port}`)
});