import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  order: { type: Number, default: 0 },
});

const Service = mongoose.models.Service || mongoose.model('Service', ServiceSchema);
export default Service;
