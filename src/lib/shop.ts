/** Store settings for Sri Lanka. Fill in the blanks: pages, footer and checkout update from here.
 *  A blank value is never shown or guessed. */
export const SHOP = {
  country: "Sri Lanka",
  email: "",
  /** shown as written, e.g. "+94 7X XXX XXXX" */
  phone: "",
  /** digits only with country code, e.g. "947XXXXXXXX". Checkout sends orders here. */
  whatsapp: "",
  address: "",
  hours: "",
  /** fee in rupees; leave fee null and time "" until decided */
  deliveryOptions: [
    { id: "normal", label: "Normal delivery", about: "Standard delivery to your address", fee: null as number | null, time: "" },
    { id: "fast", label: "Fast delivery", about: "Priority dispatch, where available", fee: null as number | null, time: "" },
  ],
  returnDays: null as number | null,
  paymentMethods: [
    { icon: "card" as const, label: "Card payment", about: "Debit or credit card. We arrange it when we confirm your order" },
    { icon: "bank" as const, label: "Bank transfer", about: "We send the account details when we confirm your order" },
    { icon: "cash" as const, label: "Cash on delivery", about: "Pay when your order arrives" },
  ],
};

export const formatPrice = (rupees: number) => `Rs. ${rupees.toLocaleString("en-US")}`;

export const DISTRICTS = [
  "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota", "Jaffna",
  "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale", "Matara", "Monaragala",
  "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya",
];
