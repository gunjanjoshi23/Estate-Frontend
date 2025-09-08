import React, { useState, useEffect } from 'react';
import { FaScreenpal, FaUpDown } from 'react-icons/fa6';
import { FaEnvelope, FaMap, FaMapMarkedAlt } from 'react-icons/fa';

const About = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section style={styles.section}>
      <div
        style={{
          ...styles.container,
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '40px' : '60px',
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            ...styles.leftImageWrapper,
            minWidth: isMobile ? '100%' : '400px', // ✅ mobile full width
          }}
        >
          <img src="/photo-555.avif" alt="San Francisco" style={styles.leftImage} />
          <span style={styles.leftImageTag}>San Francisco</span>
        </div>

        {/* RIGHT TEXT */}
        <div
          style={{
            ...styles.rightText,
            minWidth: isMobile ? '100%' : '400px', // ✅ mobile full width
          }}
        >
          <h2 style={styles.heading}>
            Empowering You to Find<br /> Your Dream Home,<br /> Effortlessly
          </h2>
          <p style={styles.paragraph}>
            We simplify the journey to your perfect home with expert guidance, verified listings, and tools designed to make every step clear and stress-free.
          </p>

          {/* Feature List */}
          <div style={styles.featureList}>
            <Feature icon={<FaScreenpal />} text="Virtual property tours and viewings" />
            <Feature icon={<FaUpDown />} text="Real-time market price updates" />
            <Feature icon={<FaMap />} text="Interactive floor plans and maps" />
            <Feature icon={<FaMapMarkedAlt />} text="Access to off-market properties" />
            <Feature icon={<FaEnvelope />} text="Direct messaging with agents and owners" />
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div
        style={{
          ...styles.bottomSection,
          flexDirection: isMobile ? 'column' : 'row',
        }}
      >
        <div
          style={{
            ...styles.bottomText,
            minWidth: isMobile ? '100%' : '500px', // ✅ mobile full width
          }}
        >
          <h2 style={styles.heading}>Simplifying Your Real Estate Journey Every Step of the Way</h2>
          <p style={styles.paragraph}>
            From property search to closing the deal, we provide the tools, support, and expertise you need to navigate the real estate process with confidence and ease.
          </p>

          <div style={styles.featureList}>
            <Feature icon={<FaScreenpal />} text="In-app scheduling for property viewings" />
            <Feature icon={<FaUpDown />} text="Real-time market price updates" />
            <Feature icon={<FaMap />} text="User-friendly interface for smooth navigation" />
            <Feature icon={<FaMapMarkedAlt />} text="Detailed agent and realtor profiles" />
            <Feature icon={<FaEnvelope />} text="Access to off-market properties" />
          </div>
        </div>

        <div
          style={{
            ...styles.bottomImageWrapper,
            minWidth: isMobile ? '100%' : '500px', // ✅ mobile full width
          }}
        >
          <img src="/images (12).jpg" alt="Golden Coast" style={styles.bottomImage} />
          <span style={styles.bottomImageTag}>Golden Coast</span>
        </div>
      </div>
    </section>
  );
};

const Feature = ({ icon, text }) => (
  <div style={styles.featureItem}>
    <div style={styles.iconWrapper}>{React.cloneElement(icon, { style: styles.icon })}</div>
    <span>{text}</span>
  </div>
);

const styles = {
  section: {
    padding: '80px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    backgroundAttachment: 'fixed',
    color: '#f0f0f0',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: '100vh',
  },
  container: {
    display: 'flex',
    gap: '60px',
    maxWidth: '1200px',
    margin: '0 auto 100px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  leftImageWrapper: {
    flex: '1 1 40%',
    position: 'relative',
    borderRadius: '30px',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  },
  leftImage: {
    width: '100%',
    display: 'block',
    borderRadius: '30px',
    objectFit: 'cover',
  },
  leftImageTag: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    backgroundColor: 'rgba(255,255,255,0.85)',
    color: '#333',
    padding: '8px 18px',
    borderRadius: '25px',
    fontWeight: '700',
    fontSize: '14px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
  },
  rightText: {
    flex: '1 1 50%',
  },
  heading: {
    fontSize: '42px',
    fontWeight: '900',
    marginBottom: '24px',
    lineHeight: '1.15',
    color: '#fff',
    textShadow: '0 2px 8px rgba(0,0,0,0.4)',
  },
  paragraph: {
    fontSize: '18px',
    lineHeight: '1.6',
    color: '#d6d6d6',
    marginBottom: '40px',
    maxWidth: '520px',
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    fontSize: '16px',
    color: '#e2e8f0',
  },
  iconWrapper: {
    color: '#4caf50',
    fontSize: '22px',
    minWidth: '24px',
  },
  icon: {
    color: '#4caf50',
    fontSize: '24px',
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'space-between',
    maxWidth: '1200px',
    margin: '0 auto',
    gap: '50px',
    flexWrap: 'wrap',
  },
  bottomText: {
    flex: '1 1 500px',
  },
  bottomImageWrapper: {
    flex: '1 1 400px',
    position: 'relative',
    borderRadius: '30px',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
  },
  bottomImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '30px',
    display: 'block',
  },
  bottomImageTag: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#222',
    padding: '8px 18px',
    borderRadius: '25px',
    fontSize: '14px',
    fontWeight: '600',
    boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
  },
};

export default About;



// const express = require("express");
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");
// const multer = require("multer");
// const fs = require('fs');
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const nodemailer = require("nodemailer");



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

// // app.use(
// //   session({
// //     secret: "your_secret_key",  // 🛠 Change this to a secure key
// //     resave: false,
// //     saveUninitialized: false,
// //     cookie: { secure: false },  // ❌ Use `true` if HTTPS
// //   })
// // );

// app.use(session({
//   secret: 'your_secret_key',
//   resave: false,
//   saveUninitialized: false,
//   cookie: {
//     httpOnly: true,
//     secure: false, // should be true in production with HTTPS
//     maxAge: 1000 * 60 * 60 * 24 // 1 day
//   }
// }));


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
// // app.post('/api/login', async (req, res) => {
// //   const { email, password, roleType } = req.body;

// //   try {
// //     const user = await User.findOne({ email });
// //     if (!user) return res.status(401).json({ message: 'Invalid credentials' });

// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

// //     // Save session
// //     req.session.userId = user._id.toString();
// //     req.session.user = {
// //       id: user._id.toString(),
// //       name: user.name,
// //       email: user.email,
// //       role: user.role
// //     };

// //     req.session.save(err => {
// //       if (err) {
// //         console.error('Session save error:', err);
// //         return res.status(500).json({ message: 'Session save failed' });
// //       }

// //       res.json({
// //         success: true,
// //         message: 'Logged in successfully',
// //         user: req.session.user
// //       });
// //     });
// //   } catch (error) {
// //     console.error('Login error:', error);
// //     res.status(500).json({ message: 'Server error' });
// //   }
// // });
// app.post('/api/login', async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

//     // Set session data
//     req.session.userId = user._id.toString();
//     req.session.user = {
//       id: user._id.toString(),
//       name: user.name,
//       email: user.email,
//       role: user.role || 'user' // fallback to 'user' if undefined
//     };

//     // Save session and send response
//     req.session.save(err => {
//       if (err) {
//         console.error('Session save error:', err);
//         return res.status(500).json({ message: 'Session save failed' });
//       }
//       res.json({
//         success: true,
//         message: 'Logged in',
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


// // // GET: Fetch all listings
// app.get('/api/properties', async (req, res) => {
//   try {
//     const listings = await Listing.find({});
//     res.json(listings);
//   } catch (error) {
//     console.error('Error fetching listings:', error);
//     res.status(500).json({ message: 'Failed to fetch listings' });
//   }
// });


// const listingSchema = new mongoose.Schema({
//   location: String,
//   names: String,
//   price: Number,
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
//     ref: 'broker', // Assuming your agent/user model is called 'User'
//     required: true
//   }
// });

// const Listing = mongoose.model('Listing', listingSchema);


// app.post('/api/listings', upload.single('image'), async (req, res) => {
//   try {
//     const agentId = req.session?.user?.id;
//     if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//     const {
//       location, names, price, state,
//       rating, parking, rooms, size,
//       beds, baths, details
//     } = req.body;

//     const image = req.file ? `/uploads/${req.file.filename}` : '';

//     const newListing = new Listing({
//       location,
//       names,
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
//       agentId
//     });

//     await newListing.save();
//     res.status(200).json({ message: 'Listing added successfully!' });
//   } catch (error) {
//     console.error('Error:', error);
//     res.status(500).json({ message: 'Failed to add listing' });
//   }
// });


// app.get('/api/listings', async (req, res) => {
//   try {
//     const agentId = req.session?.user?.id;
//     if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//     const listings = await Listing.find({ agentId });
//     res.json(listings);
//   } catch (error) {
//     console.error('Error fetching listings:', error);
//     res.status(500).json({ message: 'Failed to fetch listings' });
//   }
// });


// app.delete('/api/listings/:id', async (req, res) => {
//   try {
//     const agentId = req.session?.user?.id;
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



// app.put('/api/listings/:id', upload.single('image'), async (req, res) => {
//   const agentId = req.session?.user?.id;
//   if (!agentId) return res.status(401).json({ message: 'Unauthorized' });

//   const { names, price, rooms, parking, beds, baths, details } = req.body;
//   const image = req.file ? '/uploads/' + req.file.filename : undefined;

//   const updateData = { names, price, rooms, parking, beds, baths, details };
//   if (image) updateData.image = image;

//   try {
//     const listing = await Listing.findById(req.params.id);
//     if (!listing || listing.agentId.toString() !== agentId) {
//       return res.status(403).json({ message: 'Forbidden' });
//     }

//     const updatedListing = await Listing.findByIdAndUpdate(req.params.id, updateData, { new: true });
//     res.json({ success: true, listing: updatedListing });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to update listing' });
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
//   try {
//     if (!req.session.user.id) {
//       return res.status(401).json({ success: false, message: 'Not logged in' });
//     }

//     const testimonials = await Testimonial.find({ user: req.session.user.id }).sort({ createdAt: -1 });
//     res.json({ success: true, testimonials });
//   } catch (err) {
//     console.error('Error fetching testimonials:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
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
//   price: Number, // ✅ Add this
//   status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
//   createdAt: { type: Date, default: Date.now },
// });
// const Booking = mongoose.model("Booking", bookingSchema);

// const transporter = nodemailer.createTransport({
//   host: "sandbox.smtp.mailtrap.io",
//   port: 587,
//   auth: {
//     user: "b71c8ed238e957", // Replace with your Mailtrap username
//     pass: "264812d9b45964", // Replace with your Mailtrap password
//   },
// });

// // Optional: Delay function to avoid sending too many emails per second
// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// // === BOOKING ROUTE ===
// app.post("/api/bookings", async (req, res) => {
//   try {
//     const { name, email, date, propertyId, notes } = req.body;

//     if (!req.session.userId) {
//       return res.status(401).json({ message: "User not logged in" });
//     }

//     const property = await Listing.findById(propertyId);
//     if (!property) return res.status(404).json({ message: "Property not found" });

//     const booking = new Booking({
//       name,
//       email,
//       date,
//       propertyId,
//       userId: req.session.userId,
//       notes,
//       price: property.price,
//     });
//     await booking.save();

//     const order = await razorpayInstance.orders.create({
//       amount: property.price * 100, // amount in paise
//       currency: "INR",
//       receipt: `receipt_${booking._id}`,
//       notes: { bookingId: booking._id.toString() },
//     });

//     // Prepare email options
//     const mailOptions = {
//       from: '"Dream Home" <no-reply@dreamhome.com>',
//       to: email,
//       subject: "Booking Confirmation - Dream Home",
//       html: `
//         <h3>Hi ${name},</h3>
//         <p>Thank you for booking a property with Dream Home.</p>
//         <p><strong>Booking Details:</strong></p>
//         <ul>
//           <li>Property: ${property.name}</li>
//           <li>Location: ${property.location}</li>
//           <li>Date: ${new Date(date).toLocaleDateString()}</li>
//           <li>Price: ₹${property.price}</li>
//         </ul>
//         <p>We will contact you soon for further steps.</p>
//         <br/>
//         <p>Best regards,<br/>Dream Home Team</p>
//       `,
//     };

//     await delay(1500); // Avoid hitting Mailtrap's rate limit

//     if (process.env.NODE_ENV === "production") {
//       await transporter.sendMail(mailOptions);
//     } else {
//       console.log("📧 Simulated email (not sent in dev):", mailOptions);
//     }

//     res.status(201).json({
//       message: "Booking initiated and email handled",
//       booking,
//       order,
//     });
//   } catch (err) {
//     console.error("Booking failed:", err);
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
// // Get all bookings (admin)
// app.get("/api/booking", async (req, res) => {
//   try {
//     const bookings = await Booking.find()
//       .populate("userId", "name")
//       .populate("propertyId", "names location price");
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

// // ****************************************************** Broker User profile******************************************************


// // Get current logged-in user
// app.get('/api/users/current', async (req, res) => {
//   try {
//     if (!req.session.userId) return res.status(401).json({ message: 'Not logged in' });
//     const user = await User.findById(req.session.userId);
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch user', error: err });
//   }
// });

// // Update broker profile
// app.put('/api/users/update-profile/:id', async (req, res) => {
//   try {
//     const updatedUser = await User.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
//     res.json(updatedUser);
//   } catch (err) {
//     res.status(500).json({ message: 'Error updating profile', error: err });
//   }
// });

// // Get user by ID
// app.get('/api/users/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: 'User not found', error: err });
//   }
// });


// const leadSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true },
//   phone: { type: String },
//   interest: { type: String },
// }, { timestamps: true }); // adds createdAt and updatedAt
// const Lead = mongoose.model("Lead", leadSchema);



// // POST /api/leads - Submit new lead
// app.post('/api/leads', async (req, res) => {
//   try {
//     const { name, email, phone, interest } = req.body;

//     if (!name || !email) {
//       return res.status(400).json({ message: 'Name and Email are required' });
//     }

//     const newLead = new Lead({ name, email, phone, interest });
//     await newLead.save();

//     res.status(201).json({ message: 'Lead submitted successfully' });
//   } catch (error) {
//     console.error('Error saving lead:', error);
//     res.status(500).json({ message: 'Server Error' });
//   }
// });

// // GET /api/leads - Get all leads (for admin/broker)
// app.get('/api/leads', async (req, res) => {
//   try {
//     const leads = await Lead.find().sort({ createdAt: -1 });
//     res.json(leads);
//   } catch (error) {
//     console.error('Error fetching leads:', error);
//     res.status(500).json({ message: 'Server Error' });
//   }
// });




// // ✅ Start Server
// const PORT = 5500;
// app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));













