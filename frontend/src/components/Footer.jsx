import classes from "./Footer.module.css";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <div className={classes.container}>
        <div className={classes.links}>
          <div className={classes.supportLinks}>
            <div>Terms and Conditions</div>
            <div>Privacy Policy</div>
            <div>FAQs</div>
          </div>
          <div className={classes.contact}>
            <div>Email: HelperMail@gmail.com</div>
            <div>Ph No: +91 9821738568</div>
            <div>Ph No: +91 8824738261</div>
          </div>
        </div>
        <div className={classes.socials}>
          <div>Follow Us:</div>
          <div className={classes.icons}>
            <FaFacebook />
            <FaInstagram />
            <FaXTwitter />
            <FaWhatsapp />
          </div>
        </div>
        <div className={classes.copyright}>Copyright &copy; 2025 by Crime Atlas India</div>
      </div>
    </>
  );
}

export default Footer;
