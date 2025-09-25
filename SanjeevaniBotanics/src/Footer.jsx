import img1 from './assets/insta.png';
import img2 from './assets/facebook.png';
import img3 from './assets/whatsapp.png';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 Sanjeevani Botanics. All Rights Reserved.</p>
      <div className="socials">
        <a href="#"><img src={img1} alt='instagram'></img></a>
        <a href="#"><img src={img2} alt='facebook'></img></a>
        <a href="#"><img src={img3} alt='whatsapp'></img></a>
      </div>
    </footer>
  );
}
