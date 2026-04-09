import { User } from "../models/User.js";
import { persistAvatar } from "../middleware/upload.js";

export const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).lean();
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl });
};

export const updateMe = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name) {
    user.name = req.body.name;
  }

  if (req.file) {
    const avatarUrl = await persistAvatar(req.file);
    user.avatarUrl = avatarUrl;
  }

  await user.save();

  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl });
};
