/**
 * The 14 on-site legal/regulatory pages linked from the footer. Sourced from
 * Unicrore's compliance-drafted legal documents (effective 11 August 2026) —
 * do not edit the substance of these without compliance sign-off.
 */

export type PolicySection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  /** Highlighted callout box instead of plain body text (e.g. safety warnings). */
  callout?: boolean;
};

export type PolicyPage = {
  title: string;
  effectiveDate: string;
  sections: PolicySection[];
};

const EFFECTIVE_DATE = "11 August 2026";

export const POLICY_PAGES: Record<string, PolicyPage> = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By accessing or using the Unicrore platform, mobile application, or any related services (collectively, 'Services'), you agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use immediately.",
        ],
      },
      {
        heading: "2. Eligibility",
        paragraphs: [
          "You must be at least 18 years of age and a resident of India to use our Services. By using the platform, you represent and warrant that you meet these requirements.",
        ],
      },
      {
        heading: "3. Services Offered",
        paragraphs: [
          "Unicrore provides financial technology services including goal-based portfolio management, automated SIP/SWP execution, algorithmic trading strategies, and expert financial planning. All investment decisions are guided by our team and executed via registered broker partners.",
        ],
      },
      {
        heading: "4. User Obligations",
        list: [
          "Provide accurate and up-to-date personal and financial information.",
          "Keep your login credentials confidential and not share them with any third party.",
          "Not use the platform for any unlawful, fraudulent, or unauthorised purpose.",
          "Comply with all applicable laws, including SEBI regulations and income tax laws.",
        ],
      },
      {
        heading: "5. Investment Risk",
        paragraphs: [
          "Investments in securities markets are subject to market risks. Unicrore does not guarantee any returns. Past performance is not indicative of future results. Please read all scheme-related documents carefully before investing.",
        ],
      },
      {
        heading: "6. Fees and Charges",
        paragraphs: [
          "Unicrore charges a fee of 1% per transaction on every portfolio deployment and SIP installment, and ₹20 per lot on Strat 3 algo trades executed on pledged capital. All applicable taxes will be charged additionally.",
        ],
      },
      {
        heading: "7. Intellectual Property",
        paragraphs: [
          "All content, trademarks, logos, and software on this platform are the exclusive property of Unicrore. You may not reproduce, distribute, or use any content without prior written consent.",
        ],
      },
      {
        heading: "8. Limitation of Liability",
        paragraphs: [
          "Unicrore shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of the platform or any investment decisions made based on our services.",
        ],
      },
      {
        heading: "9. Amendments",
        paragraphs: [
          "Unicrore reserves the right to modify these Terms at any time. Continued use of the platform after any such changes constitutes your acceptance of the new Terms.",
        ],
      },
      {
        heading: "10. Governing Law",
        paragraphs: [
          "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Kochi, Kerala.",
        ],
      },
    ],
  },

  "policies-and-procedures": {
    title: "Policies & Procedures",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Know Your Customer (KYC) Policy",
        paragraphs: [
          "All users are required to complete KYC verification before accessing investment services. KYC is conducted in accordance with SEBI and PMLA guidelines. Required documents include PAN card, Aadhaar card, and a recent bank statement or cancelled cheque.",
        ],
      },
      {
        heading: "2. Account Opening Procedure",
        list: [
          "Download and register on the Unicrore app.",
          "Complete e-KYC verification through DigiLocker or video KYC.",
          "Link your bank account for seamless transactions.",
          "Complete risk profiling to determine suitable investment options.",
        ],
      },
      {
        heading: "3. Order Execution Policy",
        paragraphs: [
          "All investment orders are executed through registered broker partners. Orders are placed during market hours (9:15 AM to 3:30 PM IST) on NSE/BSE. Algo trades may be executed outside normal hours depending on the strategy.",
        ],
      },
      {
        heading: "4. Fund Transfer Policy",
        paragraphs: [
          "All fund transfers are processed through secure payment gateways. Withdrawal requests are typically processed within 2-3 working days. Funds are credited only to the bank account registered with your Unicrore account.",
        ],
      },
      {
        heading: "5. Data Protection Policy",
        paragraphs: [
          "Unicrore collects and processes personal data in accordance with applicable data protection laws. Your data is stored securely and is never sold to third parties. Please refer to our Privacy Policy for detailed information.",
        ],
      },
      {
        heading: "6. Conflict of Interest Policy",
        paragraphs: [
          "Unicrore ensures that all product recommendations are made in the best interest of the client. We disclose all commission structures and fee arrangements transparently. Our team does not receive any undisclosed incentives from product manufacturers.",
        ],
      },
      {
        heading: "7. Anti-Money Laundering (AML) Policy",
        paragraphs: [
          "Unicrore follows a strict AML policy in compliance with PMLA 2002 and SEBI guidelines. Suspicious transactions are reported to the Financial Intelligence Unit (FIU-IND). We reserve the right to freeze accounts suspected of money laundering activities.",
        ],
      },
    ],
  },

  "investor-grievance": {
    title: "Investor Grievance",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Grievance Redressal Mechanism",
        paragraphs: [
          "Unicrore is committed to resolving investor grievances promptly and fairly. We have a structured grievance redressal mechanism in place to address all complaints efficiently.",
        ],
      },
      {
        heading: "2. How to Lodge a Complaint",
        list: [
          "Email: support@unicrore.com",
          "Through the Unicrore app — Help & Support section",
          "In writing to our registered office at Kakkanad, Kochi, Kerala 682030",
        ],
      },
      {
        heading: "3. Acknowledgement",
        paragraphs: [
          "All complaints will be acknowledged within 24 hours of receipt. A unique complaint reference number will be assigned for tracking purposes.",
        ],
      },
      {
        heading: "4. Resolution Timeline",
        list: [
          "Level 1 (Customer Support): Within 3 working days",
          "Level 2 (Escalation to Compliance Team): Within 7 working days",
          "Level 3 (Senior Management Review): Within 15 working days",
        ],
      },
      {
        heading: "5. Escalation",
        paragraphs: [
          "If you are not satisfied with our resolution, you may escalate your complaint to SEBI SCORES (scores.sebi.gov.in) or the relevant stock exchange's investor grievance cell.",
        ],
      },
      {
        heading: "6. Designated Investor Relations Officer",
        paragraphs: [
          "Name: Christophal Raphel",
          "Designation: Co-Founder, Unicrore",
          "Email: support@unicrore.com",
          "Address: 9/483, Opposite Infopark, Smart City Short Road, Edachira, Kakkanad, Kochi, Kerala 682030",
        ],
      },
    ],
  },

  "privacy-policy": {
    title: "Privacy Policy",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Information We Collect",
        list: [
          "Personal identification information (Name, PAN, Aadhaar, Date of Birth)",
          "Contact information (Email, Phone, Address)",
          "Financial information (Bank account details, investment history)",
          "Device and usage data (IP address, browser type, app usage patterns)",
        ],
      },
      {
        heading: "2. How We Use Your Information",
        list: [
          "To provide and improve our financial services",
          "To complete KYC verification and regulatory compliance",
          "To send transaction alerts, portfolio updates, and notifications",
          "To detect and prevent fraud or unauthorised access",
          "To comply with legal and regulatory obligations",
        ],
      },
      {
        heading: "3. Data Sharing",
        paragraphs: [
          "We do not sell your personal data to third parties. We may share your data with regulated entities such as broker partners, mutual fund houses, and regulatory authorities as required by law.",
        ],
      },
      {
        heading: "4. Data Security",
        paragraphs: [
          "We implement industry-standard security measures including 256-bit SSL encryption, two-factor authentication, and regular security audits to protect your personal information.",
        ],
      },
      {
        heading: "5. Data Retention",
        paragraphs: [
          "We retain your personal data for as long as your account is active or as required by applicable laws and regulations. You may request deletion of your data subject to legal retention requirements.",
        ],
      },
      {
        heading: "6. Your Rights",
        list: [
          "Right to access your personal data",
          "Right to correct inaccurate information",
          "Right to withdraw consent for data processing",
          "Right to lodge a complaint with a supervisory authority",
        ],
      },
      {
        heading: "7. Cookies",
        paragraphs: [
          "We use cookies and similar tracking technologies to enhance your experience on our platform. You may disable cookies through your browser settings, though this may affect certain functionalities.",
        ],
      },
      {
        heading: "8. Contact for Privacy Concerns",
        paragraphs: [
          "For any privacy-related queries, contact us at support@unicrore.com.",
        ],
      },
    ],
  },

  disclosure: {
    title: "Disclosure",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Company Information",
        paragraphs: [
          "Unicrore is a FinTech company registered in India, offering technology-driven wealth management and investment services. Registered address: 9/483, Opposite Infopark, Smart City Short Road, Edachira, Kakkanad, Kochi, Kerala 682030.",
        ],
      },
      {
        heading: "2. Regulatory Status",
        paragraphs: [
          "Unicrore operates in compliance with applicable SEBI regulations. Investment execution is carried out through registered broker partners. Users are advised to verify the regulatory status of all entities before investing.",
        ],
      },
      {
        heading: "3. Fee Disclosure",
        list: [
          "Portfolio deployment and SIP: 1% per transaction",
          "Strat 3 Algo trades on pledged capital: ₹20 per lot",
          "Additional charges as applicable (GST, STT, exchange charges)",
        ],
      },
      {
        heading: "4. Conflict of Interest Disclosure",
        paragraphs: [
          "Unicrore may receive compensation from product partners for distribution services. All such arrangements are disclosed transparently. We ensure that product recommendations are made in the best interest of clients.",
        ],
      },
      {
        heading: "5. Risk Disclosure",
        paragraphs: [
          "Investments in securities are subject to market risks. Returns are not guaranteed. Please read the Risk Disclosure document separately for a detailed understanding of investment risks.",
        ],
      },
      {
        heading: "6. Technology Disclaimer",
        paragraphs: [
          "Our algorithmic trading strategies (Strat 3 Algo) are technology-based and operate on predefined rules. While designed to manage risk, no algorithm guarantees profits. Technical failures, connectivity issues, or market disruptions may affect performance.",
        ],
      },
    ],
  },

  "investor-charter": {
    title: "Investor Charter",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "Our Commitment to Investors",
        paragraphs: [
          "Unicrore is committed to maintaining the highest standards of service, transparency, and integrity in all our dealings with investors.",
        ],
      },
      {
        heading: "Rights of Investors",
        list: [
          "Right to receive clear, accurate, and timely information about products and services.",
          "Right to fair and transparent fee structures with no hidden charges.",
          "Right to have grievances addressed promptly and fairly.",
          "Right to access your investment portfolio and transaction history at all times.",
          "Right to withdraw investments as per applicable terms and market conditions.",
          "Right to be treated with respect and without discrimination.",
        ],
      },
      {
        heading: "Investor Responsibilities",
        list: [
          "Provide accurate and complete information during registration and KYC.",
          "Read and understand all product-related documents before investing.",
          "Report any unauthorised transactions or suspicious activity immediately.",
          "Keep contact and bank details updated on the platform.",
          "Stay informed about your investments and review portfolios periodically.",
        ],
      },
      {
        heading: "Our Service Standards",
        list: [
          "Account opening: Completed within 3-5 working days post KYC approval",
          "Grievance acknowledgement: Within 24 hours",
          "Grievance resolution: Within 15 working days",
          "Fund withdrawal: Within 2-3 working days",
          "Portfolio statement: Available on-demand through the app",
        ],
      },
    ],
  },

  "sebi-scores": {
    title: "SEBI SCORES",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "What is SEBI SCORES?",
        paragraphs: [
          "SEBI SCORES (Securities and Exchange Board of India Complaints Redress System) is an online platform launched by SEBI for investors to lodge their complaints against listed companies, brokers, mutual funds, and other market intermediaries. It facilitates online redressal of investor complaints.",
        ],
      },
      {
        heading: "How to File a Complaint on SEBI SCORES",
        list: [
          "Visit: https://scores.sebi.gov.in",
          "Register on the SCORES portal using your PAN.",
          "Lodge your complaint by selecting the relevant entity and category.",
          "Attach supporting documents as required.",
          "Track your complaint status online using the complaint reference number.",
        ],
      },
      {
        heading: "Important Points",
        list: [
          "Complaints must first be filed with Unicrore before escalating to SEBI SCORES.",
          "If not resolved within 30 days, you may escalate to SEBI SCORES.",
          "SCORES is available for complaints related to securities markets only.",
        ],
      },
      {
        heading: "Unicrore's SCORES Registration",
        paragraphs: [
          "Unicrore is registered on the SEBI SCORES platform. All complaints received through SCORES are addressed within the prescribed timelines set by SEBI.",
        ],
      },
      {
        heading: "Contact for SEBI SCORES Assistance",
        paragraphs: [
          "If you need assistance filing a complaint on SEBI SCORES, please contact us at support@unicrore.com and we will guide you through the process.",
        ],
      },
    ],
  },

  "investor-education": {
    title: "Investor Education",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Understanding Investments",
        paragraphs: [
          "Investing is the process of allocating money to assets with the expectation of generating returns over time. The key to successful investing is understanding the trade-off between risk and return — generally, higher potential returns come with higher risk.",
        ],
      },
      {
        heading: "2. Types of Asset Classes",
        list: [
          "Equity: Ownership in companies. High growth potential over long term. Subject to market volatility.",
          "Debt/Bonds: Fixed return instruments. Lower risk, capped returns.",
          "Gold: Traditional store of value. Good hedge against inflation.",
          "ETFs: Basket of securities tracking an index. Low cost, diversified exposure.",
        ],
      },
      {
        heading: "3. The Power of SIP",
        paragraphs: [
          "Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly. SIPs harness the power of rupee cost averaging and compounding, making them ideal for long-term wealth creation without timing the market.",
        ],
      },
      {
        heading: "4. Goal-Based Investing",
        paragraphs: [
          "The most effective way to invest is to align investments with specific financial goals — retirement, child's education, buying a home, or wealth creation. Each goal has a different time horizon and risk profile, requiring a tailored portfolio approach.",
        ],
      },
      {
        heading: "5. Understanding Risk",
        list: [
          "Market Risk: Risk of losses due to market movements.",
          "Liquidity Risk: Risk of not being able to exit an investment quickly.",
          "Inflation Risk: Risk that returns do not keep pace with inflation.",
          "Concentration Risk: Risk of over-exposure to a single asset or sector.",
        ],
      },
      {
        heading: "6. Key Investor Tips",
        list: [
          "Start early — time in the market beats timing the market.",
          "Diversify — don't put all your eggs in one basket.",
          "Stay invested — avoid panic selling during market downturns.",
          "Review periodically — rebalance your portfolio as goals evolve.",
          "Invest only what you can afford — never invest borrowed money.",
        ],
      },
    ],
  },

  "risk-disclosure": {
    title: "Risk Disclosure",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        paragraphs: [
          "This Risk Disclosure Document is prepared in accordance with SEBI guidelines. Please read this document carefully before investing.",
        ],
      },
      {
        heading: "1. General Investment Risks",
        paragraphs: [
          "All investments in securities markets are subject to market risks. The value of investments may go up or down based on various factors including market conditions, economic environment, regulatory changes, and company-specific events. Unicrore does not guarantee any returns.",
        ],
      },
      {
        heading: "2. Equity Risk",
        paragraphs: [
          "Investments in equities and equity-related instruments are subject to high volatility. The NAV of equity-based portfolios can fluctuate significantly on a daily basis. Investors may receive less than the amount invested.",
        ],
      },
      {
        heading: "3. Algorithmic Trading Risk (Strat 3 Algo)",
        list: [
          "The Strat 3 Algo operates on options selling strategies on pledged ETF capital.",
          "Maximum risk at any point is capped at approximately 4% of deployed capital.",
          "Technical failures, connectivity issues, or extreme market events may affect algo performance.",
          "Past performance of the algo does not guarantee future results.",
          "Options trading involves significant risk and may not be suitable for all investors.",
        ],
      },
      {
        heading: "4. Pledging Risk",
        paragraphs: [
          "When ETFs are pledged for margin, the broker applies a haircut (typically 10-20%). In the event of margin shortfall, positions may be liquidated. The pledged securities remain yours but cannot be sold until unpledged.",
        ],
      },
      {
        heading: "5. Liquidity Risk",
        paragraphs: [
          "Some investments may not be easily liquidated. Mutual fund redemptions are subject to exit loads and settlement timelines. ETFs can be sold during market hours subject to market liquidity.",
        ],
      },
      {
        heading: "6. Regulatory Risk",
        paragraphs: [
          "Changes in government policies, tax laws, or SEBI regulations may affect investment values and strategies. Unicrore will make best efforts to adapt to regulatory changes but cannot guarantee continuity of all services.",
        ],
      },
      {
        heading: "7. Technology Risk",
        paragraphs: [
          "Our services are dependent on technology infrastructure. System outages, cybersecurity incidents, or connectivity failures may temporarily disrupt access to the platform or delay order execution.",
        ],
      },
    ],
  },

  "account-closure": {
    title: "Account Closure",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Voluntary Account Closure",
        paragraphs: [
          "Investors may request account closure at any time by submitting a written request through the Unicrore app or via email to support@unicrore.com. All pending investments and SIPs must be settled before closure.",
        ],
      },
      {
        heading: "2. Pre-Closure Checklist",
        list: [
          "Cancel all active SIPs and SWPs.",
          "Unpledge all pledged securities.",
          "Exit or transfer all active positions.",
          "Ensure all pending withdrawals are completed.",
          "Settle any outstanding fees or dues.",
        ],
      },
      {
        heading: "3. Closure Process",
        list: [
          "Submit account closure request through the app or email.",
          "Our team will verify your identity and review your account status.",
          "A confirmation will be sent within 3 working days.",
          "Account will be deactivated within 7-10 working days post confirmation.",
        ],
      },
      {
        heading: "4. Data Retention Post Closure",
        paragraphs: [
          "As per regulatory requirements, we retain your account data and transaction records for a minimum of 5 years after account closure, even after deactivation.",
        ],
      },
      {
        heading: "5. Involuntary Account Closure",
        paragraphs: [
          "Unicrore reserves the right to suspend or close accounts in cases of: fraudulent activity, violation of Terms & Conditions, regulatory directions, or prolonged inactivity (as defined in the Inactive Account Policy).",
        ],
      },
      {
        heading: "6. Contact",
        paragraphs: [
          "For account closure requests or queries, contact: support@unicrore.com or write to us at our registered address.",
        ],
      },
    ],
  },

  "complaint-resolution": {
    title: "Complaint Resolution",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Our Commitment",
        paragraphs: [
          "Unicrore is committed to handling all complaints fairly, consistently, and promptly. We treat every complaint as an opportunity to improve our services.",
        ],
      },
      {
        heading: "2. Complaint Categories",
        list: [
          "Account-related issues (KYC, login, profile updates)",
          "Transaction disputes (failed payments, incorrect charges)",
          "Investment-related grievances (portfolio discrepancies, SIP issues)",
          "Algo trading issues (execution failures, P&L discrepancies)",
          "Technical issues (app crashes, data errors)",
        ],
      },
      {
        heading: "3. Complaint Filing Channels",
        list: [
          "Email: support@unicrore.com",
          "In-app Help & Support section",
          "Written complaint to registered office",
        ],
      },
      {
        heading: "4. Resolution Timelines",
        list: [
          "Acknowledgement: Within 24 hours",
          "Initial response: Within 3 working days",
          "Full resolution: Within 15 working days",
          "Complex cases: May extend up to 30 working days with prior intimation",
        ],
      },
      {
        heading: "5. Escalation Path",
        list: [
          "Level 1 — Customer Support Team",
          "Level 2 — Compliance & Operations Team",
          "Level 3 — Senior Management",
          "Level 4 — SEBI SCORES (scores.sebi.gov.in) for unresolved complaints",
        ],
        ordered: true,
      },
      {
        heading: "6. Compensation",
        paragraphs: [
          "Where applicable, Unicrore will provide appropriate compensation for losses directly caused by our errors or system failures, subject to investigation and verification.",
        ],
      },
    ],
  },

  "rights-and-obligations": {
    title: "Rights and Obligations",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "Rights of the Investor",
        list: [
          "To receive a copy of all documents related to your account and investments.",
          "To receive clear and accurate information about products, risks, and fees.",
          "To receive regular portfolio statements and transaction confirmations.",
          "To have all grievances addressed within prescribed timelines.",
          "To withdraw your investments as per applicable terms.",
          "To nominate a beneficiary for your investments.",
          "To have your personal data protected and used only for stated purposes.",
        ],
      },
      {
        heading: "Obligations of the Investor",
        list: [
          "Complete KYC verification and provide accurate documentation.",
          "Read and understand all scheme information documents before investing.",
          "Keep your contact details and bank account information updated.",
          "Report any unauthorised account access or suspicious activity immediately.",
          "Ensure sufficient funds are available for SIP installments.",
          "Comply with all applicable tax obligations on investment income and gains.",
          "Not use the platform for money laundering or any illegal activities.",
        ],
      },
      {
        heading: "Rights of Unicrore",
        list: [
          "To verify your identity and documents at any time.",
          "To suspend or close accounts for violations of terms.",
          "To modify fees, products, and services with due notice.",
          "To report suspicious transactions to regulatory authorities.",
        ],
      },
      {
        heading: "Obligations of Unicrore",
        list: [
          "Act in the best interest of investors at all times.",
          "Disclose all fees, charges, and conflicts of interest transparently.",
          "Maintain the security and confidentiality of investor data.",
          "Process transactions accurately and in a timely manner.",
          "Provide accurate portfolio reporting and performance data.",
        ],
      },
    ],
  },

  "inactive-account-policy": {
    title: "Inactive Account Policy",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "1. Definition of Inactive Account",
        paragraphs: [
          "An account is classified as inactive if there has been no login, transaction, or any other activity for a continuous period of 12 months. Accounts with only passive holdings (without active SIPs or trades) may also be reviewed under this policy.",
        ],
      },
      {
        heading: "2. Notification Process",
        list: [
          "At 6 months of inactivity: First notification via email and SMS.",
          "At 9 months of inactivity: Second notification and request to confirm account activity.",
          "At 12 months of inactivity: Final notice before account is marked inactive.",
        ],
      },
      {
        heading: "3. Impact of Inactive Status",
        list: [
          "Active SIPs and SWPs will be paused.",
          "Algo strategies will be suspended.",
          "Account access will be restricted to view-only mode.",
          "Existing holdings will be maintained safely.",
        ],
      },
      {
        heading: "4. Reactivation",
        paragraphs: [
          "To reactivate an inactive account, log in to the Unicrore app and complete the reactivation process. You may be required to complete a fresh KYC verification if your details are outdated.",
        ],
      },
      {
        heading: "5. Dormant Account",
        paragraphs: [
          "Accounts inactive for more than 24 months will be classified as dormant. Dormant account holdings will be maintained but all active services will be disabled until reactivation is completed.",
        ],
      },
      {
        heading: "6. Unclaimed Holdings",
        paragraphs: [
          "In case of prolonged inactivity beyond regulatory thresholds, unclaimed funds or securities may be transferred to the Investor Education and Protection Fund (IEPF) as per SEBI regulations. Investors may reclaim such funds through the IEPF authority.",
        ],
      },
    ],
  },

  "investor-dos-and-donts": {
    title: "Investor Do's and Don'ts",
    effectiveDate: EFFECTIVE_DATE,
    sections: [
      {
        heading: "Do's",
        list: [
          "Do complete your KYC with accurate and genuine documents.",
          "Do read all scheme information documents and disclosures before investing.",
          "Do invest based on your financial goals, time horizon, and risk appetite.",
          "Do diversify your investments across asset classes.",
          "Do review your portfolio periodically and rebalance as needed.",
          "Do keep your contact details, nominee information, and bank details updated.",
          "Do use strong, unique passwords for your Unicrore account.",
          "Do report any suspicious activity or unauthorised transactions immediately.",
          "Do consult our expert advisors for financial planning queries.",
          "Do keep records of all investment transactions for tax purposes.",
        ],
      },
      {
        heading: "Don'ts",
        list: [
          "Don't share your login credentials, OTPs, or passwords with anyone — including Unicrore staff.",
          "Don't invest money that you cannot afford to lose.",
          "Don't make investments based on rumours, tips, or unverified information.",
          "Don't invest borrowed money in equities or high-risk instruments.",
          "Don't ignore risk disclosures or scheme documents.",
          "Don't panic-sell during market downturns without consulting your advisor.",
          "Don't fall for fraudulent schemes promising guaranteed or unusually high returns.",
          "Don't provide false information during KYC or account registration.",
          "Don't use the platform for money laundering or any illegal financial activity.",
          "Don't ignore notifications about inactive accounts, SIP failures, or margin calls.",
        ],
      },
      {
        paragraphs: [
          "Important: Unicrore staff will never ask for your password, OTP, or bank credentials. If anyone claiming to be from Unicrore asks for such information, please report it immediately to support@unicrore.com.",
        ],
        callout: true,
      },
    ],
  },
};
