// Source text: https://design.transformeros.in/login → "Terms & design disclaimer" dialog.
export const LEGAL_VERSION = "Version 2026-11.2 · effective 6 November 2026";

export const LEGAL_LEAD =
  "CALCULATED DESIGN — NOT A GUARANTEE OF PERFORMANCE. Every value on this document is an engineering estimate computed by software from the inputs entered. It must be reviewed, verified and approved by a qualified transformer engineer of the user's organisation before it is quoted, manufactured, tested or certified. TransformerOS gives no warranty and accepts no liability for any transformer built from it.";

export const LEGAL_SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    "title": "1. Agreement and who it binds",
    "paragraphs": [
      "These Terms of Use and Design Disclaimer (the \"Terms\") are a binding agreement between TRANSFORMEROS TECHNOLOGIES (OPC) PRIVATE LIMITED, a company incorporated in India (\"TransformerOS\", \"we\", \"us\") and the person or organisation that registers for or uses the TransformerOS software and services (the \"Customer\", \"you\"). Ticking the acceptance box, signing in, or using the service is acceptance of these Terms under section 10A of the Information Technology Act 2000.",
      "If you register on behalf of a company, firm or other organisation, you confirm that you are authorised to bind it, and \"you\" includes that organisation and every user it invites. An individual account is a commercial account for professional engineering use; the service is not offered to consumers for personal, family or household purposes.",
      "These Terms, the Privacy Policy and the Refund and Cancellation Policy together are the entire agreement and replace every earlier discussion, proposal or representation. A purchase order or other document you issue does not change them."
    ]
  },
  {
    "title": "2. What TransformerOS is — and is not",
    "paragraphs": [
      "TransformerOS is calculation, optimisation and documentation software. It computes transformer designs from the specification, guaranteed values, material data and rates that YOU enter, using published standards (IS 1180, IS 2026, IEC 60076) and our calculation chain, and it produces reports, technical particulars, bills of material and drawings from those computations.",
      "TransformerOS is a tool for qualified transformer engineers. It is NOT an engineering consultancy, NOT a design service, NOT a certification body and NOT professional advice. No engineer-client, consultant-client or fiduciary relationship arises from your use of it. We never review, check or approve your designs; the \"Approve\" action in the software is your organisation's own approval, recorded for you.",
      "The software does not replace, and you must not treat it as replacing, engineering judgement, design review, prototype or type tests, routine tests, factory acceptance tests, the requirements of the applicable standard, or any finalising required by your customer, utility, certifying body or regulator."
    ]
  },
  {
    "title": "3. Your engineering responsibility",
    "paragraphs": [
      "You are solely and entirely responsible for every design, report, drawing, bill of material, cost estimate and technical particular produced with the software, and for every transformer quoted, manufactured, tested, supplied or certified on the basis of them.",
      "Before any such use you must have every design independently reviewed and verified by a qualified transformer engineer of your organisation who checks, at minimum: the inputs and guaranteed values; the materials, grades, tolerances and workshop practices actually available to you; the requirements of the applicable standard and of your customer; and the calculated results against your own experience, test data and engineering methods.",
      "The accuracy of every result depends on the accuracy, completeness and suitability of what you enter and select. Material properties, loss curves, rates and default values in the software are published or typical data that may differ from the materials you buy. You must confirm them."
    ]
  },
  {
    "title": "4. No warranty — the software is provided as is",
    "paragraphs": [
      "THE SOFTWARE, EVERY CALCULATION, RESULT, OPTIMISATION, RECOMMENDATION, REPORT, DRAWING, BILL OF MATERIAL, COST, TECHNICAL PARTICULAR AND ALL OTHER OUTPUT ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE\", WITHOUT WARRANTY OF ANY KIND, EXPRESS, IMPLIED OR STATUTORY.",
      "To the fullest extent permitted by law we disclaim every warranty and condition, including merchantability, satisfactory quality, fitness for a particular purpose, accuracy, completeness, non-infringement, and any warranty arising from course of dealing or usage of trade.",
      "We do not warrant or represent that: any transformer built from a design will meet the calculated values, the guaranteed values you entered, any standard, any tender or contract requirement, or any test; that the software is error-free, uninterrupted or secure; that results will be the same as those of any other method, software or laboratory; or that any optimiser recommendation is the cheapest, best or a compliant design.",
      "No oral or written information, advice or support given by us or our staff creates a warranty or extends these Terms."
    ]
  },
  {
    "title": "5. Limitation of liability",
    "paragraphs": [
      "TO THE FULLEST EXTENT PERMITTED BY LAW, WE, OUR DIRECTORS, EMPLOYEES, CONTRACTORS AND SUPPLIERS ARE NOT LIABLE TO YOU OR ANY THIRD PARTY FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE LOSS OR DAMAGE, NOR FOR ANY LOSS OF PROFIT, REVENUE, BUSINESS, CONTRACT, TENDER, GOODWILL, DATA OR ANTICIPATED SAVINGS, NOR FOR ANY COST OF REWORK, SCRAP, RETEST, REDESIGN, RECALL, REPLACEMENT, LIQUIDATED DAMAGES, PENALTY, FINE, THIRD-PARTY CLAIM, PERSONAL INJURY OR PROPERTY DAMAGE ARISING FROM OR CONNECTED WITH THE SOFTWARE, ITS OUTPUT, OR ANY TRANSFORMER DESIGNED, QUOTED, MANUFACTURED, TESTED OR SUPPLIED USING IT — HOWEVER CAUSED, WHETHER IN CONTRACT, TORT (INCLUDING NEGLIGENCE), BREACH OF STATUTORY DUTY, MISREPRESENTATION OR OTHERWISE, AND EVEN IF WE WERE ADVISED OF THE POSSIBILITY OF SUCH LOSS.",
      "OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS IN ANY TWELVE-MONTH PERIOD IS LIMITED TO THE PLAN FEES YOU ACTUALLY PAID US FOR THE SERVICE IN THE TWELVE MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM, OR ₹10,000 (TEN THOUSAND INDIAN RUPEES), WHICHEVER IS GREATER. Credits, credit packs and trial use are not fees for this purpose.",
      "Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law, including for fraud, fraudulent misrepresentation, gross negligence or wilful misconduct. The limitations in this section are an essential basis of the bargain: the fees reflect the allocation of risk in which you, as the engineer and manufacturer, control and answer for the design.",
      "Please tell us in writing promptly about any claim against us, so that we can investigate it. Claims are subject to the limitation periods under the Limitation Act 1963."
    ]
  },
  {
    "title": "6. Indemnity",
    "paragraphs": [
      "You will defend, indemnify and hold harmless us, our directors, employees, contractors and suppliers from and against every claim, demand, proceeding, loss, damage, liability, cost and expense (including reasonable legal fees) arising from or connected with: (a) any transformer or product designed, quoted, manufactured, tested, supplied or certified using the software or its output; (b) any design, report, drawing, bill of material or particular you produce, finalise, share or deliver to anyone; (c) your inputs, data, materials or choice of standard; (d) any breach of these Terms or of law by you or your users; or (e) any claim by your customer, a utility, a certifying body, a regulator or any third party relating to the above."
    ]
  },
  {
    "title": "7. Credits, finalising, plans and payment",
    "paragraphs": [
      "Working on a design — entering inputs, running calculations, saving revisions — is included in your plan. Finalising (locking) a design is the metered event: it records your organisation's finalising, freezes the design as your deliverable and deducts credits at the rate shown for the transformer's rating and voltage class at that moment. Finalising is final: the design stays locked, and a revised copy is a new design whose finalising deducts credits again.",
      "Plan fees are payable in advance for the period chosen. All payments for plans and credits are final and non-refundable, in whole or in part, including for unused time or unused credits; the only exception is a duplicate or erroneous charge, which is refunded in full as set out in the Refund and Cancellation Policy. Nothing in these Terms limits a right that the law gives you and that cannot be excluded by agreement. Credits are non-transferable, are valid for the period stated when bought, and have no cash value. Prices, credit rates, plans and features may change; changes apply from your next renewal or purchase.",
      "If a payment fails or a plan lapses, new designs and finalising stop until it is settled; your existing designs remain readable for the retention period in the Privacy Policy. You are responsible for all taxes on your purchases other than taxes on our income; invoices state GST or other tax separately where applicable.",
      "A free trial is provided for evaluation only, may be withdrawn or changed at any time, and is subject to every part of these Terms including sections 3 to 6."
    ]
  },
  {
    "title": "8. Accounts, seats and acceptable use",
    "paragraphs": [
      "One person per seat. You are responsible for every action taken under your sign-in, for keeping credentials confidential, for the people you invite, for their roles, and for what you share by link. Tell us at once if you suspect unauthorised use.",
      "You must not: use the software to produce designs you are not qualified to verify; represent its output as certified, tested or verified by us; resell, sublicense, rent or provide the service to third parties; copy, extract, scrape or reverse-engineer the software, its calculation methods, material libraries or tables; upload malicious code; probe or circumvent security; or use the service in breach of any law, export control or sanction.",
      "We may suspend or terminate an account that breaches these Terms, fails to pay, or presents a security or legal risk, and may delete its data after the retention period. You may close your account at any time from My Profile."
    ]
  },
  {
    "title": "9. Intellectual property and your data",
    "paragraphs": [
      "The software, its calculation chain, material libraries, templates, drawings engine, documentation and branding are owned by us or our licensors and are protected by copyright and other laws. You receive a limited, non-exclusive, non-transferable, revocable licence to use the service for your own business during your subscription. No other right is granted.",
      "Your designs, inputs, reports and settings are yours. You grant us a licence to store, process, back up and display them to provide the service, and to use aggregated, anonymised statistics to improve calculation accuracy. We do not sell your data and do not use your designs to train models. Personal data is handled as described in the Privacy Policy under the Digital Personal Data Protection Act 2023 and, where it applies, the GDPR.",
      "Confidentiality. We treat your designs, inputs, reports and settings as confidential. We do not disclose them to anyone outside your organisation except: to service providers who need them to run the service and are bound to keep them confidential; when the law or a court requires it (we tell you first where the law allows); or as you instruct, for example through a share link you create. Our staff access them only to provide support you ask for, to keep the service secure, or to meet a legal obligation, and we protect them with reasonable security measures.",
      "Feedback and suggestions you give us may be used freely without obligation."
    ]
  },
  {
    "title": "10. Third-party services, availability and changes",
    "paragraphs": [
      "Payments are processed by Razorpay or Stripe under their own terms; card and bank details never reach our servers. Email delivery, hosting and similar services are provided by third parties. We are not responsible for their acts or omissions.",
      "We aim for high availability but do not guarantee it. We may modify, add or withdraw features, standards, material libraries or calculation methods, and may update results when methods are corrected; earlier approved revisions are kept as saved. We are not liable for delay or failure caused by events beyond our reasonable control (force majeure)."
    ]
  },
  {
    "title": "11. Governing law, disputes and general terms",
    "paragraphs": [
      "These Terms are governed by the laws of India. Any dispute that cannot be settled by discussion within thirty days will be referred to arbitration by a sole arbitrator under the Arbitration and Conciliation Act 1996, seated at Thane, Maharashtra, India, in English; the courts at Thane, Maharashtra, India have exclusive jurisdiction for interim relief and enforcement. Customers outside India agree to the same law and forum.",
      "If any part of these Terms is held invalid, the rest remains in force and the invalid part is replaced by the nearest valid term. Our failure to enforce a right is not a waiver. You may not assign these Terms without our consent; we may assign them to a successor of the business.",
      "We may update these Terms. When we do, you will be asked to accept the new version at your next sign-in before you can continue; the version and time you accepted are recorded on your profile. Continued use after acceptance is agreement to the updated Terms.",
      "Contact: legal@transformeros.in. Grievance officer under the IT Act 2000 and DPDP Act 2023: to be named on the Privacy Policy page. Effective 6 November 2026, version 2026-11.2."
    ]
  }
];
