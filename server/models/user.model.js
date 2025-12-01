import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required",
  },
  email: {
    type: String,
    trim: true,
    unique: "Email already exists",
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: Date,
  hashed_password: {
    type: String,
    required: "Password is required",
  },
});

// virtual password
UserSchema.virtual("password")
  .set(function (password) {
    this._password = password;
    this.hashed_password = bcrypt.hashSync(password, 10); // ŞİFRELENİYOR
  })
  .get(function () {
    return this._password;
  });

// Validate password length
UserSchema.path("hashed_password").validate(function (v) {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters.");
  }
  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
}, null);

// Authentication method
UserSchema.methods.authenticate = function (plainText) {
  return bcrypt.compareSync(plainText, this.hashed_password);
};

export default mongoose.model("User", UserSchema);


