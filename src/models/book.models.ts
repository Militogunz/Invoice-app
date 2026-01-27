import mongoose from "mongoose";

export interface IBook {
  _id?: mongoose.Types.ObjectId;
  title: string;
  author: string;
  price: number;
  category: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const bookSchema = new mongoose.Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true }, // URL or path
}, {
  timestamps: true
});

const BookModel = mongoose.models.book || mongoose.model('book', bookSchema);

export default BookModel;
