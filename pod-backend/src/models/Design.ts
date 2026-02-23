import mongoose, { Document, Schema } from 'mongoose';

export interface IDesign extends Document {
  user: mongoose.Types.ObjectId;
  product: mongoose.Types.ObjectId;
  config: any; // Stores the Fabric.js JSON object or flexible configuration
  previewImage?: string; // URL of the generated preview
  status: 'draft' | 'saved' | 'ordered';
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

const designSchema = new Schema<IDesign>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  config: { type: Schema.Types.Mixed, required: true },
  previewImage: { type: String },
  status: { type: String, enum: ['draft', 'saved', 'ordered'], default: 'draft' },
  name: { type: String, default: 'Untitled Design' }
}, {
  timestamps: true
});

export default mongoose.model<IDesign>('Design', designSchema);
