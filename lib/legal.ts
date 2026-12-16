/**
 * Legal policies for OrbitApps Technologies LLP and the Lookzon app.
 * Rendered at /privacy-policy, /terms-of-service, /refund-policy, /shipping-policy and /contact-us.
 * Keep in sync with lookzon/lib/legal/legal_content.dart.
 */

export type PolicySection = { h: string; p?: readonly string[]; b?: readonly string[] };
export type Policy = { slug: string; title: string; short: string; intro: string; sections: readonly PolicySection[] };

export const LEGAL_UPDATED = "16 December 2026";

export const POLICIES: readonly Policy[] = [
  {
    "slug": "privacy-policy",
    "title": "Privacy Policy",
    "short": "How we collect, use, share and protect your personal data.",
    "intro": "This Privacy Policy explains how ORBITAPPS TECHNOLOGIES LLP (\"OrbitApps\", \"we\", \"us\" or \"our\") collects, uses, shares and protects personal data when you use our website www.orbitappstechnologiesllp.com and our mobile application Lookzon (together, the \"Services\"). By using the Services, you agree to the practices described in this policy. We process personal data in line with the Information Technology Act, 2000, the rules made under it, and the Digital Personal Data Protection Act, 2023, as applicable.",
    "sections": [
      {
        "h": "1. Information we collect",
        "p": [
          "We collect only the information we need to provide and improve the Services."
        ],
        "b": [
          "Account information: your name, mobile number, email address and, if you choose Google Sign-In, your basic Google profile.",
          "Location information: precise location (GPS), including location in the background when you enable live location sharing, safe zones, route history or crash detection. Location is the core of Lookzon and is shared only with the family or group members you choose.",
          "Device and sensor information: device model, operating system, app version, battery level, network status and motion-sensor readings used to detect a possible crash or fall.",
          "Audio: if you turn on the voice assistant, the microphone listens for the wake word on your device. Voice commands may be processed to carry out your request. We do not record or store conversations in the background.",
          "Content you share: messages, SOS alerts, zone names and other content you create or send to your group in the app.",
          "Payment information: subscription status, transaction ID, amount and UPI AutoPay mandate status. Your card, bank account or UPI PIN details are handled by our payment gateway partners and are never stored by us.",
          "Usage information: app events, screens visited, crash logs and similar diagnostic data, used to keep the app reliable and to improve it.",
          "Communications: information you send us when you contact support or apply for a job."
        ]
      },
      {
        "h": "2. How we use your information",
        "b": [
          "To create and manage your account and verify your identity.",
          "To show your live location, route history and safe-zone alerts to members of your group.",
          "To detect possible crashes and send SOS alerts to the people you have chosen.",
          "To process subscriptions, trials, renewals and refunds.",
          "To send service notifications, such as zone alerts, low-battery alerts, payment reminders and important updates.",
          "To provide customer support and respond to your requests.",
          "To analyse usage, fix bugs, prevent fraud and misuse, and improve our products.",
          "To comply with legal obligations and enforce our Terms of Service."
        ]
      },
      {
        "h": "3. How we share your information",
        "p": [
          "We do not sell your personal data. We share it only in the following cases:"
        ],
        "b": [
          "With members of your group: your location, battery status, alerts and messages are visible to the people you have added or joined.",
          "With service providers who help us run the Services, under confidentiality obligations. These include cloud hosting and databases (such as Google Firebase and Supabase), maps (Google Maps), analytics and app performance (such as Firebase Analytics, Mixpanel and Meta App Events), push notifications, and payment gateways (Cashfree Payments).",
          "With law enforcement or government authorities when required by law, court order or a valid legal process, or when needed to protect someone's life or safety.",
          "With a successor entity in case of a merger, acquisition or sale of assets, subject to this policy."
        ]
      },
      {
        "h": "4. Permissions we ask for",
        "b": [
          "Location (including \"Allow all the time\"): to share live location and trigger safe-zone and crash alerts even when the app is closed.",
          "Notifications: to deliver alerts, SOS and reminders.",
          "Microphone: only if you enable the voice assistant.",
          "Display over other apps and battery optimisation exceptions: to keep emergency alerts and background location working reliably."
        ],
        "p": [
          "You can turn any permission off at any time in your phone settings. Some features will stop working without the permission they need."
        ]
      },
      {
        "h": "5. Data storage and security",
        "p": [
          "Your data is stored on secure cloud servers. We use encryption in transit (HTTPS/TLS), access controls and other reasonable security practices to protect your data. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
          "Some of our service providers may store or process data outside India. When this happens, we take reasonable steps to make sure your data stays protected as described in this policy."
        ]
      },
      {
        "h": "6. Data retention",
        "p": [
          "We keep your personal data for as long as your account is active or as needed to provide the Services. Location history is kept only for the period shown in the app. After you delete your account, we delete or anonymise your personal data within 30 days. Some records, such as payment and tax records, are kept longer where the law requires it."
        ]
      },
      {
        "h": "7. Your rights and choices",
        "b": [
          "Access and correction: you can view and update your profile in the app, or ask us for a copy of your data.",
          "Deletion: you can ask us to delete your account and personal data by writing to support@orbitappstechnologiesllp.com from your registered email, or with your registered mobile number.",
          "Withdraw consent: you can stop location sharing, leave a group, or turn off permissions at any time.",
          "Grievances: you can raise a complaint with our Grievance Officer (see below)."
        ]
      },
      {
        "h": "8. Children",
        "p": [
          "The Services are meant for users aged 18 and above. A parent or legal guardian may add a child as a member of their family group and is responsible for that child's use of the app and for giving consent on the child's behalf. We do not knowingly collect a child's personal data without a parent's or guardian's consent. If you believe we have done so, please contact us and we will delete it."
        ]
      },
      {
        "h": "9. Cookies on our website",
        "p": [
          "Our website may use essential cookies and similar technologies to work properly and to understand how visitors use it. You can block or delete cookies in your browser settings."
        ]
      },
      {
        "h": "10. Changes to this policy",
        "p": [
          "We may update this Privacy Policy from time to time. We will post the updated version on this page with a new \"Last updated\" date and, for important changes, notify you in the app. Continuing to use the Services after an update means you accept the updated policy."
        ]
      },
      {
        "h": "11. Grievance Officer and contact",
        "p": [
          "If you have any question, concern or complaint about your personal data, contact our Grievance Officer at:",
          "Grievance Officer, ORBITAPPS TECHNOLOGIES LLP\nASPIRE COWORKS, No. 472/7, Balaji Arcade, 2nd & 3rd Floor, A.V.S. Compound, 20th L Cross Road, AVS Layout, Ejipura, Koramangala 4th Block, Bengaluru, Karnataka 560095\nEmail: support@orbitappstechnologiesllp.com",
          "We will acknowledge your complaint within 48 hours and try to resolve it within 15 days."
        ]
      }
    ]
  },
  {
    "slug": "terms-of-service",
    "title": "Terms of Service",
    "short": "The rules for using our website and the Lookzon app.",
    "intro": "These Terms of Service (\"Terms\") are an agreement between you and ORBITAPPS TECHNOLOGIES LLP, a limited liability partnership registered in Karnataka, India (GSTIN 29AAKFO4354K1ZQ) (\"OrbitApps\", \"we\", \"us\"). They govern your use of our website www.orbitappstechnologiesllp.com and the Lookzon mobile application (the \"Services\"). By creating an account, starting a trial or using the Services, you agree to these Terms. If you do not agree, please do not use the Services.",
    "sections": [
      {
        "h": "1. Eligibility",
        "p": [
          "You must be at least 18 years old and able to enter into a binding contract under Indian law to create an account. A parent or legal guardian may add a minor to their family group and is responsible for the minor's use of the Services."
        ]
      },
      {
        "h": "2. Your account",
        "b": [
          "You must give accurate information, including a valid mobile number, and keep it up to date.",
          "You are responsible for keeping your phone and login secure and for all activity on your account.",
          "Tell us right away at support@orbitappstechnologiesllp.com if you suspect unauthorised use of your account."
        ]
      },
      {
        "h": "3. The Lookzon service",
        "p": [
          "Lookzon is a family safety app that lets members of a group share live location, set safe zones, view route history, receive alerts, use crash detection and send SOS alerts. Features may change, be added or be removed over time."
        ]
      },
      {
        "h": "4. Consent for location sharing",
        "p": [
          "Lookzon is built for people who agree to share their location with each other. You agree to add only people who know about it and have agreed to share their location with you, or minors for whom you are the parent or legal guardian. You must not use Lookzon to track, monitor, stalk or harass anyone without their knowledge and consent. Doing so is a serious breach of these Terms and may be illegal."
        ]
      },
      {
        "h": "5. Emergency features are not an emergency service",
        "p": [
          "Crash detection, SOS and alerts depend on your phone, its sensors, battery, GPS signal, internet connection and permissions. They may be delayed, inaccurate or fail to work. Lookzon is not a replacement for police, ambulance, fire or other emergency services. In an emergency, always call 112 or your local emergency number."
        ]
      },
      {
        "h": "6. Subscriptions, trials and payments",
        "b": [
          "Some features need a paid subscription. Prices are shown in the app before you pay and include applicable taxes unless stated otherwise.",
          "Trial: we may offer a paid trial (currently ₹5 for 48 hours). Unless you cancel before the trial ends, your subscription renews automatically at the regular price (currently ₹990 per month).",
          "Auto-renewal: subscriptions are billed through UPI AutoPay or other recurring payment methods you authorise, and they renew each billing period until you cancel.",
          "Your bank or UPI app will notify you before each recurring charge, in line with RBI rules on recurring payments.",
          "Failed payments: if a renewal payment fails, we may retry it, or charge a smaller amount for a shorter period to keep your access active, as shown in the app.",
          "All payments are non-refundable once charged, except as described in our Refund & Cancellation Policy. You can cancel anytime.",
          "Payments are processed by third-party payment gateways. Their terms also apply to your payment."
        ]
      },
      {
        "h": "7. Acceptable use",
        "p": [
          "You agree not to:"
        ],
        "b": [
          "use the Services for any unlawful, harmful, fraudulent or abusive purpose;",
          "track or monitor any person without their consent;",
          "upload or send content that is obscene, defamatory, hateful, threatening or that violates anyone's rights;",
          "copy, modify, reverse engineer, decompile or resell any part of the Services;",
          "try to gain unauthorised access to our systems or other users' accounts, or disrupt the Services;",
          "create fake accounts or give false information."
        ]
      },
      {
        "h": "8. Intellectual property",
        "p": [
          "The Services, including the Lookzon and OrbitApps names, logos, designs, software and content, belong to ORBITAPPS TECHNOLOGIES LLP or its licensors and are protected by law. We give you a limited, personal, non-exclusive, non-transferable and revocable licence to use the app for its intended purpose. You keep ownership of the content you create, and you allow us to use it only as needed to run the Services."
        ]
      },
      {
        "h": "9. Third-party services",
        "p": [
          "The Services use third-party services such as maps, sign-in, notifications and payment gateways. We are not responsible for the availability, content or practices of those third parties."
        ]
      },
      {
        "h": "10. Suspension and termination",
        "p": [
          "You can stop using the Services and delete your account at any time. We may suspend or terminate your account, with or without notice, if you breach these Terms, misuse the Services, or if required by law. Sections that by their nature should survive termination (such as payment obligations, disclaimers and limitation of liability) will survive."
        ]
      },
      {
        "h": "11. Disclaimers",
        "p": [
          "The Services are provided on an \"as is\" and \"as available\" basis. To the extent permitted by law, we make no warranty that the Services will be uninterrupted, error-free or completely accurate, including location accuracy, alert timing and crash detection."
        ]
      },
      {
        "h": "12. Limitation of liability",
        "p": [
          "To the maximum extent permitted by law, OrbitApps will not be liable for any indirect, incidental, special or consequential loss, or for any loss arising from delayed, inaccurate or failed location data, alerts or SOS messages. Our total liability for any claim relating to the Services will not exceed the amount you paid us in the three months before the claim."
        ]
      },
      {
        "h": "13. Indemnity",
        "p": [
          "You agree to indemnify and hold OrbitApps harmless from any claims, losses or expenses arising from your breach of these Terms, your misuse of the Services, or your violation of any law or anyone's rights."
        ]
      },
      {
        "h": "14. Governing law and disputes",
        "p": [
          "These Terms are governed by the laws of India. Subject to applicable law, the courts at Bengaluru, Karnataka will have exclusive jurisdiction over any dispute arising from these Terms or the Services. Before going to court, please contact us so we can try to resolve the issue informally."
        ]
      },
      {
        "h": "15. Changes to these Terms",
        "p": [
          "We may update these Terms from time to time. We will post the updated Terms on this page with a new \"Last updated\" date and, for important changes, notify you in the app. Continuing to use the Services after an update means you accept the updated Terms."
        ]
      },
      {
        "h": "16. Contact",
        "p": [
          "ORBITAPPS TECHNOLOGIES LLP\nASPIRE COWORKS, No. 472/7, Balaji Arcade, 2nd & 3rd Floor, A.V.S. Compound, 20th L Cross Road, AVS Layout, Ejipura, Koramangala 4th Block, Bengaluru, Karnataka 560095\nEmail: support@orbitappstechnologiesllp.com"
        ]
      }
    ]
  },
  {
    "slug": "refund-policy",
    "title": "Refund & Cancellation Policy",
    "short": "How to cancel your subscription and when refunds apply.",
    "intro": "Please read this before you start your trial. This policy applies to paid trials and subscriptions for the Lookzon app, offered by ORBITAPPS TECHNOLOGIES LLP. By subscribing to Lookzon, you agree that payments are non-refundable, except as explained below.",
    "sections": [
      {
        "h": "1. ₹5 trial",
        "p": [
          "The ₹5 trial gives you full access to Lookzon for 48 hours. The trial fee is non-refundable."
        ]
      },
      {
        "h": "2. Automatic renewal",
        "p": [
          "Unless you cancel before the 48-hour trial ends, your subscription renews automatically at ₹990 per month, charged through Cashfree using UPI AutoPay or your card. It keeps renewing every month until you cancel. Your bank or UPI app will notify you before each recurring charge, in line with RBI rules on recurring payments.",
          "If a renewal payment fails, we may retry it, or charge a smaller amount for a shorter period to keep your access active, as shown in the app."
        ]
      },
      {
        "h": "3. No refunds",
        "p": [
          "All payments are final. Once the trial fee or a monthly charge has been deducted, it will not be refunded. This includes partly used months, unused time, a change of mind, or forgetting to cancel before the renewal date."
        ]
      },
      {
        "h": "4. Exceptions",
        "p": [
          "We will reverse a charge only where it was our error or where the law requires it, for example:"
        ],
        "b": [
          "you were charged twice for the same period;",
          "you were charged after you had already cancelled;",
          "money was deducted but your subscription was never activated and we could not fix it."
        ]
      },
      {
        "h": "5. How to report a wrong charge",
        "p": [
          "Email support@orbitappstechnologiesllp.com within 7 days of the deduction. Include your registered mobile number, the date and amount, and the transaction or UTR ID. We will investigate and reply within 3 working days. Approved reversals are sent back to the original payment method within 5 to 7 working days; your bank may take a few extra days to show it."
        ]
      },
      {
        "h": "6. How to cancel",
        "b": [
          "UPI AutoPay: open your UPI app (such as Google Pay, PhonePe or Paytm), go to AutoPay or Mandates, select Lookzon and cancel the mandate.",
          "Bank or card: cancel the Lookzon mandate with your bank.",
          "Email: write to support@orbitappstechnologiesllp.com from the phone number or email linked to your account, and we will cancel future charges."
        ],
        "p": [
          "Cancelling stops all future charges. Your access continues until the end of the period you have already paid for, and no refund is issued for that period. To avoid the next charge, cancel at least 24 hours before your trial or billing period ends."
        ]
      },
      {
        "h": "7. Failed or pending payments",
        "p": [
          "If money was deducted but the payment shows as failed or pending, it is usually reversed automatically by your bank or Cashfree within 5 to 7 working days. If it is not, contact us with the transaction details."
        ]
      },
      {
        "h": "8. Contact",
        "p": [
          "For billing questions, write to support@orbitappstechnologiesllp.com. Lookzon is a product of ORBITAPPS TECHNOLOGIES LLP (www.orbitappstechnologiesllp.com), Bengaluru, India."
        ]
      }
    ]
  },
  {
    "slug": "shipping-policy",
    "title": "Shipping & Delivery Policy",
    "short": "How our digital service is delivered after payment.",
    "intro": "ORBITAPPS TECHNOLOGIES LLP sells only digital services, mainly subscriptions to the Lookzon app. We do not sell or ship any physical goods.",
    "sections": [
      {
        "h": "1. Delivery of service",
        "p": [
          "There is no physical shipping. Your subscription or trial is delivered digitally and is activated in the Lookzon app on the mobile number or account used for the purchase, usually right after the payment succeeds."
        ]
      },
      {
        "h": "2. Delivery time",
        "p": [
          "Activation is usually instant. In rare cases, such as delays at the bank or payment gateway, it may take up to 24 hours. Restart the app or use the \"Restore\" option on the premium screen if your plan does not show as active."
        ]
      },
      {
        "h": "3. Service area",
        "p": [
          "Our services are offered to users in India."
        ]
      },
      {
        "h": "4. Activation problems",
        "p": [
          "If your subscription is not active within 24 hours of a successful payment, email support@orbitappstechnologiesllp.com with your registered mobile number and transaction ID. We will activate it or refund the amount as described in our Refund & Cancellation Policy."
        ]
      }
    ]
  },
  {
    "slug": "contact-us",
    "title": "Contact Us",
    "short": "Company details and how to reach us.",
    "intro": "We are happy to help with questions about Lookzon, your subscription, payments, privacy or anything else.",
    "sections": [
      {
        "h": "Company",
        "p": [
          "ORBITAPPS TECHNOLOGIES LLP\nGSTIN: 29AAKFO4354K1ZQ\nRegistered in Karnataka, India"
        ]
      },
      {
        "h": "Address",
        "p": [
          "ASPIRE COWORKS, No. 472/7, Balaji Arcade\n2nd & 3rd Floor, A.V.S. Compound, 20th L Cross Road\nAVS Layout, Ejipura, Koramangala 4th Block\nBengaluru, Karnataka 560095"
        ]
      },
      {
        "h": "Email",
        "p": [
          "Support, billing, privacy and grievances: support@orbitappstechnologiesllp.com",
          "We usually reply within 48 hours on working days (Monday to Saturday)."
        ]
      }
    ]
  }
];

export function getPolicy(slug: string): Policy {
  const p = POLICIES.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown policy: ${slug}`);
  return p;
}
