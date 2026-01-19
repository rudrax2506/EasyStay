// Middleware to check if user is authenticated
export const protect = async (req, res, next) => {
  try {
    const { userId } = req.auth();

    if (!userId) {
      return res.json({ success: false, message: "Not authenticated" });
    }

    const user = await User.findById(userId);

    // FIX: Check if the user exists in your MongoDB
    if (!user) {
      return res.json({ 
        success: false, 
        message: "User not found in database. Please sync your account." 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};