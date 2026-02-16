export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        maxWidth: "600px",
        width: "100%",
        background: "white",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "40px", marginBottom: "16px" }}>LaundryGo</h1>
        <p style={{ fontSize: "18px", color: "#555", marginBottom: "24px" }}>
          Rent washers & dryers for your apartment, home, or rental property.
          Affordable. Flexible. Delivered to your door.
        </p>
        <form action="#" method="POST">
          <input 
            type="email" 
            placeholder="Enter your email for early access"
            required
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "16px"
            }}
          />
          <button 
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "8px",
              border: "none",
              background: "black",
              color: "white",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            Join the Waitlist
          </button>
        </form>
        <p style={{ fontSize: "12px", color: "#999", marginTop: "24px" }}>
          Launching soon. Be the first to know when we go live.
        </p>
      </div>
    </main>
  );
}
