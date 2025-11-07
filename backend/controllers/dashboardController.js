import User from '../models/userModel.js'; // We need the User model

// @desc    Get current logged-in user's data
// @route   GET /api/dashboard/me
// @access  Private (Requires token)
export const getMe = async (req, res) => {
  try {
    // req.user was set by the 'protect' middleware [cite: middleware/authMiddleware.js]
    if (!req.user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Send back the user data (excluding password, which was already handled)
    res.status(200).json(req.user);
    
  } catch (error) {
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};

// @desc    Update user details
// @route   PUT /api/dashboard/me
// @access  Private
export const updateMe = async (req, res) => {
  const { name, email } = req.body;

  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update fields if provided
    user.name = name || user.name;
    user.email = email || user.email;
    
    // Check if email is being changed to one that already exists
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: 'Email already in use' });
      }
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
    });

  } catch (error) {
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};