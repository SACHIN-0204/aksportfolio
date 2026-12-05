import { Minus, Plus } from "lucide-react";
import ProductArt from "./ProductArt";
import { useBasket } from "../context/BasketContext";
import { useLang } from "../context/LangContext";

export default function ProductCard({ product }) {
  const { add, qtyOf, setQty } = useBasket();
  const { t } = useLang();
  const qty = qtyOf(product._id);
  const out = product.inStock === false;
  return <article className={out ? "product-card out-of-stock" : "product-card"}>
    <div className="product-image">{product.imageUrl ? <img src={product.imageUrl} alt={product.name} loading="lazy" width="400" height="300"/> : <ProductArt category={product.category} name={product.name}/>}</div>
    <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3>
      <p>{product.description || t("card.desc")}</p>
      <div className="product-foot">
        {product.price != null ? <strong>₹{product.price}{product.unit ? <span className="unit"> / {product.unit}</span> : ""}</strong> : <span>{product.unit}</span>}
        {out ? <span className="stock-tag">{t("card.out")}</span> : qty === 0
          ? <button className="add-btn" onClick={() => add(product)} aria-label={`${t("card.add")} ${product.name}`}><Plus size={16}/> {t("card.add")}</button>
          : <div className="stepper" role="group" aria-label={product.name}>
              <button onClick={() => setQty(product._id, qty - 1)} aria-label={`- ${product.name}`}><Minus size={16}/></button>
              <b aria-live="polite">{qty}</b>
              <button className="plus" onClick={() => add(product)} aria-label={`+ ${product.name}`}><Plus size={16}/></button>
            </div>}
      </div>
    </div>
  </article>;
}
