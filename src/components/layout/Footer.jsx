export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-brand">Vapour</span>
          <p className="footer-copy">
            © {new Date().getFullYear()} Vapour. No accounts. No history.
          </p>
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/rohan1275"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
