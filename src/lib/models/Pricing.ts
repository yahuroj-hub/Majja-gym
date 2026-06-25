import mongoose from 'mongoose';

const PricingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: String, required: true },
  period: { type: String },
  tag: { type: String },
  perks: [{ type: String }],
  highlighted: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
});

const Pricing = mongoose.models.Pricing || mongoose.model('Pricing', PricingSchema);
export default Pricing;
