import mongoose from "mongoose";

const habitSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  compltedDates: [
    {
      type: Date,
    },
  ],
},
 { 
    timestamps: true 
 }
);

const Habit = mongoose.model("Habit", habitSchema);

export default Habit;
