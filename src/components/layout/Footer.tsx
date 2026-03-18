// src/components/layout/Footer.tsx
import { useLang } from "../../contexts/index.tsx";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="ft-inner">
        <div className="ft-top">
          <div>
            <div className="ft-logo">
              MOTO<span>HELPER</span>
              <sub>AI</sub>
            </div>
            <p className="ft-tag">{t("footer_tag")}</p>
          </div>

          <div className="ft-col">
            <h4>{t("footer_links")}</h4>
            <ul>
              <li>
                <a href="/">{t("nav_home")}</a>
              </li>
              <li>
                <a href="/vin">{t("nav_vin")}</a>
              </li>
              <li>
                <a href="/garage">{t("nav_garage")}</a>
              </li>
              <li>
                <a href="/dashboard">{t("footer_dashboard")}</a>
              </li>
            </ul>
          </div>

          <div className="ft-col">
            <h4>{t("footer_contact")}</h4>
            <p className="ft-contact">{t("footer_email")}</p>
            <div className="soc-row">
              <a href="https://twitter.com" className="soc-b" aria-label="Twitter" target="_blank" rel="noreferrer">TW</a>
              <a href="https://www.linkedin.com" className="soc-b" aria-label="LinkedIn" target="_blank" rel="noreferrer">LI</a>
              <a href="https://www.instagram.com" className="soc-b" aria-label="Instagram" target="_blank" rel="noreferrer">IG</a>
            </div>
          </div>
        </div>

        <div className="ft-bot">
          <p className="ft-copy">{t("copyright").replace("2025", String(year))}</p>
          <p className="ft-copy">{t("footer_made")}</p>
        </div>
      </div>
    </footer>
  );
}
