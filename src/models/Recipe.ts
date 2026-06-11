import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IRecipe extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  fullText?: string;
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  metadata: {
    difficulty: string;
    prepTime: string;
    cookTime: string;
    servings: number;
  };
  createdAt: Date;
}

const RecipeSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  ingredients: [{ type: String, required: true }],
  instructions: [{ type: String, required: true }],
  fullText: { type: String },
  nutrition: {
    calories: { type: Number },
    protein: { type: String },
    carbs: { type: String },
    fat: { type: String }
  },
  metadata: {
    difficulty: { type: String },
    prepTime: { type: String },
    cookTime: { type: String },
    servings: { type: Number }
  },
  createdAt: { type: Date, default: Date.now }
});

export const Recipe: Model<IRecipe> = mongoose.models.Recipe || mongoose.model<IRecipe>('Recipe', RecipeSchema);
