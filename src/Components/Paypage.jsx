import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Paypage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const price = location.state?.price || "$69.99";
  const gameName = location.state?.name || "Premium Game";

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [paid, setPaid] = useState(false);
  const [focused, setFocused] = useState("");

  const formatCard = (val) => {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val) => {
    const clean = val.replace(/\D/g, "").slice(0, 4);
    if (clean.length >= 3) return clean.slice(0, 2) + "/" + clean.slice(2);
    return clean;
  };

  const handlePay = () => {
  if (cardNumber && cardName && expiry && cvv) {
    localStorage.setItem(gameName, "true");
    setPaid(true);
  }
};

  return (
    <div style={styles.page}>
      <div style={styles.bg} />

      {paid ? (
        <div style={styles.successBox}>
          <div style={styles.checkCircle}>✓</div>
          <h2 style={styles.successTitle}>Payment Successful!</h2>
          <p style={styles.successSub}>
            You purchased <strong style={{ color: "#a855f7" }}>{gameName}</strong> for{" "}
            <strong style={{ color: "#4ade80" }}>{price}</strong>
          </p>
          <p style={styles.successSub}>Happy gaming! 🎮</p>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            Back to Store
          </button>
        </div>
      ) : (
        <div style={styles.container}>
          <div style={styles.leftPanel}>
            <div style={styles.glowOrb} />
            <p style={styles.orderLabel}>ORDER SUMMARY</p>
            <h1 style={styles.siteName}>GameVault</h1>
            <div style={styles.divider} />

            <div style={styles.gameItem}>
              <span style={styles.gameIcon}>🎮</span>
              <div>
                <p style={styles.gameName}>{gameName}</p>
                <p style={styles.gameSub}>Digital Download • Lifetime Access</p>
              </div>
            </div>

            <div style={styles.priceBreakdown}>
              <div style={styles.priceRow}>
                <span style={styles.priceLabel}>Game Price</span>
                <span style={styles.priceVal}>{price}</span>
              </div>
              <div style={styles.priceRow}>
                <span style={styles.priceLabel}>Tax</span>
                <span style={styles.priceVal}>$0.00</span>
              </div>
              <div style={styles.priceDivider} />
              <div style={styles.priceRow}>
                <span style={{ ...styles.priceLabel, fontWeight: 700, color: "#fff" }}>Total</span>
                <span style={styles.totalVal}>{price}</span>
              </div>
            </div>

            <div style={styles.securityBadge}>
              <span style={styles.lockIcon}>🔒</span>
              <span style={styles.securityText}>256-bit SSL Encrypted</span>
            </div>
          </div>

          <div style={styles.rightPanel}>
            <h2 style={styles.payTitle}>Payment Details</h2>
            <p style={styles.paySub}>Complete your purchase securely</p>

            <div style={styles.cardPreview}>
              <div style={styles.cardChip}>▬▬</div>
              <div style={styles.cardNumberPreview}>
                {cardNumber || "•••• •••• •••• ••••"}
              </div>
              <div style={styles.cardBottom}>
                <div>
                  <p style={styles.cardMeta}>CARD HOLDER</p>
                  <p style={styles.cardMetaVal}>{cardName || "YOUR NAME"}</p>
                </div>
                <div>
                  <p style={styles.cardMeta}>EXPIRES</p>
                  <p style={styles.cardMetaVal}>{expiry || "MM/YY"}</p>
                </div>
                <div style={styles.cardLogo}>VISA</div>
              </div>
            </div>

            <div style={styles.form}>
              <div style={styles.field}>
                <label style={styles.label}>Card Number</label>
                <input
                  style={{ ...styles.input, ...(focused === "num" ? styles.inputFocus : {}) }}
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCard(e.target.value))}
                  onFocus={() => setFocused("num")}
                  onBlur={() => setFocused("")}
                  maxLength={19}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Cardholder Name</label>
                <input
                  style={{ ...styles.input, ...(focused === "name" ? styles.inputFocus : {}) }}
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused("")}
                />
              </div>

              <div style={styles.row}>
                <div style={{ ...styles.field, flex: 1 }}>
                  <label style={styles.label}>Expiry Date</label>
                  <input
                    style={{ ...styles.input, ...(focused === "exp" ? styles.inputFocus : {}) }}
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    onFocus={() => setFocused("exp")}
                    onBlur={() => setFocused("")}
                    maxLength={5}
                  />
                </div>
                <div style={{ ...styles.field, flex: 1 }}>
                  <label style={styles.label}>CVV</label>
                  <input
                    style={{ ...styles.input, ...(focused === "cvv" ? styles.inputFocus : {}) }}
                    placeholder="•••"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                    onFocus={() => setFocused("cvv")}
                    onBlur={() => setFocused("")}
                    maxLength={3}
                    type="password"
                  />
                </div>
              </div>

              <button style={styles.payBtn} onClick={handlePay}>
                <span style={styles.payBtnIcon}>🔐</span>
                Pay {price}
              </button>

              <p style={styles.terms}>
                By completing this purchase you agree to our Terms of Service.
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: #555; }
        input:focus { outline: none; }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Nunito', sans-serif",
    background: "#0a0a0f",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
  },
  bg: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(ellipse at 20% 50%, rgba(99,0,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,200,255,0.1) 0%, transparent 50%)",
    pointerEvents: "none",
  },
  container: {
    display: "flex",
    width: "100%",
    maxWidth: "900px",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
    position: "relative",
    zIndex: 1,
    flexWrap: "wrap",
  },
  leftPanel: {
    width: "340px",
    background: "linear-gradient(160deg, #1a0533 0%, #0d0d1a 100%)",
    padding: "40px 32px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "relative",
    overflow: "hidden",
    flexShrink: 0,
  },
  glowOrb: {
    position: "absolute",
    top: "-60px",
    right: "-60px",
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(120,40,255,0.4) 0%, transparent 70%)",
    animation: "pulse 3s ease-in-out infinite",
  },
  orderLabel: {
    fontSize: "11px",
    letterSpacing: "3px",
    color: "#7c3aed",
    fontWeight: 700,
    fontFamily: "'Rajdhani', sans-serif",
  },
  siteName: {
    fontSize: "36px",
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700,
    background: "linear-gradient(90deg, #a855f7, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "2px",
  },
  divider: {
    height: "1px",
    background: "linear-gradient(90deg, rgba(120,40,255,0.5), transparent)",
  },
  gameItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    background: "rgba(255,255,255,0.04)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(120,40,255,0.2)",
  },
  gameIcon: { fontSize: "28px" },
  gameName: { color: "#fff", fontWeight: 700, fontSize: "14px" },
  gameSub: { color: "#888", fontSize: "12px", marginTop: "2px" },
  priceBreakdown: {
    background: "rgba(255,255,255,0.03)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  priceRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  priceLabel: { color: "#888", fontSize: "13px" },
  priceVal: { color: "#ccc", fontSize: "13px", fontWeight: 600 },
  priceDivider: { height: "1px", background: "rgba(255,255,255,0.08)" },
  totalVal: {
    fontSize: "22px",
    fontWeight: 700,
    fontFamily: "'Rajdhani', sans-serif",
    background: "linear-gradient(90deg, #a855f7, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  securityBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "auto",
    padding: "10px 14px",
    background: "rgba(74,222,128,0.08)",
    borderRadius: "8px",
    border: "1px solid rgba(74,222,128,0.2)",
  },
  lockIcon: { fontSize: "14px" },
  securityText: { color: "#4ade80", fontSize: "12px", fontWeight: 600 },
  rightPanel: {
    flex: 1,
    background: "#111118",
    padding: "40px 36px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    minWidth: "300px",
  },
  payTitle: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#fff",
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "1px",
  },
  paySub: { color: "#666", fontSize: "13px", marginTop: "-8px" },
  cardPreview: {
    background: "linear-gradient(135deg, #1e0a3c 0%, #0a1a3c 100%)",
    borderRadius: "16px",
    padding: "20px 24px",
    border: "1px solid rgba(120,40,255,0.3)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  cardChip: { color: "#fbbf24", fontSize: "18px", letterSpacing: "2px" },
  cardNumberPreview: {
    color: "#fff",
    fontSize: "18px",
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "4px",
    fontWeight: 600,
  },
  cardBottom: { display: "flex", alignItems: "flex-end", gap: "24px" },
  cardMeta: { color: "#888", fontSize: "9px", letterSpacing: "1px", marginBottom: "2px" },
  cardMetaVal: {
    color: "#fff",
    fontSize: "13px",
    fontWeight: 700,
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "1px",
  },
  cardLogo: {
    marginLeft: "auto",
    fontSize: "20px",
    fontWeight: 900,
    fontStyle: "italic",
    color: "#fff",
    fontFamily: "'Rajdhani', sans-serif",
  },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { color: "#888", fontSize: "12px", fontWeight: 600, letterSpacing: "0.5px" },
  input: {
    background: "#1a1a24",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "#2a2a3a",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#fff",
    fontSize: "14px",
    fontFamily: "'Nunito', sans-serif",
    transition: "border-color 0.2s, box-shadow 0.2s",
    width: "100%",
  },
  inputFocus: {
    borderColor: "#7c3aed",
    boxShadow: "0 0 0 3px rgba(124,58,237,0.15)",
  },
  row: { display: "flex", gap: "12px" },
  payBtn: {
    marginTop: "4px",
    padding: "14px",
    background: "linear-gradient(135deg, #7c3aed, #2563eb)",
    border: "none",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 700,
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "1px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
  },
  payBtnIcon: { fontSize: "16px" },
  terms: { color: "#444", fontSize: "11px", textAlign: "center" },
  successBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
    background: "#111118",
    borderRadius: "24px",
    padding: "60px 48px",
    border: "1px solid rgba(74,222,128,0.3)",
    boxShadow: "0 0 60px rgba(74,222,128,0.1)",
    zIndex: 1,
    textAlign: "center",
  },
  checkCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #4ade80, #22d3ee)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    color: "#fff",
    fontWeight: 700,
  },
  successTitle: {
    color: "#fff",
    fontSize: "28px",
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "1px",
  },
  successSub: { color: "#888", fontSize: "14px" },
  backBtn: {
    marginTop: "8px",
    padding: "12px 32px",
    background: "linear-gradient(135deg, #7c3aed, #2563eb)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontWeight: 700,
    fontSize: "14px",
    cursor: "pointer",
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "1px",
  },
};

export default Paypage;
