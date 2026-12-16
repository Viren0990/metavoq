import FeaturePageView, { featureMetadata } from "@/components/site/FeaturePageView";
import { SectionHead } from "@/components/site/ui";
import { getFeaturePage } from "@/lib/content/featurePages";

const page = getFeaturePage("custom-order-management")!;

export const metadata = featureMetadata(page);

// Extra sections carried over from dmdgold.com/features/custom-order-management.
const lifecycle = [
  { stage: "Create", title: "Take the order at the counter", text: "Record each item the customer wants — the design, approximate weight and the delivery date you promise. Hand over a printed order receipt straight away." },
  { stage: "Confirm", title: "Mark the order confirmed", text: "Once the customer confirms, change the order status to Confirmed. Only confirmed orders move on to your karigars." },
  { stage: "Assign", title: "Give each item to the right karigar", text: "Assign every item individually. The necklace can go to one karigar and the earrings to another — all inside the same order." },
  { stage: "Return date", title: "Set when each piece comes back", text: "Give every assignment its own return date, so you know exactly what is due back from which karigar, and when." },
  { stage: "Revoke", title: "Reassign if plans change", text: "If a karigar can’t finish a piece, revoke that item and assign it to someone else — without touching the rest of the order." },
  { stage: "Deliver", title: "Track it through to delivery", text: "Follow the order from counter to karigar and back, until it is handed over to the customer. The full cycle, in one place." },
];

const oldWay = [
  { title: "Order books and loose slips", text: "Orders written in a register or on paper slips get lost, smudged or misread." },
  { title: "Who has which piece?", text: "When one order is split across karigars, it’s hard to remember which item went to whom." },
  { title: "“Is my order ready?”", text: "Without dates in one place, every customer call means digging through books and phoning karigars." },
];

export default function CustomOrderManagementPage() {
  return (
    <FeaturePageView
      page={page}
      h1={<>Jewellery order management: every custom order, from the <span className="mv-gold">counter</span> to the <span className="mv-gold">karigar</span> and back.</>}
    >
      <section className="mv-section">
        <div className="mv-wrap">
          <SectionHead eyebrow="Why it matters" title="Order books weren’t built for split orders and busy seasons" />
          <div className="mv-hairgrid mv-mt-l">
            {oldWay.map((o) => (
              <div key={o.title}>
                <h3 className="mv-h4">{o.title}</h3>
                <p className="mv-small">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-section mv-section--alt">
        <div className="mv-wrap">
          <SectionHead eyebrow="How it works" title="The complete order cycle, step by step" />
          <ol className="mv-hairgrid mv-mt-l" style={{ listStyle: "none", padding: 0, margin: "48px 0 0" }}>
            {lifecycle.map((l, i) => (
              <li key={l.stage}>
                <div className="mv-row" style={{ gap: "12px" }}>
                  <span className="mv-num" style={{ color: "var(--mv-gold)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="mv-eyebrow" style={{ fontSize: "11px" }}>{l.stage}</span>
                </div>
                <h3 className="mv-h4" style={{ marginTop: "18px" }}>{l.title}</h3>
                <p className="mv-small">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-wrap mv-split">
          <SectionHead eyebrow="Proper paperwork" title="Job cards for karigars. Receipts for customers." />
          <ul className="mv-list">
            <li><span><strong>Job cards</strong> — download a proper job card for each karigar with the item, approximate weight and return date, instead of handwritten notes.</span></li>
            <li><span><strong>Order receipts</strong> — give your customer a professional receipt listing what they ordered and when it will be ready.</span></li>
          </ul>
        </div>
      </section>

      <section className="mv-section mv-section--alt">
        <div className="mv-wrap">
          <SectionHead eyebrow="Both editions" title="Built for showrooms and wholesalers alike" />
          <div className="mv-grid mv-grid--wide mv-mt-l">
            <div className="mv-card">
              <h3 className="mv-h3">Retail showrooms</h3>
              <p className="mv-text">Take made-to-order and wedding orders from walk-in customers, send each piece to your karigars, and give the customer a receipt with the promised date.</p>
              <p className="mv-eyebrow" style={{ marginTop: "20px" }}>Retailer Edition · ₹6,000/year</p>
            </div>
            <div className="mv-card">
              <h3 className="mv-h3">Wholesalers &amp; manufacturers</h3>
              <p className="mv-text">Take orders from retailers or customers, split them across your karigars item by item, and keep every return date and job card in one place.</p>
              <p className="mv-eyebrow" style={{ marginTop: "20px" }}>Wholesaler Edition · ₹12,000/year</p>
            </div>
          </div>
        </div>
      </section>
    </FeaturePageView>
  );
}
