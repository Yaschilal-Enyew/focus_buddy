import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profileImage: {
    url: { type: String, default: "" },
    public_id: { type: String, default: "" }
  },
  isEmailVerified: { type: Boolean, default: false },
}, { minimize: false, timestamps: true });

const userModel = mongoose.models.user || mongoose.model("User", userSchema);
export default userModel;
