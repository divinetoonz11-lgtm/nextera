import React from "react";
import "../App.css";

function PrivacyPolicyPage() {
  return (
    <div className="inner-page">

      {/* HERO SECTION */}
      <div className="inner-hero">

        <h1>Privacy Policy</h1>

        <p>
          Nextera Global is committed to protecting the privacy, security and
          digital rights of all users, visitors and ecosystem participants
          through secure data management and advanced digital protection
          standards.
        </p>

      </div>

      {/* CONTENT SECTION */}
      <div className="content-section">

        {/* INFORMATION COLLECTION */}
        <div className="content-card">

          <h2>Information Collection</h2>

          <p>
            Nextera Global may collect limited user information required for
            account access, communication, ecosystem participation and platform
            verification purposes.
          </p>

          <p>
            Information may include wallet addresses, contact details,
            transaction references, technical device information and platform
            interaction data.
          </p>

        </div>

        {/* DATA PROTECTION */}
        <div className="content-card">

          <h2>Data Protection</h2>

          <p>
            The platform uses advanced security infrastructure and digital
            protection systems to safeguard user information and ecosystem
            activity.
          </p>

          <p>
            Security systems may include encrypted communication, blockchain
            verification, access monitoring and secure digital authentication
            protocols.
          </p>

        </div>

        {/* BLOCKCHAIN DATA */}
        <div className="content-card">

          <h2>Blockchain Transparency</h2>

          <p>
            Blockchain transactions recorded on decentralized networks may be
            publicly visible and verifiable through blockchain explorers such as
            BscScan.
          </p>

          <p>
            Users acknowledge that decentralized blockchain transactions may not
            be fully private due to the transparent nature of blockchain
            technology.
          </p>

        </div>

        {/* WALLET SECURITY */}
        <div className="content-card">

          <h2>Wallet Security Responsibility</h2>

          <p>
            Users are fully responsible for the protection of their wallet
            credentials, private keys, recovery phrases and decentralized
            account access.
          </p>

          <p>
            Nextera Global is not responsible for losses caused by unauthorized
            wallet access, phishing attacks or third-party wallet compromise.
          </p>

        </div>

        {/* THIRD PARTY */}
        <div className="content-card">

          <h2>Third Party Sharing</h2>

          <p>
            Nextera Global does not sell personal information to third parties
            for commercial marketing purposes.
          </p>

          <p>
            Limited information may only be shared when required for legal
            compliance, fraud prevention, technical operations or regulatory
            obligations.
          </p>

        </div>

        {/* COOKIES */}
        <div className="content-card">

          <h2>Cookies & Analytics</h2>

          <p>
            The platform may use cookies, analytics systems and technical
            tracking tools to improve website performance, user experience and
            ecosystem functionality.
          </p>

          <p>
            Users may disable cookies through browser settings, although certain
            features may not function properly after restriction.
          </p>

        </div>

        {/* AI SYSTEMS */}
        <div className="content-card">

          <h2>AI Powered Systems</h2>

          <p>
            Artificial Intelligence technologies may be used to improve
            automation, platform security, analytics and ecosystem performance.
          </p>

          <p>
            AI systems are designed to optimize operational efficiency while
            maintaining user privacy and digital protection standards.
          </p>

        </div>

        {/* GLOBAL ACCESS */}
        <div className="content-card">

          <h2>International Operations</h2>

          <p>
            Nextera Global operates as an international digital ecosystem and
            user data may be processed across multiple jurisdictions depending
            on platform operations and technical infrastructure.
          </p>

          <p>
            By using the platform, users consent to international data handling
            and ecosystem participation policies.
          </p>

        </div>

        {/* POLICY UPDATES */}
        <div className="content-card">

          <h2>Policy Updates</h2>

          <p>
            Nextera Global reserves the right to modify or update this Privacy
            Policy at any time without prior notice to maintain compliance,
            ecosystem security and operational improvements.
          </p>

          <p>
            Continued use of the platform after updates constitutes acceptance
            of revised policy terms and conditions.
          </p>

        </div>

        {/* CONTACT */}
        <div className="content-card">

          <h2>Contact & Support</h2>

          <p>
            Users may contact Nextera Global support for privacy-related
            questions, account concerns or digital security inquiries.
          </p>

          <p>
            Official Support Email:
            <br />
            support@nexteraglobal.co.in
          </p>

        </div>

      </div>

    </div>
  );
}

export default PrivacyPolicyPage;