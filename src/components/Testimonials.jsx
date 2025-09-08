import React, { useEffect, useState } from 'react';
import TestimonialCard from './TestimonialCard';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5500/api/testimonials')
      .then(res => res.json())
      .then(data => setTestimonials(data));
  }, []);

  const sectionStyle = {
    padding: '40px',
    backgroundColor: '#f7f7f7',
  };

  const headerStyle = {
    fontSize: '2em',
    marginBottom: '10px',
  };

  const starsStyle = {
    color: 'green',
    marginBottom: '10px',
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '20px',
  };

  return (
    <section style={sectionStyle}>
      <h2 style={headerStyle}>Customer feedback and experiences</h2>
      <div style={starsStyle}>{'★ ★ ★ ★ ★'}</div>
      <p>Showing 1-{testimonials.length} out of <strong>2k reviews</strong></p>
      <div style={containerStyle}>
        {testimonials.map(testimonial => (
          <TestimonialCard key={testimonial._id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;



// const express = require("express");
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");
// const multer = require("multer");
// const fs = require('fs');
// const Razorpay = require("razorpay");
// const crypto = require("crypto");


// const validator = require('validator'); // Make sure to install this via npm

// const passport = require('passport'); // ✅ Add this
// const GoogleStrategy = require('passport-google-oauth20').Strategy;
// const path = require("path");
// const LocalStrategy = require('passport-local').Strategy;

// const cors = require("cors");
// const session = require("express-session");





// const app = express();
// app.use(cors({
//   origin: 'http://localhost:3000',
//   credentials: true,
// }));


// app.use(express.json());


// app.use(express.json()); // ✅ Enable JSON parsing
// app.use(express.urlencoded({ extended: true })); // ✅ Parse URL-encoded data


// // Ensure the 'uploads' directory exists
// const uploadsDir = path.join(__dirname, 'uploads');
// if (!fs.existsSync(uploadsDir)) {
//   fs.mkdirSync(uploadsDir);
// }


// // Multer setup for handling image upload
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadsDir);  // Store in the 'uploads' folder
//   },
//   filename: (req, file, cb) => {
//     // Use a timestamp to ensure unique filenames
//     cb(null, Date.now() + path.extname(file.originalname));
//   }
// });

// const upload = multer({ storage: storage });

// // Serve static files from the 'uploads' folder (for accessing uploaded images)
// app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Serve images




// // ✅ Session Middleware

// app.use(
//   session({
//     secret: "your_secret_key",  // 🛠 Change this to a secure key
//     resave: false,
//     saveUninitialized: false,
//     cookie: { secure: false },  // ❌ Use `true` if HTTPS
//   })
// );

// // middleware/auth.js
// const isAuthenticated = (req, res, next) => {
//   if (req.session && req.session.user) {
//     return next();
//   } else {
//     return res.status(401).json({ message: 'Unauthorized: Please login first.' });
//   }
// };



// // ✅ Check if session is working
// // app.get("/session-check", (req, res) => {
// //   console.log("🔍 Active Session:", req.session);
// //   res.json(req.session.user ? { user: req.session.user } : { message: "No active session" });
// // });


// // Debugging Session

// app.get("/check-session", (req, res) => {
//   console.log("Session Data:", req.session);
//   if (req.session.user) {
//     res.json({ message: "User logged in", user: req.session.user });
//   } else {
//     res.status(401).json({ message: "Unauthorized: No active session" });
//   }
// });





// // ✅ MongoDB Connection (Ensure MongoDB is running)
// mongoose
//   .connect("mongodb://127.0.0.1:27017/Home")
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));


// // ✅ Middleware to Check Session
// app.get("/api/auth/session", (req, res) => {
//   if (req.session.user) {
//     res.json({ user: req.session.user });
//   } else {
//     res.status(401).json({ error: "Not logged in" });
//   }
// });


// // ✅ User Schema & Model

// // User Schema definition (if it's not in a separate file already)

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   contact: { type: String },
//   city: { type: String },
//   country: { type: String },
//   password: { type: String, required: true },
//   role: { type: String, enum: ['user', 'broker'], default: 'user' },
//   agency: { type: String },
//   experience: { type: String },
//   address: { type: String },
//   registerDate: { type: Date, default: Date.now }
// }, { timestamps: true });



// const User = mongoose.model('User', userSchema);

// // Signup Route


// app.post('/signup', async (req, res) => {
//   const { name, email, contact, city, country, password } = req.body;

//   try {
//     const existing = await User.findOne({ email });
//     if (existing) return res.status(400).json({ error: 'Email already exists' });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = new User({
//       name, email, contact, city, country, password: hashedPassword, role: 'user'
//     });

//     await user.save();
//     req.session.user = user;
//     res.status(201).json({ message: 'User registered', user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error during signup' });
//   }
// });

// // Broker Signup
// app.post('/broker/signup', async (req, res) => {
//   const { name, email, contact, city, country, password, agency, experience, address } = req.body;

//   try {
//     const existing = await User.findOne({ email });
//     if (existing) return res.status(400).json({ error: 'Email already exists' });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const broker = new User({
//       name, email, contact, city, country, password: hashedPassword,
//       role: 'broker', agency, experience, address
//     });

//     await broker.save();
//     req.session.user = broker;
//     res.status(201).json({ message: 'Broker registered', user: broker });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error during broker signup' });
//   }
// });


// function requireLogin(req, res, next) {
//   if (req.session && req.session.userId) {
//     next(); // User is logged in, proceed to next handler
//   } else {
//     res.status(401).json({ message: 'Unauthorized: Please log in' });
//   }
// }


// // ✅ LOGIN
// // ✅ Login Route
// app.post('/api/login', async (req, res) => {
//   const { email, password, roleType } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

//     // Save session
//     req.session.userId = user._id.toString();
//     req.session.user = {
//       id: user._id.toString(),
//       name: user.name,
//       email: user.email,
//       role: user.role
//     };

//     req.session.save(err => {
//       if (err) {
//         console.error('Session save error:', err);
//         return res.status(500).json({ message: 'Session save failed' });
//       }

//       res.json({
//         success: true,
//         message: 'Logged in successfully',
//         user: req.session.user
//       });
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });


// // //Google OAuth
// // app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// // app.get('/auth/google/callback',
// //   passport.authenticate('google', { failureRedirect: 'http://localhost:5500/login' }),
// //   (req, res) => {
// //     res.redirect('http://localhost:5500');
// //   });

// //   //Local Strategy
// //   passport.use(new LocalStrategy({ usernameField: 'email' },
// //     async (email, password, done) => {
// //       const user = await User.findOne({ email });
// //       if (!user) return done(null, false);
// //       const isMatch = await bcrypt.compare(password, user.password);
// //       if (!isMatch) return done(null, false);
// //       return done(null, user);
// //     }
// //   ));
  
// //   // Google Strategy
// //   passport.use(new GoogleStrategy({
// //     clientID: 'YOUR_GOOGLE_CLIENT_ID',
// //     clientSecret: 'YOUR_GOOGLE_CLIENT_SECRET',
// //     callbackURL: 'http://localhost:5500/api/auth/google/callback',
// //   }, async (accessToken, refreshToken, profile, done) => {
// //     let user = await User.findOne({ googleId: profile.id });
// //     if (!user) {
// //       user = await User.create({
// //         name: profile.displayName,
// //         email: profile.emails[0].value,
// //         googleId: profile.id
// //       });
// //     }
// //     done(null, user);
// //   }));
  
// //   // Serialize/Deserialize
// //   passport.serializeUser((user, done) => done(null, user.id));
// //   passport.deserializeUser((id, done) => User.findById(id).then(user => done(null, user)));
  

// // ******************************************************Admin******************************************************

// //✅ Admin Login Route
// app.post("/admin", async (req, res) => {
//   const { email, password } = req.body;

//   const adminEmail = "admin@gmail.com";
//   const adminPassword = "admin";

//   try {
//     if (email !== adminEmail || password !== adminPassword) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     req.session.admin = { email: adminEmail };
//     req.session.save((err) => {
//       if (err) {
//         console.error("Session Save Error:", err);
//         return res.status(500).json({ message: "Session error" });
//       }

//       console.log("Admin session stored:", req.session.admin);
//       res.json({ message: "Admin login successful", admin: req.session.admin });
//     });
//   } catch (error) {
//     console.error("Admin Login Error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// app.get('/api/dashboard', (req, res) => {
//   res.json(dashboardData);
// });

// const listingSchema = new mongoose.Schema({
//   location: { type: String, required: true },
//   name: { type: String, required: true },
//   price: { type: Number, required: true },
//   state: String,
//   rating: Number,
//   parking: Number,
//   rooms: Number,
//   size: Number,
//   beds: Number,
//   baths: Number,
//   details: String,
//   image: String,
//   agentId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'broker', // Adjust if your user model name is different
//     required: true,
//   },
// });

// const Listing = mongoose.model('Listing', listingSchema);

// // Route to handle form submission and image upload
// app.post('/api/listing', requireLogin, upload.single('image'), async (req, res) => {
//   try {
//     const agentId = req.session.user._id;
//     const {
//       location, name, price, state,
//       rating, parking, rooms, size,
//       beds, baths, details
//     } = req.body;

//     if (!location || !name || !price) {
//       return res.status(400).json({ message: 'Location, name and price are required' });
//     }

//     const image = req.file ? `/uploads/${req.file.filename}` : '';

//     const newListing = new Listing({
//       location,
//       name,
//       price,
//       state,
//       rating,
//       parking,
//       rooms,
//       size,
//       beds,
//       baths,
//       details,
//       image,
//       agentId,
//     });

//     await newListing.save();
//     res.status(201).json({ message: 'Listing added successfully!', listing: newListing });
//   } catch (error) {
//     console.error('Error adding listing:', error);
//     res.status(500).json({ message: 'Failed to add listing' });
//   }
// });

// // GET Listings for logged-in agent
// app.get('/api/listings', requireLogin, async (req, res) => {
//   try {
//     const agentId = req.session.user._id;
//     const listings = await Listing.find({ agentId });
//     res.json(listings);
//   } catch (error) {
//     console.error('Error fetching listings:', error);
//     res.status(500).json({ message: 'Failed to fetch listings' });
//   }
// });

// // DELETE Listing
// app.delete('/api/listings/:id', requireLogin, async (req, res) => {
//   try {
//     const agentId = req.session.user._id;
//     const listing = await Listing.findById(req.params.id);

//     if (!listing) {
//       return res.status(404).json({ message: 'Listing not found' });
//     }

//     if (listing.agentId.toString() !== agentId) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }

//     await Listing.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Listing deleted' });
//   } catch (error) {
//     console.error('Error deleting listing:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // UPDATE Listing
// app.put('/api/listings/:id', requireLogin, upload.single('image'), async (req, res) => {
//   try {
//     const agentId = req.session.user._id;
//     const listing = await Listing.findById(req.params.id);

//     if (!listing) {
//       return res.status(404).json({ message: 'Listing not found' });
//     }
//     if (listing.agentId.toString() !== agentId) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }

//     // Fields allowed to update
//     const {
//       location,
//       name,
//       price,
//       state,
//       rating,
//       parking,
//       rooms,
//       size,
//       beds,
//       baths,
//       details,
//     } = req.body;

//     const image = req.file ? `/uploads/${req.file.filename}` : undefined;

//     const updateData = {
//       location,
//       name,
//       price,
//       state,
//       rating,
//       parking,
//       rooms,
//       size,
//       beds,
//       baths,
//       details,
//     };

//     // Remove undefined keys (fields not sent in req.body)
//     Object.keys(updateData).forEach(
//       (key) => updateData[key] === undefined && delete updateData[key]
//     );

//     if (image) {
//       updateData.image = image;
//     }

//     const updatedListing = await Listing.findByIdAndUpdate(req.params.id, updateData, {
//       new: true,
//     });

//     res.json({ success: true, listing: updatedListing });
//   } catch (error) {
//     console.error('Error updating listing:', error);
//     res.status(500).json({ message: 'Failed to update listing' });
//   }
// });
// // GET: Fetch all listings
// app.get('/api/properties', async (req, res) => {
//   try {
//     const listings = await Listing.find({});
//     res.json(listings);
//   } catch (error) {
//     console.error('Error fetching listings:', error);
//     res.status(500).json({ message: 'Failed to fetch listings' });
//   }
// });


// // Get listings by agent
// app.get('/api/listings', async (req, res) => {
//   try {
//     console.log("Session User:", req.session.user);
//     const agentId = req.session.user?.id;
//     if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//     const listings = await Listing.find({ agentId });
//     res.json(listings);
//   } catch (error) {
//     console.error('Error fetching listings:', error);
//     res.status(500).json({ message: 'Failed to fetch listings' });
//   }
// });

// // Delete Listing
// app.delete('/api/listings/:id', async (req, res) => {
//   try {
//     const agentId = req.session.user?.id;
//     if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//     const listing = await Listing.findById(req.params.id);
//     if (!listing || listing.agentId.toString() !== agentId) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }

//     await Listing.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Listing deleted' });
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // Update Listing
// app.put("/api/listings/:id", upload.single("image"), async (req, res) => {
//   const agentId = req.session.user?.id;
//   if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//   const { name, price, rooms, parking, beds, baths, details } = req.body;
//   const image = req.file ? "/uploads/" + req.file.filename : undefined;

//   const updateData = { name, price, rooms, parking, beds, baths, details };
//   if (image) updateData.image = image;

//   try {
//     const listing = await Listing.findById(req.params.id);
//     if (!listing || listing.agentId.toString() !== agentId) {
//       return res.status(403).json({ message: "Forbidden" });
//     }

//     const updatedListing = await Listing.findByIdAndUpdate(req.params.id, updateData, { new: true });
//     res.json({ success: true, listing: updatedListing });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to update listing" });
//   }
// });











// // Property route to fetch property details by ID
// app.get('/api/properties/:id', async (req, res) => {
//   try {
//     const property = await Listing.findById(req.params.id); // Fetch the property by ID
//     if (!property) {
//       return res.status(404).json({ message: 'Property not found' });
//     }
//     res.json(property);
//   } catch (err) {
//     console.error('Error fetching property:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });





// // GET: Paginated + Search users
// app.get("/admin-manageprofile", async (req, res) => {
//   const { page = 1, limit = 10, search = "" } = req.query;

//   const query = {
//     $or: [
//       { name: { $regex: search, $options: "i" } },
//       { email: { $regex: search, $options: "i" } },
//       { phone: { $regex: search, $options: "i" } },
//     ],
//   };

//   try {
//     const users = await User.find(query)
//       .skip((page - 1) * limit)
//       .limit(Number(limit))
//       .sort({ registrationDate: -1 }); // or use createdAt

//     const totalUsers = await User.countDocuments(query);
//     const totalPages = Math.ceil(totalUsers / limit);

//     res.json({ users, totalPages });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch users." });
//   }
// });

// // DELETE: Remove user
// app.delete("/delete/:id", async (req, res) => {
//   try {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "User deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to delete user." });
//   }
// });

// // Schema and Model
// const pageSchema = new mongoose.Schema({
//   title: { type: String, required: true, unique: true },
//   content: { type: String, required: true },
// }, { timestamps: true });

// const Page = mongoose.model('Page', pageSchema);

// // Routes

// // GET /api/pages/title/:title => get page content by title
// app.get('/api/pages/title/:title', async (req, res) => {
//   try {
//     const page = await Page.findOne({ title: req.params.title });
//     if (!page) return res.status(404).json({ message: 'Page not found' });
//     res.json({ content: page.content });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // GET /api/pages => get all pages
// app.get('/api/pages', async (req, res) => {
//   try {
//     const pages = await Page.find().sort({ createdAt: -1 });
//     res.json(pages);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // PUT /api/pages/:id => update page content
// app.put('/api/pages/:id', async (req, res) => {
//   try {
//     const { content } = req.body;
//     if (!content || content.trim() === '') {
//       return res.status(400).json({ message: 'Content is required' });
//     }

//     const page = await Page.findById(req.params.id);
//     if (!page) return res.status(404).json({ message: 'Page not found' });

//     page.content = content;
//     await page.save();

//     res.json({ message: 'Page updated successfully' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // DELETE /api/pages/:id => delete page
// app.delete('/api/pages/:id', async (req, res) => {
//   try {
//     const page = await Page.findById(req.params.id);
//     if (!page) return res.status(404).json({ message: 'Page not found' });

//     await page.remove();
//     res.json({ message: 'Page deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// app.put('/api/pages/update/about', async (req, res) => {
//   const { content } = req.body;
//   try {
//     const updated = await Page.findOneAndUpdate(
//       { title: 'About' },
//       { content },
//       { new: true }
//     );
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: 'Update failed' });
//   }
// });


// // ******************************************************Contact******************************************************

// const contactSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   phone: String,
//   message: String,
//   createdAt: { type: Date, default: Date.now }
// });
// const Contact = mongoose.model('Contact', contactSchema);


// app.post('/api/contact', async (req, res) => {
//   try {
//     const newContact = new Contact(req.body);
//     await newContact.save();
//     res.json({ message: 'Message sent successfully!' });
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to send message.' });
//   }
// });

// app.get('/api/contact-queries', async (req, res) => {
//   try {
//     const queries = await Contact.find().sort({ createdAt: -1 });
//     res.json(queries);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch queries' });
//   }
// });

// // Get all contacts
// app.get('/api/contact', async (req, res) => {
//   const contacts = await Contact.find().sort({ createdAt: -1 });
//   res.json(contacts);
// });

// // Toggle status
// app.put('/api/contact/toggle/:id', async (req, res) => {
//   try {
//     const contact = await Contact.findById(req.params.id);
//     if (!contact) return res.status(404).json({ message: 'Contact not found' });

//     contact.status = contact.status === 'Resolved' ? 'Unresolved' : 'Resolved';
//     await contact.save();

//     res.json({ message: 'Status updated successfully', contact });
//   } catch (err) {
//     console.error('Error updating status:', err);
//     res.status(500).json({ message: 'Error updating status' });
//   }
// });


// // ******************************************************Testimonials******************************************************


// //post testimonials
// const testimonialSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
//   testimonial: {
//     type: String,
//     required: true,
//   },
//   status: {
//     type: String,
//     enum: ['Active', 'Inactive'],
//     default: 'Active'
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });


// const Testimonial = mongoose.model("Testimonial", testimonialSchema);


// // Post a testimonial (with Passport.js)
// app.post("/api/testimonials", async (req, res) => {
//   try {
//     if (!req.session.user || !req.session.user.id) {
//       return res.status(401).json({ success: false, message: "Unauthorized" });
//     }

//     const { testimonial } = req.body;

//     if (!testimonial || testimonial.trim().length < 10) {
//       return res.status(400).json({ success: false, message: "Testimonial must be at least 10 characters." });
//     }

//     const newTestimonial = new Testimonial({
//       user: req.session.user.id,
//       testimonial,
//     });

//     await newTestimonial.save();
//     res.json({ success: true, message: "Testimonial posted successfully" });

//   } catch (err) {
//     console.error("Error posting testimonial:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// // Get all testimonials
// app.get('/api/testimonials', async (req, res) => {
//   try {
//     // Populate the 'user' field to get the user's name
//     const testimonials = await Testimonial.find().populate('user', 'name'); 
//     // This populates only the 'name' field from the user document
    
//     res.json({ success: true, testimonials });
//   } catch (err) {
//     console.error('Get Testimonials Error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });


// // Update testimonial status (toggle)
// app.put('/api/testimonials/:id', async (req, res) => {
//   try {
//     const { status } = req.body;
//     if (!status) {
//       return res.status(400).json({ success: false, message: 'Status required' });
//     }
//     await Testimonial.findByIdAndUpdate(req.params.id, { status });
//     res.json({ success: true, message: 'Status updated' });
//   } catch (err) {
//     console.error('Toggle Status Error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });

// // Delete testimonial
// app.delete('/api/testimonials/:id', async (req, res) => {
//   try {
//     await Testimonial.findByIdAndDelete(req.params.id);
//     res.json({ success: true, message: 'Testimonial deleted' });
//   } catch (err) {
//     console.error('Delete Testimonial Error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });


// app.get('/api/mytestimonials', async (req, res) => {
//     try {
//         if (!req.session.user.id) {
//             return res.status(401).json({ success: false, message: 'Not logged in' });
//         }

//         const testimonials = await Testimonial.find({ user: req.session.user.id}).sort({ createdAt: -1 });
//         res.json({ success: true, testimonials });
//     } catch (err) {
//         console.error('Error fetching testimonials:', err);
//         res.status(500).json({ success: false, message: 'Server error' });
//     }
// });


// // ******************************************************favourites******************************************************

// const favouriteSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true }
// });

// const Favourite = mongoose.model("Favourite", favouriteSchema);



// // Get favourites for a user
// app.get('/api/favourites/:userId', async (req, res) => {
//   try {
//     const favourites = await Favourite.find({ userId: req.params.userId }).populate('propertyId');
//     res.json(favourites);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Add to favourites
// app.post('/api/favourites', async (req, res) => {
//   try {
//     const fav = new Favourite({
//       userId: req.body.userId,
//       propertyId: req.body.propertyId
//     });
//     const saved = await fav.save();
//     res.json(saved);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Remove from favourites
// app.delete('/api/favourites/:favId', async (req, res) => {
//   try {
//     await Favourite.findByIdAndDelete(req.params.favId);
//     res.json({ message: 'Favourite removed' });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// // routes/auth.js
// app.get('/api/check-login', (req, res) => {
//   if (req.session && req.session.user) {
//     res.json({ loggedIn: true, user: req.session.user });
//   } else {
//     res.status(401).json({ loggedIn: false });
//   }
// });



// // ******************************************************Booking******************************************************


// // Razorpay Setup
// const razorpayInstance = new Razorpay({
//   key_id: "rzp_test_INJ02hOhTb9FAT",
//   key_secret: "OF7TxHFv6qDkOA9eUAIw3ewd",
// });

// // Booking Schema
// const bookingSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   date: String,
//   notes: String,
//   propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Listing" },
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   message: String,
//   status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
//   createdAt: { type: Date, default: Date.now },
// });
// const Booking = mongoose.model("Booking", bookingSchema);

// // Create Booking & Razorpay Order
// app.post("/api/bookings", async (req, res) => {
//   try {
//     const { name, email, date, propertyId, notes } = req.body;

//     if (!req.session.userId) {
//       return res.status(401).json({ message: "User not logged in" });
//     }

//     const booking = new Booking({
//       name,
//       email,
//       date,
//       propertyId,
//       userId: req.session.userId,
//       notes,
//     });
//     await booking.save();

//     // Create Razorpay Order
//     const order = await razorpayInstance.orders.create({
//       amount: 50000, // ₹500 in paise
//       currency: "INR",
//       receipt: `receipt_${booking._id}`,
//       notes: {
//         bookingId: booking._id.toString(),
//       },
//     });

//     res.status(201).json({ message: "Booking initiated", booking, order });
//   } catch (err) {
//     res.status(500).json({ message: "Booking failed", error: err.message });
//   }
// });

// // Verify Razorpay Payment
// app.post("/api/verify-payment", async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

//     const generated_signature = crypto
//       .createHmac("sha256", "OF7TxHFv6qDkOA9eUAIw3ewd")
//       .update(razorpay_order_id + "|" + razorpay_payment_id)
//       .digest("hex");

//     if (generated_signature === razorpay_signature) {
//       await Booking.findByIdAndUpdate(bookingId, { status: "confirmed" });
//       return res.status(200).json({ message: "Payment verified successfully" });
//     } else {
//       return res.status(400).json({ message: "Invalid signature" });
//     }
//   } catch (err) {
//     res.status(500).json({ message: "Verification failed", error: err.message });
//   }
// });



// // Get all bookings (admin)
// app.get("/api/booking", async (req, res) => {
//   try {
//     const bookings = await Booking.find()
//       .populate("userId", "name")
//       .populate("propertyId", "title address");
//     res.json(bookings);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching bookings" });
//   }
// });

// // Update booking status
// app.put("/api/booking/:id", async (req, res) => {
//   try {
//     const { status } = req.body;
//     const booking = await Booking.findById(req.params.id);
//     if (!booking) return res.status(404).json({ message: "Booking not found" });

//     booking.status = status;
//     await booking.save();
//     res.json({ message: `Booking status updated to ${status}` });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating booking status" });
//   }
// });



// app.get('/api/mybookings', requireLogin, async (req, res) => {
//   try {
//     const userId = req.session.userId;

//     const bookings = await Booking.find({ userId })
//       .populate('propertyId')
//       .sort({ createdAt: -1 });

//     res.json(bookings);
//   } catch (error) {
//     console.error("Error fetching bookings:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });




// // ******************************************************AdminDashboard******************************************************



// app.get('/api/admin/stats', async (req, res) => {
//   try {
//     const userCount = await User.countDocuments();
//     const listingCount = await Listing.countDocuments();
//     const bookingDocs = await Booking.find();
//     const testimonialCount = await Testimonial.countDocuments();
//     const contactQueryCount = await Contact.countDocuments();

//     const bookingCount = bookingDocs.length;
//     const totalRevenue = bookingDocs.reduce((sum, booking) => sum + (booking.amount || 0), 0);

//     res.json({
//       User: userCount,
//       Listing: listingCount,
//       Booking: bookingCount,
//       totalRevenue,
//       Testimonial: testimonialCount,
//       Contact: contactQueryCount
//     });
//   } catch (error) {
//     console.error('Failed to generate stats:', error);
//     res.status(500).json({ error: 'Failed to generate stats' });
//   }
// });




// // ******************************************************User profile******************************************************
// // Get current user's profile
// app.get('/api/user/profile', async (req, res) => {
//   try {
//     if (!req.session.userId) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const user = await User.findById(req.session.userId).select('-password');
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // Update current user's profile
// app.put('/api/user/profile', async (req, res) => {
//   try {
//     if (!req.session.userId) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const { name, email, contact, city, country } = req.body;

//     const updatedUser = await User.findByIdAndUpdate(
//       req.session.userId,
//       { name, email, contact, city, country },
//       { new: true, runValidators: true }
//     );

//     if (!updatedUser) {
//       return res.status(404).json({ message: 'User not found' });
//     }

//     res.json({ message: 'Profile updated successfully' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Update failed' });
//   }
// });




// // ✅ Start Server
// const PORT = 5500;
// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));













