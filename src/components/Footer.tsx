const Footer = () => {
  return (
    <footer
      style={{
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(90deg, #f8fafc, #eef2ff)",
        color: "#475569",
        fontSize: "14px",
        boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.05)",
      }}
    >
      © {new Date().getFullYear()} Harizon Digital. All rights reserved.
    </footer>
  );
};

export default Footer;
