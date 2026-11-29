import { Link } from "react-router-dom";
import { Minus, Plus, MessageCircle, Trash2 } from "lucide-react";
import { useBasket } from "../context/BasketContext";
import { store } from "../config";
import ProductArt from "../components/ProductArt";

export default function Basket() {
  const { items, total, hasUnpriced, setQty, clear } = useBasket();
  const lines = items.map(i => `• ${i.qty} x ${i.name}${i.unit ? ` (${i.unit})` : ""}`).join("\n");
  const message = `Hello ${store.name}, I would like to order:\n${lines}${total ? `\nApprox. total: ₹${total}` : ""}`;
  const waLink = `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;

  return <main className="page-section container">
    <span className="eyebrow">YOUR BASKET</span>
    <h1 className="page-title">Ready to <em>order?</em></h1>
    {!items.length ? <div className="empty-products">Your basket is empty. <Link className="text-link" to="/products">Browse products ↗</Link></div> :
    <div className="basket-layout">
      <div>{items.map(i => <div className="basket-row" key={i.id}>
        <ProductArt category={i.category} name={i.name}/>
        <div className="basket-info"><b>{i.name}</b><small>{i.unit || i.category}</small>{i.price != null && <div>₹{i.price * i.qty}</div>}</div>
        <div className="qty"><button aria-label={`Decrease ${i.name}`} onClick={() => setQty(i.id, i.qty - 1)}><Minus size={16}/></button><b>{i.qty}</b><button className="plus" aria-label={`Increase ${i.name}`} onClick={() => setQty(i.id, i.qty + 1)}><Plus size={16}/></button></div>
      </div>)}</div>
      <aside className="basket-summary">
        <div className="sum-row sum-total"><span>Total</span><span>₹{total}</span></div>
        {hasUnpriced && <small>Some items have no listed price. The store will confirm it.</small>}
        {store.whatsapp
          ? <a className="button button-primary" href={waLink} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Send order on WhatsApp</a>
          : <Link className="button button-primary" to="/contact">Contact the store to order</Link>}
        <div className="sum-pickup"><b>Pick up from store</b><span>{store.address}</span><span>{store.hours}</span></div>
        <button className="button button-outline" onClick={clear}><Trash2 size={16}/> Clear basket</button>
      </aside>
    </div>}
  </main>;
}
