"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useStore } from "@/components/Store";
import { DISTRICTS, SHOP, formatPrice } from "@/lib/shop";
import { BRAND } from "@/lib/site";
import { BankIcon, CardIcon, CashIcon } from "@/components/Icons";

/** Under `npm run dev` only, blank charges get a placeholder figure so the bill can be previewed. */
const SAMPLE_FEES: Record<string, number> = { normal: 400, fast: 750 };
const OPTIONS = SHOP.deliveryOptions.map((o) => ({
  ...o,
  fee: o.fee === null && process.env.NODE_ENV === "development" ? SAMPLE_FEES[o.id] : o.fee,
}));
const fee = (value: number | null) => (value === null ? "To be confirmed" : formatPrice(value));

const PAY_ICONS = { cash: CashIcon, bank: BankIcon, card: CardIcon };

/** No payment or order backend: the order is written as a message the customer sends to the store. */
export default function CheckoutForm() {
  const { ready, lines, subtotal } = useStore();
  const [deliveryId, setDeliveryId] = useState(OPTIONS[0].id);
  const [payment, setPayment] = useState(SHOP.paymentMethods[0]?.label ?? "");
  const [message, setMessage] = useState("");
  const [details, setDetails] = useState({ name: "", mobile: "", address: "", city: "", district: "", postcode: "" });

  if (!ready) return null;
  if (lines.length === 0) {
    return (
      <div className="drawer-empty">
        <p>Your bag is empty.</p>
        <Link href="/shop" className="link">Explore the collection</Link>
      </div>
    );
  }

  const delivery = OPTIONS.find((o) => o.id === deliveryId) ?? OPTIONS[0];
  const channel = SHOP.whatsapp ? "WhatsApp" : SHOP.email ? "email" : null;
  const full = lines.reduce((sum, l) => sum + l.qty * Math.max(l.variant.originalPrice ?? 0, l.variant.price), 0);
  const saved = full - subtotal;
  const total = subtotal + (delivery.fee ?? 0);
  const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const address = [details.address, details.city, details.district && `${details.district} District`, details.postcode].filter(Boolean).join(", ");

  function mirror(e: FormEvent<HTMLFormElement>) {
    const { name, value } = e.target as HTMLInputElement;
    if (name in details) setDetails((d) => ({ ...d, [name]: value }));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const order = [
      "New order",
      ...lines.map((l) => `${l.qty} x ${l.product.name} (${[l.variant.volume, formatPrice(l.variant.price)].filter(Boolean).join(", ")})`),
      `Subtotal: ${formatPrice(subtotal)}`,
      `${delivery.label}: ${fee(delivery.fee)}`,
      `${delivery.fee === null ? "Total before delivery" : "Total"}: ${formatPrice(total)}`,
      payment && `Payment: ${payment}`,
      `Name: ${value("name")}`,
      `Mobile: ${value("mobile")}`,
      value("email") && `Email: ${value("email")}`,
      `Address: ${[value("address"), value("city"), `${value("district")} District`, value("postcode")].filter(Boolean).join(", ")}`,
      value("notes") && `Notes: ${value("notes")}`,
    ].filter(Boolean).join("\n");

    if (SHOP.whatsapp) {
      window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(order)}`, "_blank", "noopener");
      setMessage("Press send in WhatsApp to place your order. It is confirmed once we reply.");
    } else if (SHOP.email) {
      window.location.href = `mailto:${SHOP.email}?subject=Order&body=${encodeURIComponent(order)}`;
      setMessage("Send the email to place your order. It is confirmed once we reply.");
    } else {
      setMessage("Online ordering is not open yet, so nothing has been sent. Your bag is saved.");
    }
  }

  return (
    <div className="checkout">
      <form id="checkout" onSubmit={submit} onChange={mirror}>
        <fieldset>
          <legend><b>1</b> Delivery information</legend>
          <div className="fields">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>
              Mobile number
              <input name="mobile" type="tel" required autoComplete="tel" placeholder="07XXXXXXXX" pattern="(\+94|0)\s?7\d[\s\-]?\d{3}[\s\-]?\d{4}" title="A Sri Lankan mobile number, for example 07XXXXXXXX or +947XXXXXXXX" />
            </label>
            <label className="wide">Email (optional)<input name="email" type="email" autoComplete="email" /></label>
            <label className="wide">Address<input name="address" required autoComplete="street-address" placeholder="House number, street" /></label>
            <label>City or town<input name="city" required autoComplete="address-level2" /></label>
            <label>
              District
              <select name="district" required defaultValue="">
                <option value="" disabled>Select a district</option>
                {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label>Postal code (optional)<input name="postcode" inputMode="numeric" autoComplete="postal-code" /></label>
            <label className="wide">Delivery notes (optional)<textarea name="notes" rows={3} placeholder="Landmark, preferred time" /></label>
          </div>
        </fieldset>

        <fieldset>
          <legend><b>2</b> Delivery option</legend>
          {OPTIONS.map((o) => (
            <label key={o.id} className="choice">
              <input type="radio" name="delivery" checked={o.id === delivery.id} onChange={() => setDeliveryId(o.id)} />
              <span>
                <strong>{o.label}</strong>
                <small>{o.time || o.about}</small>
              </span>
              <em>{fee(o.fee)}</em>
            </label>
          ))}
        </fieldset>

        {SHOP.paymentMethods.length > 0 && (
          <fieldset>
            <legend><b>3</b> Payment option</legend>
            {SHOP.paymentMethods.map((m) => {
              const PayIcon = PAY_ICONS[m.icon];
              return (
                <label key={m.label} className="choice">
                  <input type="radio" name="payment" checked={m.label === payment} onChange={() => setPayment(m.label)} />
                  <i className="choice-icon"><PayIcon /></i>
                  <span>
                    <strong>{m.label}</strong>
                    <small>{m.about}</small>
                  </span>
                </label>
              );
            })}
          </fieldset>
        )}
      </form>

      <aside aria-label="Your bill">
        <header>
          <p className="bill-brand">{BRAND}</p>
          <h2>Your bill</h2>
          <p>{date}</p>
        </header>
        <div className="bill-to">
          <h3>Deliver to</h3>
          {details.name || details.mobile || address ? (
            <p>{[details.name, details.mobile, address].filter(Boolean).map((t, i) => <span key={i}>{t}</span>)}</p>
          ) : (
            <p className="bill-hint">Your details appear here as you type.</p>
          )}
        </div>
        <table>
          <thead>
            <tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Price</th><th scope="col">Amount</th></tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.key}>
                <th scope="row">{l.product.name}{l.variant.volume && <small>{l.variant.volume}</small>}</th>
                <td>{l.qty}</td>
                <td>{l.variant.price.toLocaleString("en-LK")}</td>
                <td>{(l.qty * l.variant.price).toLocaleString("en-LK")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl>
          <div><dt>Subtotal</dt><dd>{formatPrice(full)}</dd></div>
          {saved > 0 && <div className="saving"><dt>Discount</dt><dd>− {formatPrice(saved)}</dd></div>}
          <div><dt>{delivery.label}</dt><dd>{fee(delivery.fee)}</dd></div>
          {payment && <div><dt>Payment</dt><dd>{payment}</dd></div>}
          <div className="total"><dt>{delivery.fee === null ? "Total before delivery" : "Total"}</dt><dd>{formatPrice(total)}</dd></div>
        </dl>
        <button type="submit" form="checkout" className="btn">{channel ? `Send order by ${channel}` : "Place order"}</button>
        <p role="status" className="form-note">{message}</p>
        <Link href="/bag" className="link">Edit bag</Link>
      </aside>
    </div>
  );
}
