// src/components/layout/Footer.tsx
import { useLang } from "../../contexts/index.tsx";
import { transliterate } from '../../utils/transliterate';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXTwitter,
  faInstagram,
  faYoutube,
  faTiktok,
  faFacebookF
} from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="ft-inner">
        <div className="ft-top">
          <div>
            <div className="ft-logo">
              {transliterate("MOTO")}<span>{transliterate("HELPER")}</span>
              <sub>{transliterate("AI")}</sub>
            </div>
            <p className="ft-tag">{transliterate(t("footer_tag"))}</p>
          </div>

          <div className="ft-col">
            <h4>{transliterate(t("footer_links"))}</h4>
            <ul>
              <li>
                <a href="/">{transliterate(t("nav_home"))}</a>
              </li>
              <li>
                <a href="/vin">{transliterate(t("nav_vin"))}</a>
              </li>
              <li>
                <a href="/garage">{transliterate(t("nav_garage"))}</a>
              </li>
              <li>
                <a href="/dashboard">{transliterate(t("footer_dashboard"))}</a>
              </li>
            </ul>
          </div>

          <div className="ft-col">
            <h4>{transliterate(t("footer_contact"))}</h4>
            <p className="ft-contact">{transliterate(t("footer_email"))}</p>
            <div className="soc-row">
              <a href="https://x.com/MotoHelperAi" className="soc-b" aria-label="Twitter (X)" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faXTwitter} size="lg" />
              </a>
              <a href="https://instagram.com/motohelperai/" className="soc-b" aria-label="Instagram" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faInstagram} size="lg" />
              </a>
              <a href="https://www.youtube.com/@MotoHelperAI" className="soc-b" aria-label="YouTube" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faYoutube} size="lg" />
              </a>
              <a href="https://tiktok.com/@motohelperai" className="soc-b" aria-label="TikTok" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faTiktok} size="lg" />
              </a>
              <a href="https://facebook.com/profile.php?id=61583673094517" className="soc-b" aria-label="Facebook" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faFacebookF} size="lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="ft-bot">
          <p className="ft-copy">{transliterate(t("copyright").replace("2025", String(year)))}</p>
          <p className="ft-copy">{transliterate(t("footer_made"))}</p>
        </div>
      </div>
    </footer>
  );
}
