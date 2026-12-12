import { BRAND } from "@/lib/site";
import { SHOP, formatPrice } from "@/lib/shop";

/* Draft copy for the footer pages. Review it (ideally with a lawyer for the policies) before launch.
   Business specifics come from SHOP, with neutral wording while a value is blank. */
export type InfoPage = { slug: string; title: string; intro: string; sections: { heading: string; text: string }[] };

const delivery = `We offer ${SHOP.deliveryOptions.map((o) =>
  o.fee === null ? o.label.toLowerCase() : `${o.label.toLowerCase()} at ${formatPrice(o.fee)}`).join(" and ")}. ${
  SHOP.deliveryOptions.some((o) => o.fee === null) ? "The charge for your address is confirmed with you before your order is accepted." : ""}`;
const times = SHOP.deliveryOptions.filter((o) => o.time).map((o) => `${o.label}: ${o.time}.`);
const timing = times.length ? times.join(" ") : "We give you the expected delivery date when we confirm your order.";
const payment = SHOP.paymentMethods.length
  ? `We accept: ${new Intl.ListFormat("en-GB").format(SHOP.paymentMethods.map((m) => m.label.toLowerCase()))}.`
  : "Payment options are explained when we confirm your order.";
const window = SHOP.returnDays === null
  ? "Contact us as soon as possible after delivery. We confirm the time limit for your order when you buy."
  : `Contact us within ${SHOP.returnDays} days of delivery.`;

export const INFO_PAGES: InfoPage[] = [
  {
    slug: "about",
    title: "About Us",
    intro: `${BRAND} is a multi-brand fragrance boutique serving customers in ${SHOP.country}.`,
    sections: [
      { heading: "What we do", text: "We do not make our own perfumes. We select fragrances from established international brands and bring them together in one place, so you can compare houses and find the scent that suits you." },
      { heading: "Authenticity", text: "We sell genuine fragrances and aim to describe each one plainly. We are an independent retailer, and listing a brand does not mean we are affiliated with or authorised by it." },
    ],
  },
  {
    slug: "contact",
    title: "Contact",
    intro: "Ask us about a fragrance, an order or a return.",
    sections: [],
  },
  {
    slug: "faqs",
    title: "FAQs",
    intro: "Common questions about ordering from us.",
    sections: [
      { heading: "Are your perfumes genuine?", text: "Yes. We sell original fragrances from their brands." },
      { heading: "What currency are prices in?", text: "All prices are in Sri Lankan rupees (Rs.)." },
      { heading: "How do I order?", text: "Add fragrances to your bag, go to checkout and send us your delivery details. Your order is accepted once we confirm it with you." },
      { heading: "How do I pay?", text: payment },
      { heading: "Do you deliver to my area?", text: `You can choose any district in ${SHOP.country} at checkout. We confirm that we can reach your address before accepting the order.` },
      { heading: "What do EDT and EDP mean?", text: "Eau de Toilette (EDT) and Eau de Parfum (EDP) describe concentration. EDP usually contains more fragrance oil than EDT and tends to last longer." },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping Policy",
    intro: `Delivery within ${SHOP.country}.`,
    sections: [
      { heading: "Charges", text: delivery },
      { heading: "Timing", text: `${timing} Public holidays, Poya days and weather can cause delays.` },
      { heading: "Receiving your order", text: "Please give a reachable Sri Lankan mobile number. Check the parcel on arrival and tell us straight away if it is damaged or leaking." },
    ],
  },
  {
    slug: "returns",
    title: "Returns Policy",
    intro: "If something is not right with your order, tell us.",
    sections: [
      { heading: "Damaged or incorrect items", text: `${window} Include your name, the item and a photo of the problem.` },
      { heading: "Change of mind", text: "For hygiene and authenticity reasons, perfumes that have been opened, sprayed or unsealed cannot be returned for change of mind." },
      { heading: "Refunds", text: "Once we have checked a returned item, we tell you whether it will be replaced or refunded and how." },
      { heading: "Your legal rights", text: "Nothing here limits your rights as a consumer under Sri Lankan law." },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    intro: `How ${BRAND} handles your information.`,
    sections: [
      { heading: "What stays on your device", text: "Your bag and wishlist are saved in your own browser. Clearing your browser data removes them." },
      { heading: "What you send us", text: "At checkout you prepare a message with your name, mobile number and delivery address, and you choose to send it. We use those details to confirm, deliver and support your order." },
      { heading: "Sharing", text: "We share delivery details only with those who need them to fulfil your order, or where the law requires it. We do not sell your information." },
      { heading: "Your choices", text: "You may ask to see, correct or delete the information we hold about you. Sri Lanka's Personal Data Protection Act, No. 9 of 2022 sets out rights over personal data." },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    intro: `These terms apply when you use this website or order from ${BRAND}.`,
    sections: [
      { heading: "Orders", text: "An order sent from checkout is a request to buy. A contract is formed only when we confirm availability, price and delivery with you." },
      { heading: "Prices", text: "Prices are in Sri Lankan rupees and may change. The price confirmed with your order is the price you pay." },
      { heading: "Product information", text: "We try to keep descriptions and images accurate. Packaging may differ as brands update their designs." },
      { heading: "Brands", text: "Brand names and trademarks belong to their owners." },
      { heading: "Law", text: "These terms are governed by the laws of Sri Lanka." },
    ],
  },
];
