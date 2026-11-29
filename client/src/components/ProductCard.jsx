import { useState } from "react";
import { Check, Plus } from "lucide-react";
import ProductArt from "./ProductArt";
import { useBasket } from "../context/BasketContext";

export default function ProductCard({ product }) {
  const { add } = useBasket();
  const [added, setAdded] = useState(false);
  const onAdd = () => { add(product); setAdded(true); setTimeout(() => setAdded(false), 1200); };
  return <article className="product-card">
    <div className="product-image">{product.imageUrl ? <img src={product.imageUrl} alt={product.name}/> : <ProductArt category={product.category} name={product.name}/>}</div>
    <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3>
      <p>{product.description || "A daily essential for your home."}</p>
      <div className="product-foot">
        {product.price != null ? <strong>₹{product.price}{product.unit ? ` / ${product.unit}` : ""}</strong> : <span/>}
        <button className={added ? "add-btn added" : "add-btn"} onClick={onAdd} aria-label={`Add ${product.name} to basket`}>{added ? <><Check size={15}/> Added</> : <><Plus size={15}/> Add</>}</button>
      </div>
    </div>
  </article>;
}
