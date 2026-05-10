import mongoose, { Document, Schema } from "mongoose";

// NEW: User Interface
export interface IUser extends Document {
  userName: string;
  email: string;
  password: string;
  role: string;
  confirmed: boolean;
}

// NEW: User Schema
const userSchema: Schema<IUser> = new Schema(
  {
    userName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,

      // NEW: Default role
      default: "user",
    },

    confirmed: {
      type: Boolean,

      // NEW: Email confirmation status
      default: false,
    },
  },

  {
    timestamps: true,
  }
);

// NEW: User Model
const User = mongoose.model<IUser>("User", userSchema);

export default User;