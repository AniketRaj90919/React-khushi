import { FaQuestionCircle, FaPhone } from "react-icons/fa";
function HelpSupportMain() {
  return (
    <main className="help-support-content">
      <div className="help-support-box">

        <h2 className="help-support-heading">
          Help &amp; Support
        </h2>

        <h3 className="help-section-title">
         <FaQuestionCircle className="help-icon" />
            Frequently Asked Questions
        </h3>

        <div className="faq-list">

          <div className="faq-item">
            <h4>How do I update my profile?</h4>
            <p>
              Click on "Profile Settings" in the sidebar to edit
              your personal information, address, and other details.
            </p>
          </div>

          <div className="faq-item">
            <h4>Is my data secure?</h4>
            <p>
              This is a demo application that stores data in your
              browser's localStorage. In a production app, data
              would be encrypted and stored securely on servers.
            </p>
          </div>

          <div className="faq-item">
            <h4>How do I change my password?</h4>
            <p>
              Go to "Security" in the sidebar, enter your current
              password, then set and confirm your new password.
            </p>
          </div>

        </div>

        <h3 className="contact-section-title">
         <FaPhone className="contact-icon" />
          Contact Support
        </h3>

        <p className="contact-description">
          This is a demonstration application for learning web
          development. In a real application, you would find contact
          information and support options here.
        </p>

      </div>
    </main>
  );
}

export default HelpSupportMain;
