import { useState } from "react";

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState([false, false, false, false]);
  const [data, setData] = useState({
    shipping: "",
    billing: "",
    payment: ""
  });
  const [error, setError] = useState("");

  function valid() {
    if (step === 0) return data.shipping.trim() !== "";
    if (step === 1) return data.billing.trim() !== "";
    if (step === 2) return data.payment.length === 16;
    return true;
  }

  function next() {
    if (!valid()) {
      setError("Please complete this step");
      return;
    }

    const updated = [...done];
    updated[step] = true;
    setDone(updated);
    setError("");

    if (step < 3) setStep(step + 1);
  }

  function jump(i) {
    if (done[i] || i <= step) setStep(i);
  }

  return (
    <div>
      <h3>Checkout Wizard</h3>

      <div>
        {["Shipping", "Billing", "Payment", "Review"].map((s, i) => (
          <button key={i} onClick={() => jump(i)}>
            {s}
          </button>
        ))}
      </div>

      {step === 0 && (
        <input
          placeholder="Address"
          value={data.shipping}
          onChange={e => setData({ ...data, shipping: e.target.value })}
        />
      )}

      {step === 1 && (
        <input
          placeholder="Name on card"
          value={data.billing}
          onChange={e => setData({ ...data, billing: e.target.value })}
        />
      )}

      {step === 2 && (
        <input
          placeholder="Card number (16 digits)"
          value={data.payment}
          onChange={e => setData({ ...data, payment: e.target.value })}
        />
      )}

      {step === 3 && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}

      <p style={{ color: "red" }}>{error}</p>

      {step < 3 && <button onClick={next}>Next</button>}
    </div>
  );
}
