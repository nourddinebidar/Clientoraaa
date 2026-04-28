export default function Home() {
  return (
    <main style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",textAlign:"center"}}>
      <h1 style={{fontSize:"48px"}}>Clientoraa</h1>
      <p>We build websites that bring clients through WhatsApp</p>
      <a href="https://wa.me/212647620876" target="_blank" style={{
        marginTop:"20px",
        padding:"15px 30px",
        background:"#C9A84A",
        color:"#000",
        textDecoration:"none",
        borderRadius:"10px",
        fontWeight:"bold"
      }}>
        Chat on WhatsApp
      </a>
    </main>
  );
}
