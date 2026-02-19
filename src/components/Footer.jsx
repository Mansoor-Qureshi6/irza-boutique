function Footer() {
  return (
    <footer className="footer">
      <h3>Irza Boutique</h3>
      <p>Elegance in Every Stitch</p>

      <div className="footer-links">
        <p>Srinagar, J&K</p>
        <p>irzaboutique@gmail.com</p>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Irza Boutique
      </p>
    </footer>
  );
}

export default Footer;
