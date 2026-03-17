// src/pages/VinPage.jsx
import { useState } from "react";
import { useLang, useToast } from "../contexts/index.jsx";
import { useForm } from "../hooks/index.js";
import { Field, VinResult } from "../components/ui/index.jsx";
import { fetchVinReport } from "../data/mock.js";

export default function VinPage() {
  const toast = useToast();
  const { t }  = useLang();
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);

  const validate = v => ({
    vin: !v.vin ? t("vin_err1") : v.vin.length !== 17 ? t("vin_err2") : "",
  });

  const form = useForm({ vin: "" }, validate);

  const handleSubmit = form.submit(async values => {
    setLoading(true);
    setResult(null);
    const data = await fetchVinReport(values.vin);
    setLoading(false);
    setResult({ ...data, status: t("vin_clean") });
  });

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("vin_title")}</h1>
          <p className="pg-sub">{t("vin_hint")}</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        <div className="card-bd">
          <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Field
              label={t("vin_label")}
              name="vin"
              form={form}
              placeholder={t("vin_ph")}
              hint={t("vin_hint")}
            />
            <button type="submit" className="btn btn-p btn-fw btn-lg" disabled={loading}>
              {loading ? t("vin_loading") : t("vin_btn")}
            </button>
          </form>

          {result && (
            <>
              <VinResult result={result} statusLabel={result.status} />
              <button
                className="btn btn-p btn-fw"
                style={{ marginTop: 14 }}
                onClick={() => toast(t("vin_added"), "success")}
              >
                {t("vin_add")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
