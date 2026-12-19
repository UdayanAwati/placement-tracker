import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    // Company the application is for.
    company: {
      type: String,
      required: [true, "Company is required."],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters."],
    },
    // Position being applied for.
    role: {
      type: String,
      required: [true, "Role is required."],
      trim: true,
      maxlength: [100, "Role cannot exceed 100 characters."],
    },
    // Current stage of the application process.
    status: {
      type: String,
      enum: {
        values: ["Applied", "OA", "Interview", "Offer", "Rejected"],
        message:
          "Status must be one of: Applied, OA, Interview, Offer, Rejected.",
      },
      default: "Applied",
    },
    // Optional application or interview deadline.
    deadline: {
      type: Date,
    },
    // Data-structures-and-algorithms topics to prepare.
    dsaTopics: {
      type: [String],
      default: [],
    },
    // Optional notes about the application.
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot exceed 1000 characters."],
      default: "",
    },
  },
  { timestamps: true },
);

export const Application = mongoose.model("Application", applicationSchema);
