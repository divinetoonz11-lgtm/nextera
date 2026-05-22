import React from "react";
import "../App.css";

function RefundPolicyPage() {
  return (
    <div className="inner-page">

      {/* HERO SECTION */}
      <div className="inner-hero">

        <h1>Non-Refundable Policy</h1>

        <p>
          Nextera Global operates under a strict non-refundable digital
          ecosystem policy for all platform services, staking participation,
          blockchain transactions and ecosystem activations.
        </p>

      </div>

      {/* CONTENT SECTION */}
      <div className="content-section">

        {/* NON REFUNDABLE */}
        <div className="content-card">

          <h2>Strict Non-Refundable Policy</h2>

          <p>
            All payments, activations, staking participation, digital plans,
            blockchain transactions and ecosystem services provided by Nextera
            Global are strictly non-refundable under any circumstances.
          </p>

          <p>
            Once a transaction has been successfully completed and confirmed on
            the blockchain network, no refund, reversal, cancellation or chargeback
            request shall be accepted.
          </p>

        </div>

        {/* STAKING */}
        <div className="content-card">

          <h2>Staking & Plan Participation</h2>

          <p>
            Users participate in staking programs, digital plans and ecosystem
            services voluntarily based on the selected participation structure
            and platform terms.
          </p>

          <p>
            All payouts, rewards or ecosystem distributions are subject to the
            specific staking plan, smart contract structure and platform rules.
          </p>

        </div>

        {/* BLOCKCHAIN */}
        <div className="content-card">

          <h2>Blockchain Transaction Finality</h2>

          <p>
            Blockchain transactions are decentralized and irreversible in nature.
            Nextera Global has no technical ability to reverse completed
            blockchain transfers after confirmation.
          </p>

          <p>
            Users are fully responsible for verifying wallet addresses, network
            selection and transaction details before making payments.
          </p>

        </div>

        {/* USER RESPONSIBILITY */}
        <div className="content-card">

          <h2>User Responsibility</h2>

          <p>
            Users are solely responsible for understanding platform services,
            staking structures, ecosystem participation and blockchain risks
            before engaging with Nextera Global.
          </p>

          <p>
            Participation in the ecosystem indicates full acceptance of all
            platform policies, compliance standards and non-refundable terms.
          </p>

        </div>

        {/* NO CHARGEBACK */}
        <div className="content-card">

          <h2>No Chargeback Policy</h2>

          <p>
            Users agree not to initiate unauthorized disputes, payment reversals,
            chargebacks or fraudulent refund claims after successful platform
            participation or blockchain confirmation.
          </p>

          <p>
            Any attempt to abuse payment systems, exploit refund mechanisms or
            damage ecosystem operations may result in permanent account
            suspension and legal action.
          </p>

        </div>

        {/* PAYOUT */}
        <div className="content-card">

          <h2>Payout Structure</h2>

          <p>
            Ecosystem rewards, staking returns and platform distributions are
            governed exclusively by the active plan structure and platform
            conditions at the time of participation.
          </p>

          <p>
            Nextera Global reserves the right to update payout structures,
            platform models or ecosystem utilities for operational and technical
            improvements.
          </p>

        </div>

        {/* DISPUTE */}
        <div className="content-card">

          <h2>Dispute Resolution</h2>

          <p>
            Any dispute, legal matter, claim or disagreement arising from the
            use of Nextera Global platform or ecosystem services shall fall
            exclusively under the jurisdiction of the United Kingdom courts.
          </p>

          <p>
            Users agree that all disputes shall be governed and interpreted
            according to applicable laws and regulations of the United Kingdom.
          </p>

        </div>

        {/* FINAL */}
        <div className="content-card">

          <h2>Final Acceptance</h2>

          <p>
            By accessing, participating or making payments within Nextera
            Global ecosystem, users confirm that they have read, understood and
            fully accepted this strict non-refundable policy and all related
            platform terms.
          </p>

          <p>
            Nextera Global reserves the right to modify policies, staking
            structures, platform rules or ecosystem conditions at any time
            without prior notice.
          </p>

        </div>

      </div>

    </div>
  );
}

export default RefundPolicyPage;