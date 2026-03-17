// src/components/layout/InstallBanner.jsx
import { useInstallPrompt } from "../../hooks/index.js";
import { useLang } from "../../contexts/index.jsx";

export default function InstallBanner() {
  const { t } = useLang();
  const { showAndroid, showIOS, install, dismiss } = useInstallPrompt();

  if (showIOS) {
    return (
      <div className="install-bar ios" role="complementary" aria-label="Instalacja aplikacji">
        <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
          <span className="ib-icon">📲</span>
          <div className="ib-text">
            <div className="ib-title">{t("install_ios_title")}</div>
          </div>
          <button className="ib-later" onClick={dismiss} aria-label="Zamknij">×</button>
        </div>
        <div className="ios-steps">
          {[t("install_ios_1"), t("install_ios_2"), t("install_ios_3")].map((step, i) => (
            <div key={i} className="ios-step">
              <div className="ios-step-n" aria-hidden="true">{i + 1}</div>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!showAndroid) return null;

  return (
    <div className="install-bar" role="complementary" aria-label="Instalacja aplikacji">
      <span className="ib-icon">📱</span>
      <div className="ib-text">
        <div className="ib-title">{t("install_title")}</div>
        <div className="ib-sub">{t("install_sub")}</div>
      </div>
      <div className="ib-btns">
        <button className="ib-install" onClick={install}>{t("install_btn")}</button>
        <button className="ib-later"   onClick={dismiss}>{t("install_later")}</button>
      </div>
    </div>
  );
}
