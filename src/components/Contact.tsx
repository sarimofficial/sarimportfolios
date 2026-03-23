import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:mrsarimofficial@gmail.com" className="contact-email" data-cursor="disable">
                mrsarimofficial@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            Governor Sindh Initiative For GenAi Web3 and Metaverse
            <p>Govt.Monotechnic Institute Malir Karachi
Diploma of Education, Computer Software Engineering</p>
Web Designing & Web Engineering | NAVTTC Aptech Metro Star Gate
            <h4>Phone</h4>
            <p>03120013034</p>
            <p>03482829569</p>
            
            <h4>WhatsApp 03120013034</h4>
            <p>
              <a href="https://wa.me/03120013034" target="_blank" data-cursor="disable">
                Chat on WhatsApp
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/sarimofficial"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/sarimofficial/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://x.com/mrsarimofficial"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/mrsarimofficial"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Muhammad Sarim</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
