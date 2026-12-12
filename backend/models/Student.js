import mongoose from 'mongoose'

const required = (label) => [true, `${label} is required`]

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: required('Roll number'), unique: true, trim: true, uppercase: true },
    name: { type: String, required: required('Name'), trim: true, minlength: [2, 'Enter the full name'] },
    email: {
      type: String, required: required('Email'), unique: true, trim: true, lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email'],
    },
    phone: { type: String, required: required('Phone'), match: [/^\d{10}$/, 'Enter a 10-digit number'] },
    dob: { type: String, required: required('Date of birth') }, // YYYY-MM-DD
    gender: { type: String, required: required('Gender'), enum: ['Female', 'Male', 'Other'] },
    course: { type: String, required: required('Course') },
    year: { type: String, required: required('Year'), enum: ['1', '2', '3', '4'] },
    cgpa: { type: Number, min: 0, max: 10, default: null },
    address: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
)

// Send "id" instead of "_id" to the frontend
studentSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id
    return ret
  },
})

export default mongoose.model('Student', studentSchema)
