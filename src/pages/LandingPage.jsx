// src/pages/LandingPage.jsx
import { useNavigate } from "react-router-dom";
import { useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";

export default function LandingPage() {
  const navigate = useNavigate();
  const { t } = useLang();

  const features = [
    { ic: "🔍", n: t("f1n"),  d: t("f1d")  },
    { ic: "🏎️", n: t("f2n"),  d: t("f2d")  },
    { ic: "🔧", n: t("f3n"),  d: t("f3d")  },
    { ic: "🅿️", n: t("f4n"),  d: t("f4d")  },
    { ic: "💰", n: t("f5n"),  d: t("f5d")  },
    { ic: "📱", n: t("f6n"),  d: t("f6d")  },
    { ic: "🏭", n: t("f7n"),  d: t("f7d")  },
    { ic: "⚙️", n: t("f8n"),  d: t("f8d")  },
    { ic: "📷", n: t("f9n"),  d: t("f9d")  },
    { ic: "📲", n: t("f10n"), d: t("f10d") },
  ];

  const stats = [
    [t("s1v"), t("s1l")],
    [t("s2v"), t("s2l")],
    [t("s3v"), t("s3l")],
    [t("s4v"), t("s4l")],
  ];

  const plans = [
    { featured: false, type: "Driver",   n: t("p1n"), price: t("p1p"), per: t("p1per"), feats: [t("p1f1"), t("p1f2"), t("p1f3")],               btn: t("p1btn") },
    { featured: true,  type: "Driver",   n: t("p2n"), price: t("p2p"), per: t("p2per"), feats: [t("p2f1"), t("p2f2"), t("p2f3"), t("p2f4")],     btn: t("p2btn") },
    { featured: false, type: "Business", n: t("p3n"), price: t("p3p"), per: t("p3per"), feats: [t("p3f1"), t("p3f2"), t("p3f3"), t("p3f4")],     btn: t("p3btn") },
  ];

  const tickerItems = features.map(f => f.n);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-blob hb1" aria-hidden="true" />
        <div className="hero-blob hb2" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-ey">{t("hero_eyebrow")}</div>
          <h1 className="hero-h1">
            {t("hero_h1a")}<br />
            <span className="accent">{t("hero_h1b")}</span><br />
            <span className="outline">{t("hero_h1c")}</span>
          </h1>
          <p className="hero-p">{t("hero_sub")}</p>
          <div className="hero-btns">
            <button className="btn btn-p btn-lg" onClick={() => navigate("/register")}>{t("hero_cta")}</button>
            <button className="btn btn-s btn-lg" onClick={() => navigate("/login")}>{t("hero_login")}</button>
          </div>
          <div className="hero-trust">
            {[t("hero_t1"), t("hero_t2"), t("hero_t3")].map(tx => <span key={tx}>{tx}</span>)}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        <div className="stats-inner">
          {stats.map(([n, l]) => (
            <Rv key={l}>
              <div>
                <div className="s-num">{n}</div>
                <div className="s-lbl">{l}</div>
              </div>
            </Rv>
          ))}
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className="ticker-w" aria-hidden="true">
        <div className="ticker">
          {[...tickerItems, ...tickerItems].map((tx, i) => (
            <span key={i} className="ticker-i">{tx}</span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="feat-sec" id="features">
        <div className="feat-inner">
          <Rv><div className="sect-lbl">{t("feat_title")}</div></Rv>
          <Rv><h2 className="sect-ttl" style={{ marginTop: 8 }}>{t("feat_sub")}</h2></Rv>
          <div className="feat-grid">
            {features.map((f, i) => (
              <Rv key={i} delay={Math.min((i % 4) + 1, 4)}>
                <article className="feat-card">
                  <div className="feat-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
                  <div className="fic">{f.ic}</div>
                  <div className="fn">{f.n}</div>
                  <div className="fd">{f.d}</div>
                </article>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="price-sec" id="pricing">
        <div className="price-inner" style={{ textAlign: "center" }}>
          <Rv><div className="sect-lbl" style={{ margin: "0 auto 12px" }}>{t("price_title")}</div></Rv>
          <Rv><p className="sect-sub" style={{ margin: "0 auto" }}>{t("price_sub")}</p></Rv>
          <div className="price-grid">
            {plans.map((p, i) => (
              <Rv key={i} delay={i + 1}>
                <div className={`pc${p.featured ? " feat" : ""}`}>
                  {p.featured && <div className="p-badge">{t("price_popular")}</div>}
                  <div className="p-type">{p.type}</div>
                  <div className="p-name">{p.n}</div>
                  <div className="p-price">{p.price}<small>{p.per}</small></div>
                  <div className="p-div" />
                  <ul className="p-feats">
                    {p.feats.map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <button className={`p-btn${p.featured ? " f" : ""}`} onClick={() => navigate("/register")}>
                    {p.btn}
                  </button>
                </div>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-sec">
        <div className="cta-inner">
          <Rv>
            <div className="cta-badge">🚀 {t("hero_cta")}</div>
            <h2 className="cta-ttl">{t("hero_h1b")} {t("hero_h1c")}</h2>
            <p className="cta-sub">{t("hero_sub")}</p>
            <div className="cta-btns">
              <button className="cw" onClick={() => navigate("/register")}>{t("hero_cta")}</button>
              <button className="co" onClick={() => navigate("/login")}>{t("hero_login")}</button>
            </div>
          </Rv>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer role="contentinfo">
        <div className="ft-inner">
          <div className="ft-top">
            <div>
              <div className="ft-logo">
                MOTO<span>HELPER</span>
                <sub style={{ fontSize: ".45em", verticalAlign: "super", fontFamily: "var(--fb)", fontWeight: 700, color: "var(--blue)" }}>AI</sub>
              </div>
              <p className="ft-tag">{t("hero_sub")}</p>
            </div>
            {[
              ["Product", ["VIN Check", "Garage", "Parking", "AI Sale"]],
              ["Company", ["About", "Blog", "Careers", "Contact"]],
            ].map(([heading, links]) => (
              <div key={heading} className="ft-col">
                <h4>{heading}</h4>
                <ul>{links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="ft-bot">
            <p className="ft-copy">{t("copyright")}</p>
            <div className="soc-row">
              {[["LI", "LinkedIn"], ["TW", "Twitter"], ["IG", "Instagram"]].map(([code, name]) => (
                <a key={code} href="#" className="soc-b" aria-label={name}>{code}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
