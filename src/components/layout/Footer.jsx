import { FaInstagram } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { RiTiktokFill } from "react-icons/ri";
import { FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <h4>Follow us</h4>
      <div>
        <button className="follow-icon" type="button" aria-label="Instagram">
          <FaInstagram />
        </button>

        <button className="follow-icon" type="button" aria-label="Facebook">
          <CiFacebook />
        </button>

        <button className="follow-icon" type="button" aria-label="TikTok">
          <RiTiktokFill />
        </button>

        <button className="follow-icon" type="button" aria-label="Pinterest">
          <FaPinterest />
        </button>
      </div>
    </footer>
  );
}
