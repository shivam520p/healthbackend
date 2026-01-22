import mongoose, { Schema } from 'mongoose';

const prescriptionSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['image', 'pdf', 'link'],
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Prescription = mongoose.model("Prescription", prescriptionSchema);

export default Prescription;