import PlatformScreen from "./PlatformScreen";

/** Centred headline with three fanned app cards below: a ring designed, a bill made, an AI answer. */
export default function HomeHero() {
  return (
    <section className="mv-hh">
      <div aria-hidden="true" className="mv-hh-grid"></div>
      <div aria-hidden="true" className="mv-hh-light"></div>
      <div className="mv-hh-text">
        <h1 className="mv-hh-title"><span className="mv-sr">Metavoq: </span>Precious software<br />for precious <span style={{ color: "var(--mv-gold)" }}>metals.</span></h1>
        <p className="mv-hh-lede">The jewellery software trusted by 500+ shops. Billing, karigars, stock and B2B in one platform — with jewellery CAD and an AI trained for the trade coming soon.</p>
        <div className="mv-hh-ctas">
          <a href="#platform" className="mv-hh-btn mv-hh-btn--gold">Explore the platform <span aria-hidden="true">↘</span></a>
          <a href="#contact" className="mv-hh-btn">Talk to us</a>
        </div>
      </div>
      <PlatformScreen />
    </section>
  );
}
