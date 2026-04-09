import mongoose, { InferSchemaType } from "mongoose";

export const statusValues = ["Applied", "Phone Screen", "Interview", "Offer", "Rejected"] as const;

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    jdLink: {
      type: String,
      trim: true,
      default: ""
    },
    notes: {
      type: String,
      trim: true,
      default: ""
    },
    dateApplied: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: statusValues,
      required: true,
      default: "Applied"
    },
    salaryRange: {
      type: String,
      trim: true,
      default: ""
    },
    requiredSkills: {
      type: [String],
      default: []
    },
    niceToHaveSkills: {
      type: [String],
      default: []
    },
    seniority: {
      type: String,
      trim: true,
      default: ""
    },
    location: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

applicationSchema.index({ userId: 1, status: 1 });
applicationSchema.index({ userId: 1, company: 1 });

export type ApplicationDocument = InferSchemaType<typeof applicationSchema> & mongoose.Document;

export const Application = mongoose.model<ApplicationDocument>("Application", applicationSchema);
