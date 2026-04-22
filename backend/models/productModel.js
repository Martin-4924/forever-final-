import mongoose from "mongoose";

const productShema = new mongoose.Schema({
    name: { type: String, require: true },
    description: { type: String, require: true },
    price: { type: Array, require: true},
    image: { type: Array, required: true },
    category: { type: String, required: true },
    SubCategory: { type: String, required: true },
    sizes: { type: Array, required: true },
    bestseller: { type: Boolean },
    date: { type: Number, required: true }
})

const productModel = mongoose.model.product || mongoose.model("product", productShema);

export default productModel