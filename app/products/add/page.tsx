//From the task 1 layout
import ProductForm from "../ProductForm";

export default function AddProductPage() {
  return (
    <section className="page">
      <p className="eyebrow">ADD PRODUCT</p>
      <h1>Add a laptop</h1>
      <p className="description">Fill in every field and press Add product.</p>

      <div className="card">
        <ProductForm />
      </div>
    </section>
  );
}