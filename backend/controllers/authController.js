// --- Using ES Module 'import' syntax ---
import User from '../models/userModel.js'; // Note: .js extension is often needed in ES Modules
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// --- Helper Function (moved to top for clarity) ---
// Generate a JWT
const generateToken = (id) => {
  // Make sure you have JWT_SECRET in your .env file
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Expires in 30 days
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validation: Check if fields are missing
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    // 2. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 3. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create the new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 5. Send back a response with a JWT token
    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    // Handle validation errors from Mongoose
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: messages[0] });
    }
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};

// @desc    Authenticate (login) a user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation: Check for email and password
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' });
    }

    // 2. Check for user by email
    const user = await User.findOne({ email });

    // 3. Check if user exists AND if password matches
    if (user && (await bcrypt.compare(password, user.password))) {
      // 4. Send back response with JWT
      res.status(200).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      // Use a generic message for security
      res.status(400).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};