import React from "react";

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-semibold mb-3 text-[#5DC9DE]">{title}</h2>
    {children}
  </section>
);

const P = ({ children }) => <p className="mb-3">{children}</p>;
const Sub = ({ children }) => (
  <h3 className="text-lg font-semibold mt-4 mb-2">{children}</h3>
);
const L = ({ items }) => (
  <ul className="list-disc ml-6 mb-3">
    {items.map((t, i) => (
      <li key={i} className="mt-2">
        {t}
      </li>
    ))}
  </ul>
);

export default function TermsAndConditions() {
  return (
    <div className="px-6 lg:px-10 xl:px-16 pt-32 pb-10 bg-black text-white min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-[#5DC9DE]">
          Terms &amp; Conditions
        </h1>

        <p>
          These Terms &amp; Conditions (“Terms”) constitute a legally binding
          agreement between you (“User,” “Artist,” or “you”) and OPH Community,
          a business having its registered office in Mumbai, Maharashtra, India
          (“OPH Community,” “Company,” “we,” “us,” or “our”).
        </p>
        <br />
        <p>
          These Terms govern your access to and use of the OPH Community
          website, Artist Portal, and all related features, products, and
          services (collectively, the “Platform” or “Services”). They apply to
          all visitors, Users, Artists, and other persons who access or use the
          Platform. By accessing, registering with, or using the Platform or
          Services, you acknowledge that you have read, understood, and agree to
          be bound by these Terms.
        </p>
        <br />
        <p>
          Before accessing or using the Platform, please read these Terms
          carefully. They set out the terms governing your use of the Platform,
          the Services provided by OPH Community, and the respective rights,
          obligations, and responsibilities of you and OPH Community.
        </p>
        <br />
        <p>
          The Privacy Policy explains how OPH Community collects, uses, stores,
          protects, and discloses Personal Data and other information in
          connection with your access to and use of the Platform.
        </p>
        <br />
        <p>
          By registering, accessing, or using the Platform, you acknowledge that
          you have read, understood, and agreed to these Terms and all
          applicable policies incorporated herein, including the Privacy Policy,
          Refund Policy, Cancellation Policy, Disclaimer, Cookie Policy, and any
          other expressly applicable policies or guidelines.
        </p>
        <br />
        <p>
          If you do not agree to these Terms or applicable policies, you must
          not register for, access, or use the Platform or Services.
        </p>
        <br />
        <p className="mb-6">
          If you have any questions or concerns regarding these Terms, you may
          contact us at <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span> before using the Platform.
        </p>

        <Section title="1. Definitions" >
          <L items={[
            "\"Platform\" means the OPH Community website, artist portal, and any associated mobile or web-based services operated by the Company.",
          ]} />
          <L items={[
            "\"Independent Artist\" means a User who creates, performs, or produces a song or musical work independently — encompassing all creative components such as singing, composing, and production — and who consequently holds 100% (full) ownership rights in such work.",
          ]} />
          <L items={[
            "\"Specialist Artist\" means a User who specializes in and contributes one specific component of a musical work (such as singing, composing, mixing, or mastering) and who holds ownership rights only in their individual contribution to that work, along with the right to showcase such contribution on their profile.",
          ]} />
          <L items={[
            "\"Membership\" means the one-time, non-recurring registration undertaken by an Artist to access the Platform's services under either the Independent Artist or Specialist Artist category. \"Content\" means any song, recording, video, image, profile information, biography, artwork, or other material uploaded, submitted, or shared by a User on the Platform.",
          ]} />
          <L items={[
            "\"Services\" means the features made available through the Platform, including but not limited to artist search and discovery, EPK (Electronic Press Kit) profiles, the Leaderboard and KPI system, Artist Spotlight, the Release Calendar, song distribution, marketing and promotional support, analytics reporting, TV release facilitation, virtual events and competitions, and income withdrawal.",
          ]} />
        </Section>

        <Section title="2. Eligibility">
          <L items={[
            "You must be at least 18 (eighteen) years of age to independently register as an Artist on the Platform.",
          ]} />
          <L items={[
            "below 18 years of age may register only with the explicit consent and involvement of a parent or legal guardian, who shall be responsible for the minor's account, submissions, and any income earned through the Platform. We've defaulted to this standard approach since music careers often start young — please confirm or adjust this before publishing, as it materially affects your Privacy Policy and account-verification flow too.",
          ]} />
          <L items={[
            "By registering, you represent that all information provided by you is true, accurate, and complete, and that you have the legal right and authority to enter into this agreement.",
          ]} />
          <L items={[
            "Service is intended only for access and use by individuals at least eighteen (18) years old. By accessing or using Service, you warrant and represent that you are at least eighteen (18) years of age and with the full authority, right, and capacity to enter into this agreement and abide by all of the terms and conditions of Terms. If you are not at least eighteen (18) years old, you are prohibited from both the access and usage of Service.",
          ]} />
        </Section>

        <Section title="3. Account Registration & Artist Portals">
          <p>
            3.1 The Platform offers two distinct categories of Artist registration:
          </p>

          <L
            items={[
              "Independent Artist Portal — for Artists who produce complete musical works independently and retain 100% ownership of such works.",
              "Specialist Artist Portal — for Artists who specialize in one component of music production and retain ownership of their individual contribution, along with a profile-showcase right.",
            ]}
          />

          <p>
            3.2 You must select the category that accurately reflects your role. The Company reserves the right to verify, question, or re-categorize a registration where the information provided appears inconsistent with the Artist’s actual body of work.
          </p>

          <p>
            3.3 You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You must notify us immediately at <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span> of any unauthorized use of your account.
          </p>

          <p>
            3.4 The Company reserves the right to refuse, suspend, or terminate registration at its sole discretion where information provided is found to be false, misleading, or in violation of these Terms.
          </p>
        </Section>

        <Section title="4. Membership & Fees">
          <p>
            4.1 Access to the Platform’s core Services requires payment of a one-time, non-recurring Membership Fee at the time of registration. The Membership Fee differs between the Independent Artist and Specialist Artist categories and is published on the Platform’s Signup Page at the time of registration.
          </p>
          <p>
            4.2 The Membership Fee is a one-time payment only. OPH Community does not charge any subscription fee, recurring fee, or annual renewal fee for continued access to the Platform.
          </p>
          <p>
            4.3 Artists who complete Independent Artist Membership may additionally register individual songs for release through the Platform for a separate, per-song Song Registration Fee, as published on the Platform at the relevant time. This fee is optional and applies only if the Artist chooses to release a song through the Platform. Certain introductory bundled pricing on Song Registration may be made available for a limited period and/or limited number of Artists, as specified on the Platform at the time of offer.
          </p>
          <p>
            4.4 Payment Method: All Membership Fees, Song Registration Fees, and income withdrawals are currently processed through direct UPI/bank transfer between the User and the Company. The Platform does not currently route payments through a third-party payment gateway or payment aggregator. Users are responsible for ensuring the accuracy of their bank/UPI details provided to the Company.
          </p>
          <p>
            4.5 All fees are subject to the terms set out in our separate Refund Policy and Cancellation Policy, which form part of these Terms.
          </p>
        </Section>

        <Section title="5. Platform Services">
          <p>
            5.1 Search & Direct Connect. The Platform enables Users to search for and directly connect with other Artists based on criteria such as language, location, or specialization, without any agent, commission, or intermediary charged by the Company for such connection.
          </p>
          <p>
            5.2 EPK Profiles. Artists may build a profile showcasing their work, story, and social media presence.
          </p>
          <p>
            5.3 Leaderboard, KPI & Spotlight. Independent Artists may be ranked on a performance-based Leaderboard and may receive free rewards from the Company based on their standing, at the Company’s sole discretion. The criteria, frequency, and nature of such rewards may be updated by the Company from time to time and do not constitute a guaranteed entitlement.
          </p>
          <p>
            5.4 Release Calendar. Independent Artists may schedule an advance release date for a song and submit relevant metadata prior to release.
          </p>
          <p>
            5.5 Song Release & Distribution. Independent Artists may release new or previously released songs through the Platform, with distribution support extended by the Company across applicable platforms, subject to the Company’s then-current processes and turnaround times.
          </p>
          <p>
            5.6 TV Release. Certain songs may be considered for release on television channels, subject to the Company’s review and approval. TV release is offered at the Company’s discretion and is not guaranteed for any submission.
          </p>
          <p>
            5.7 Analytics. Independent Artists will receive periodic analytics relating to their released songs across applicable platforms, updated approximately every 2–5 days, subject to data availability from the relevant third-party platforms (e.g., YouTube, Instagram, audio streaming platforms).
          </p>
          <p>
            5.8 Events & Competitions. The Platform organizes virtual (non-physical) music competitions and events open to Artists nationwide. Artists registered on the Platform receive a 50% discount on event participation fees, where applicable. Specific rules for each event/competition will be published separately and form part of these Terms when an Artist participates.
          </p>
          <p>
            5.9 Support. Artists may raise support requests via ticket, call, or chat through their personal portal.
          </p>
          <p>
            5.10 Certain Services described in this Section 5 (Leaderboard, KPI, Spotlight, Release Calendar, Song Release, TV Release, and Analytics) are available exclusively to Independent Artists and are not offered to Specialist Artists, whose Service entitlements are set out in Section 6.
          </p>
        </Section>

        <Section title="6. Specialist Artist — Additional Terms">
          <L
            items={[
              "Specialist Artists receive all Services described in Section 5 except those listed in Section 5.10.",
              "In addition, a Specialist Artist may showcase up to two (2) songs on their profile from projects they have contributed to as a Specialist, at no additional cost, subject to the Specialist Artist having the right to showcase such work (see Section 7.3).",
              "Specialist Artists may directly edit their own profile through their personal portal.",
            ]}
          />
        </Section>

        <Section title="7. Ownership, Intellectual Property & Content License">
          <p>
            7.1 Independent Artists retain 100% ownership of all rights, title, and interest in any song or musical work they create and release through the Platform. The Company claims no ownership over such works.
          </p>
          <p>
            7.2 Specialist Artists retain ownership of their individual creative contribution to any project they work on, together with the right to showcase such contribution on their Platform profile. Ownership of the complete musical work (where multiple contributors are involved) is governed by the private arrangement between the relevant Artists and is not determined, held, or adjudicated by the Company.
          </p>
          <p>
            7.3 Where a Specialist Artist showcases work from a collaborative project on their profile, they represent and warrant that they hold the necessary right, license, or permission from the other contributing Artist(s) to do so. The Company bears no responsibility for verifying such permissions and disclaims liability for any dispute arising from an unauthorized showcase.
          </p>
          <p>
            7.4 By uploading Content to the Platform, you grant OPH Community a limited, non-exclusive, royalty-free, revocable license to host, display, reproduce, and promote such Content solely for the purposes of (a) operating the Platform, (b) your song’s marketing, distribution, and promotional activities as opted into by you, and (c) showcasing your profile and work on the Platform and OPH Community’s official marketing channels. This license does not transfer ownership of your Content to the Company and ends upon removal of the relevant Content or termination of your account, except to the extent Content has already been lawfully distributed to third parties (e.g., streaming platforms) prior to such removal.
          </p>
          <p>
            7.5 You retain full ownership and 100% of the revenue generated from your released work while your Membership is active, subject to the terms of our Cancellation Policy, which governs revenue and distribution rights following cancellation of your Membership.
          </p>
          <p>
            7.6 Once a song has been released and distributed through the Platform, an Artist may not require the Company to remove or take down such song from any streaming or video platform (including YouTube) on which it has been distributed — including following cancellation of Membership under Section 11 — since the Company has also made an investment (including marketing, promotion, and distribution support) toward the release of such song. This is further detailed in our Cancellation Policy.
          </p>
          <p>
            7.7 User confirms that the Content belongs to them or that they have the necessary rights to use it. User confirms they have the right to grant OPH Community the rights and license provided under the Terms. User is responsible for ensuring that uploading or sharing the Content does not violate the rights of others.
          </p>
          <p>
            7.8 Intellectual Property — The Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of OPH Community and its licensors. The Service is protected by copyright, trademark, and other laws of India and foreign countries. Our trademarks may not be used in connection with any product or service without the prior written consent of OPH Community.
          </p>
          <Sub>YouTube Content ID</Sub>
          <p>
            By enabling YouTube Content ID for a release, you represent and warrant that:
          </p>
          <L
            items={[
              "Ownership of Rights: You exclusively control 100% of the composition and master rights, including all publishing and distribution rights, for every territory in which the release is delivered.",
              "Original Master: The recording is a unique and original master and does not contain any cover versions, karaoke versions, remixes, sound-alike recordings, public-domain works, or material that is already registered with YouTube Content ID.",
              "Third-Party Audio: The recording does not contain any non-exclusive beats, samples, loops, stems, or other third-party audio materials, including materials that are licensed, royalty-free, or AI-generated.",
              "Compliance and Liability: You understand and acknowledge that submitting false, inaccurate, or non-compliant content to YouTube Content ID may result in content takedowns, revenue reversals, claims, restrictions, or penalties to your YouTube or related account.",
              "Responsibility: You are solely responsible for ensuring that the release satisfies all applicable YouTube Content ID eligibility and rights requirements before enabling Content ID.",
            ]}
          />
        </Section>

        <Section title="8. User Content & Conduct">
          <p>
            8.1 You are solely responsible for the Content you upload to the Platform and represent that you own or have obtained all necessary rights, licenses, and consents to upload and share such Content.
          </p>
          <p>
            8.2 You agree not to upload, post, or share any Content that:
          </p>
          <L
            items={[
              "infringes the copyright, trademark, or other intellectual property rights of any third party;",
              "is defamatory, obscene, pornographic, or otherwise unlawful under Indian law;",
              "is false, misleading, or impersonates any other person or entity;",
              "contains viruses, malware, or any code intended to disrupt the Platform;",
              "promotes violence, hatred, or discrimination on any ground.",
            ]}
          />
          <p>
            8.3 The Company reserves the right, but is not obligated, to review, remove, or disable access to any Content that it believes, in good faith, violates these Terms or applicable Indian law, including the Information Technology Act, 2000 and rules made thereunder.
          </p>
          <p>
            8.4 Repeated or serious violations of this Section may result in suspension or termination of your account under Section 11.
          </p>
          <p>
            8.5 User is responsible for the legality, reliability, and appropriateness of the Content they upload. User must ensure their Content does not infringe privacy, publicity, copyright, contract, or other rights. OPH Community reserves the right to terminate accounts of users who infringe copyrights. OPH Community may take action against Content that violates applicable rights or these Terms.
          </p>
        </Section>

        <Section title="9. Direct Dealings Between Artists">
          <p>
            9.1 A core feature of the Platform is enabling Artists to connect and collaborate directly with one another, without the Company acting as an agent, broker, or intermediary in such dealings.
          </p>
          <p>
            9.2 Any collaboration, payment, credit arrangement, or agreement entered into between Artists as a result of a connection made through the Platform is a private arrangement solely between the concerned Artists. OPH Community is not a party to any such arrangement and bears no responsibility or liability for its performance, non-performance, quality, or outcome, including any dispute relating to non-payment, credit disputes, missed deadlines, or unsatisfactory work between Artists.
          </p>
          <p>
            9.3 Artists are strongly encouraged to clearly document the terms of any direct collaboration (scope, credit, payment, ownership split) between themselves before commencing work.
          </p>
        </Section>

        <Section title="10. Income, Withdrawals & Taxes">
          <p>
            10.1 All income earned by an Artist through the Platform (including song revenue, event winnings, and other applicable earnings) is displayed to the Artist within their personal portal.
          </p>
          <p>
            10.2 Artists may withdraw their available income at any time, in any amount, with no minimum withdrawal threshold imposed by the Company, subject to standard processing time and successful verification of the Artist’s bank/UPI details.
          </p>
          <p>
            10.3 The Company does not take any commission on income earned directly between Artists or from third-party platforms as a result of connections made via the Platform, except for fees expressly disclosed under Section 4.
          </p>
          <p>
            10.4 Artists are solely responsible for determining, declaring, and paying any income tax, GST, TDS, or other statutory dues applicable to income earned through or in connection with the Platform, in accordance with applicable Indian law. The Company does not provide tax advice and is not responsible for an Artist’s individual tax compliance.
          </p>
          <p>
            10.5 The Company is not responsible for revenue fluctuations, demonetization of content, or policy changes made by third-party platforms (such as YouTube, Instagram, Spotify, Apple Music) that may affect an Artist’s earnings.
          </p>
        </Section>

        <Section title="11. Suspension & Termination">
          <Sub>11.1 Suspension or Termination by the Company</Sub>
          <L items={[
            "OPH Community may, at its reasonable discretion, suspend, restrict, or terminate an Artist’s account or access to the Platform, with or without prior notice where permitted by applicable law, if the Artist:",
          ]} />
          <L
            items={[
              "breaches these Terms or any policy incorporated into these Terms;",
              "provides false, inaccurate, misleading, or incomplete information;",
              "uploads, submits, or distributes unlawful, infringing, fraudulent, or otherwise prohibited Content;",
              "engages in fraudulent, abusive, deceptive, unlawful, or harmful conduct toward another User, OPH Community, or any third party;",
              "uses the Platform in a manner that may compromise its security, integrity, or proper functioning; or",
              "engages in any other conduct that gives the Company a reasonable basis to restrict access to protect the Platform, its Users, or its legal or business interests.",
            ]}
          />
          <L items={[
            "Where reasonably practicable, the Company may provide notice of the reason for suspension or termination. However, immediate action may be taken where necessary to protect the Platform, Users, third parties, or the Company’s legal rights, or where required by law.",
          ]} />
          <Sub>11.2 Termination by the Artist</Sub>
          <L items={[
            "An Artist may close or terminate their account at any time by following the applicable account-closure process or by contacting OPH Community, subject to the Refund and Cancellation Policy, any applicable distribution arrangements, and any outstanding rights or obligations under these Terms.",
          ]} />
          <L items={[
            "Simply discontinuing use of the Platform does not necessarily terminate the Artist’s account or any contractual obligations associated with previously requested or completed Services.",
          ]} />
          <Sub>11.3 Effect on Ownership and Income</Sub>
          <L items={[
            "Termination or suspension of an Artist’s account does not, by itself, transfer ownership of the Artist’s Content or intellectual-property rights to OPH Community.",
          ]} />
          <L items={[
            "Subject to these Terms and the applicable policies, termination does not extinguish income that has already been validly earned and is payable to the Artist. However, the processing, settlement, withholding, adjustment, or payment of any amounts following termination may remain subject to applicable third-party platform timelines, payment processing requirements, taxes, disputes, chargebacks, or other lawful deductions.",
          ]} />
          <Sub>11.4 Previously Released Content</Sub>
          <L items={[
            "Termination or cancellation of an account does not automatically require OPH Community to remove or withdraw songs that have already been released or distributed through third-party platforms.",
          ]} />
          <L items={[
            "The rights and obligations relating to previously released Content, including any request for takedown or withdrawal and any revenue arising after termination, shall be governed by Section 7.6 and the applicable Refund and Cancellation Policy.",
          ]} />
          <Sub>11.5 Suspension Does Not Affect Existing Obligations</Sub>
          <L items={[
            "Suspension of an account does not automatically cancel obligations that arose before the suspension. The Artist may remain responsible for any outstanding payments, representations, warranties, permissions, disputes, or other obligations that by their nature continue after suspension.",
          ]} />
          <Sub>11.6 Survival</Sub>
          <L items={[
            "Any provisions of these Terms that by their nature are intended to survive termination shall continue to apply after termination, including provisions relating to ownership and intellectual property, Content rights and licenses, previously released Content, payments and outstanding amounts, confidentiality, warranties and disclaimers, indemnification, limitation of liability, dispute resolution, and any other rights or obligations that are intended to survive termination.",
          ]} />
        </Section>

        <Section title="12. Disclaimers">
          <Sub>
            12.1 Platform Provided on an “As Is” and “As Available” Basis
          </Sub>
          <L
            items={[
              "The Platform and Services are provided on an “as is” and “as available” basis. While OPH Community makes reasonable efforts to keep the Platform functional, secure, and available, we do not guarantee that the Platform or Services will always be available, uninterrupted, timely, secure, accurate, complete, reliable, or error-free."
            ]}
          />
          <L
            items={[
              "We do not guarantee that defects or errors will always be identified or corrected, or that the Platform, its servers, or related systems will be free from viruses, malware, or other harmful components."
            ]}
          />
          <Sub>12.2 No Guarantee of Specific Results</Sub>
          <L
            items={[
              "OPH Community does not guarantee or promise any specific outcome, performance, opportunity, or financial result for any Artist. This includes, without limitation:"
            ]}
          />
          <L
            items={[
              "a particular ranking, visibility, or audience reach;",
              "a specific number of views, streams, followers, or engagements;",
              "any particular revenue or income amount;",
              "approval or selection for TV release;",
              "selection or results in events, competitions, or Artist Spotlight opportunities;",
              "successful collaborations, clients, projects, or business opportunities; or",
              "any particular growth, career, or promotional result.",
            ]}
          />
          <L
            items={[
              "Any figures, statistics, examples, projections, estimates, performance indicators, or potential outcomes shared by OPH Community are provided for illustrative or informational purposes only and should not be treated as a guarantee, representation, or promise of future results."
            ]}
          />
          <Sub>12.3 Third-Party Data and Services</Sub>
          <L
            items={[
              "Certain information and functionality available through the Platform, including analytics, statistics, rankings, performance data, and other metrics, may be obtained from or depend upon third-party platforms and services, including YouTube, Instagram, audio streaming platforms, payment providers, distribution partners, and other external services."
            ]}
          />
          <L
            items={[
              "OPH Community does not guarantee the accuracy, completeness, availability, or continued availability of information obtained from such third parties and is not responsible for inaccuracies, delays, interruptions, changes, or limitations originating from those third-party platforms or services."
            ]}
          />
          <Sub>
            12.4 No Warranty Regarding Completeness, Accuracy, or Reliability
          </Sub>
          <L
            items={[
              "Neither OPH Community nor any person associated with the Company makes any representation or warranty regarding the completeness, security, reliability, quality, accuracy, or availability of the Platform or Services, or any Content, information, service, or material obtained through the Platform."
            ]}
          />
          <L
            items={[
              "To the maximum extent permitted by applicable law, OPH Community disclaims all warranties and representations, whether express, implied, statutory, or otherwise, including warranties of merchantability, fitness for a particular purpose, non-infringement, accuracy, availability, and reliability."
            ]}
          />
          <Sub>12.5 Artist’s Own Expectations and Decisions</Sub>
          <L
            items={[
              "You acknowledge that your use of the Platform involves circumstances and outcomes that may depend on factors outside OPH Community’s control, including audience response, third-party platform algorithms, market conditions, Artist performance, content quality, competition, technical changes, and actions of third parties."
            ]}
          />
          <L
            items={[
              "Accordingly, you are responsible for evaluating the suitability of the Platform and Services for your own requirements and for decisions you make based on information or opportunities available through the Platform."
            ]}
          />
          <Sub>12.6 Limitations Required by Law</Sub>
          <L
            items={[
              "Nothing in this Section excludes, restricts, or limits any warranty, representation, right, remedy, or liability that cannot lawfully be excluded or limited under applicable law."
            ]}
          />
          <Sub>12.7 Additional Disclosures</Sub>
          <L
            items={[
              "For additional information and disclosures regarding the Platform and Services, please refer to our standalone Disclaimer page, which forms part of the policies governing your use of the Platform where expressly incorporated into these Terms."
            ]}
          />
        </Section>

        <Section title="13. Limitation of Liability">
          <Sub>13.1 Exclusion of Certain Damages</Sub>
          <L
            items={[
              "To the maximum extent permitted under applicable Indian law, OPH Community, its founders, proprietors, officers, employees, representatives, agents, and service providers shall not be liable for any indirect, incidental, special, punitive, exemplary, or consequential damages arising out of or relating to these Terms, the Platform, the Services, or your use of or inability to use the Platform."
            ]}
          />
          <L
            items={[
              "This includes, without limitation, claims relating to loss of income, loss of profits, loss of business, loss of opportunity, loss of anticipated revenue, loss of goodwill, loss of data, business interruption, or loss arising from unsuccessful collaborations, releases, promotions, rankings, audience reach, or other Artist outcomes, even if OPH Community has been advised of the possibility of such damages."
            ]}
          />
          <Sub>13.2 Overall Liability Cap</Sub>
          <L
            items={[
              "To the maximum extent permitted by applicable law, the total aggregate liability of OPH Community arising out of or relating to these Terms, the Platform, or the Services, regardless of the form of action or legal theory, shall not exceed the total amount of Membership Fees and Song Registration Fees actually paid by the relevant Artist to OPH Community during the twelve (12) months immediately preceding the event giving rise to the claim."
            ]}
          />
          <Sub>13.3 Third-Party Platforms and Services</Sub>
          <L
            items={[
              "OPH Community shall not be responsible for losses, damages, interruptions, delays, or other consequences arising from the acts, omissions, policies, technical failures, decisions, or availability of third-party platforms or service providers, including YouTube, Instagram, audio streaming platforms, payment providers, distribution partners, TV channels, event organizers, or other external services, except to the extent such liability cannot lawfully be excluded or limited."
            ]}
          />
          <Sub>13.4 Artist’s Own Conduct</Sub>
          <L
            items={[
              "OPH Community shall not be liable for any loss or damage arising from an Artist’s Content, representations, unlawful conduct, breach of these Terms, infringement of third-party rights, unauthorized use of Content, or failure to obtain required permissions, licenses, consents, or clearances."
            ]}
          />
          <Sub>13.5 No Limitation of Non-Excludable Liability</Sub>
          <L
            items={[
              "Nothing in these Terms shall exclude, restrict, or limit any liability, right, remedy, or obligation that cannot lawfully be excluded or limited under applicable Indian law, including any applicable rights or remedies available under the Consumer Protection Act, 2019 or other applicable legislation."
            ]}
          />
          <Sub>13.6 Application of Limitations</Sub>
          <L
            items={[
              "The exclusions and limitations contained in this Section shall apply to the maximum extent permitted by applicable law, regardless of whether a claim arises in contract, tort, negligence, statute, or otherwise, and regardless of whether OPH Community was aware or had been advised of the possibility of such loss or damage."
            ]}
          />
          <Sub>13.7 No Exclusion of Amounts Properly Payable</Sub>
          <L
            items={[
              "Nothing in this Section shall be interpreted as allowing OPH Community to avoid paying any amount that is validly earned and expressly payable to an Artist under these Terms or applicable policies, subject to applicable deductions, adjustments, disputes, third-party payment timelines, taxes, and other lawful requirements."
            ]}
          />
        </Section>

        <Section title="14. Indemnification">
          <L
            items={[
              "You agree to indemnify and hold harmless OPH Community, its founders, employees, and representatives from any claim, loss, liability, or expense (including reasonable legal fees) arising out of: (a) your breach of these Terms; (b) your Content, or your lack of rights therein; (c) your violation of any applicable law; or (d) any dispute between you and another Artist arising from a direct dealing described in Section 9."
            ]}
          />
        </Section>

        <Section title="15. Governing Law & Jurisdiction">
          <Sub>15.1 Governing Law</Sub>
          <L
            items={[
              "These Terms shall be governed by and construed in accordance with the laws of India, without regard to principles of conflict of laws that may otherwise result in the application of the laws of another jurisdiction."
            ]}
          />
          <Sub>15.2 Jurisdiction</Sub>
          <L
            items={[
              "Subject to Section 15.3 and any jurisdiction or remedy that cannot lawfully be excluded or restricted, disputes arising out of or in connection with these Terms, the Platform, or the Services shall be subject to the jurisdiction of the competent courts at Mumbai, Maharashtra, India."
            ]}
          />
          <Sub>15.3 Consumer Rights</Sub>
          <L
            items={[
              "Nothing in this Section shall restrict or limit any statutory right of an Artist or consumer to approach a Consumer Commission, court, regulatory authority, or other competent forum having jurisdiction under the Consumer Protection Act, 2019 or any other applicable law. Where applicable law provides a consumer with a right to bring a claim before a forum based on their place of residence or another legally recognized jurisdiction, nothing in these Terms is intended to take away that right."
            ]}
          />
          <Sub>15.4 No Waiver</Sub>
          <L
            items={[
              "If OPH Community does not immediately enforce any right or provision of these Terms, such failure shall not constitute a waiver of that right or provision. Any waiver shall be effective only if expressly made in writing by the Company."
            ]}
          />
          <Sub>15.5 Severability</Sub>
          <L
            items={[
              "If any provision of these Terms is determined by a competent court or authority to be invalid, illegal, or unenforceable, that provision shall be enforced to the maximum extent permitted by law, and the remaining provisions of these Terms shall continue in full force and effect."
            ]}
          />
          <Sub>15.6 Entire Agreement</Sub>
          <L
            items={[
              "These Terms, together with the Privacy Policy, Refund and Cancellation Policy, Disclaimer, and any other policies or terms expressly incorporated into these Terms, constitute the entire agreement between you and OPH Community concerning your use of the Platform and Services and supersede any prior or contemporaneous agreements, understandings, representations, or communications relating to the same subject matter, except where expressly stated otherwise."
            ]}
          />
          <Sub>15.7 Continuing Effect</Sub>
          <L
            items={[
              "Any provisions which, by their nature or intended purpose, are required to continue after termination or expiry of these Terms shall remain effective after termination, including provisions relating to intellectual property, Content rights, payments, limitations of liability, indemnification, dispute resolution, and other continuing obligations."
            ]}
          />
        </Section>

        <Section title="16. Amendments to These Terms">
          <Sub>16.1 Right to Amend</Sub>
          <L
            items={[
              "OPH Community reserves the right to modify, update, or amend these Terms from time to time to reflect changes to the Platform or Services, legal or regulatory requirements, business practices, or other operational needs."
            ]}
          />
          <Sub>16.2 Notice of Material Changes</Sub>
          <L
            items={[
              "Where we make material changes to these Terms, we may notify Users through the Platform, by email to the registered email address, through the User’s account, or by another reasonable means, where appropriate or required by applicable law. The revised Terms will also be posted on the Platform with an updated Effective Date."
            ]}
          />
          <Sub>16.3 User’s Responsibility to Review</Sub>
          <L
            items={[
              "You are responsible for reviewing the Terms periodically so that you remain aware of any changes. The most current version of the Terms will govern your use of the Platform from its effective date."
            ]}
          />
          <Sub>16.4 Acceptance of Revised Terms</Sub>
          <L
            items={[
              "Your continued access to or use of the Platform or Services after revised Terms become effective constitutes your acceptance of and agreement to be bound by the revised Terms, to the extent permitted by applicable law."
            ]}
          />
          <Sub>16.5 If You Do Not Agree</Sub>
          <L
            items={[
              "If you do not agree with any revised Terms, you should discontinue use of the Platform and, where applicable, close your account in accordance with the Refund and Cancellation Policy. Any rights, obligations, payments, or Services already accrued or completed before termination will remain subject to the applicable provisions of these Terms and incorporated policies. This is better than the original wording because it avoids the contradiction of saying “we may amend at any time” while also implying every change requires the same level of notice. It gives you flexibility for routine changes while providing a clearer approach for material changes."
            ]}
          />
        </Section>

        <Section title="17. Purchases">
          <L
            items={[
              "If you wish to purchase any product or service made available through the Service (“Purchase”), you may be asked to supply certain information relevant to your Purchase including but not limited to, your credit or debit card number, the expiration date of your card, your billing address, and your shipping information."
            ]}
          />
          <L
            items={[
              "You represent and warrant that: (i) you have the legal right to use any card(s) or other payment method(s) in connection with any Purchase; and that (ii) the information you supply to us is true, correct and complete."
            ]}
          />
          <L
            items={[
              "We may employ the use of third party services for the purpose of facilitating payment and the completion of Purchases. By submitting your information, you grant us the right to provide the information to these third parties subject to our Privacy Policy."
            ]}
          />
          <L
            items={[
              "We reserve the right to refuse or cancel your order at any time for reasons including but not limited to: product or service availability, errors in the description or price of the product or service, error in your order or other reasons."
            ]}
          />
          <L
            items={[
              "We reserve the right to refuse or cancel your order if fraud or an unauthorized or illegal transaction is suspected."
            ]}
          />
        </Section>

        <Section title="18. Contests, Sweepstakes and Promotions">
          <L
            items={[
              "Any contests, sweepstakes or other promotions (collectively, “Promotions”) made available through the Service may be governed by rules that are separate from these Terms. If you participate in any Promotions, please review the applicable rules as well as our Privacy Policy. If the rules for a Promotion conflict with these Terms, the Promotion rules will apply."
            ]}
          />
          <L
            items={[
              "You retain any and all of your rights to any Content you submit, post or display on or through the Service and you are responsible for protecting those rights. We take no responsibility and assume no liability for Content you or any third party posts on or through the Service. However, by posting Content using the Service you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service. You agree that this license includes the right for us to make your Content available to other users of the Service, who may also use your Content subject to these Terms."
            ]}
          />
          <L
            items={[
              "OPH Community has the right but not the obligation to monitor and edit all Content provided by users. In addition, Content found on or through this Service are the property of OPH Community or used with permission. You may not distribute, modify, transmit, reuse, download, repost, copy, or use said Content, whether in whole or in part, for commercial purposes or for personal gain, without express advance written permission from us."
            ]}
          />
        </Section>

        <Section title="19. Prohibited Uses">
          <L
            items={[
              "You may use the Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:"
            ]}
          />
          <L
            items={[
              "In any way that violates any applicable national or international law or regulation.",
              "For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way by exposing them to inappropriate content or otherwise.",
              "To transmit, or procure the sending of, any advertising or promotional material, including any “junk mail”, “chain letter,” “spam,” or any other similar solicitation.",
              "To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity.",
              "In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful, or in connection with any unlawful, illegal, fraudulent, or harmful purpose or activity.",
              "To engage in any other conduct that restricts or inhibits anyone’s use or enjoyment of the Service, or which, as determined by us, may harm or offend the Company or users of the Service or expose them to liability.",
            ]}
          />
          <L
            items={[
              "Additionally, you agree not to:"
            ]}
          />
          <L
            items={[
              "Use the Service in any manner that could disable, overburden, damage, or impair the Service or interfere with any other party’s use of the Service, including their ability to engage in real time activities through the Service.",
              "Use any robot, spider, or other automatic device, process, or means to access the Service for any purpose, including monitoring or copying any of the material on the Service.",
              "Use any manual process to monitor or copy any of the material on the Service or for any other unauthorized purpose without our prior written consent.",
              "Use any device, software, or routine that interferes with the proper working of the Service.",
              "Introduce any viruses, trojan horses, worms, logic bombs, or other material which is malicious or technologically harmful.",
              "Attempt to gain unauthorized access to, interfere with, damage, or disrupt any parts of the Service, the server on which the Service is stored, or any server, computer, or database connected to the Service.",
              "Attack the Service via a denial-of-service attack or a distributed denial-of-service attack.",
              "Take any action that may damage or falsify Company rating.",
              "Otherwise attempt to interfere with the proper working of the Service.",
            ]}
          />
        </Section>

        <Section title="20. Copyright Policy">
          <li>
            We respect the intellectual property rights of others. It is our policy to respond to any claim that Content posted on the Service infringes on the copyright or other intellectual property rights (“Infringement”) of any person or entity.
          </li>
          <li>
            If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement, please submit your claim via email to <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span>, with the subject line: “Copyright Infringement” and include in your claim a detailed description of the alleged Infringement as detailed below, under “DMCA Notice and Procedure for Copyright Infringement Claims.
          </li>
          <li>
            You may be held accountable for damages (including costs and attorneys’ fees) for misrepresentation or bad-faith claims on the infringement of any Content found on and/or through the Service on your copyright.
          </li>
        </Section>

        <Section title="21. DMCA Notice and Procedure for Copyright Infringement Claims">
          <p>
            You may submit a notification pursuant to the Digital Millennium Copyright Act (DMCA) by providing our Copyright Agent with the following information in writing (see 17 U.S.C 512(c)(3) for further detail):

          </p>

          <L
            items={[
              "an electronic or physical signature of the person authorized to act on behalf of the owner of the copyright’s interest;",
              "a description of the copyrighted work that you claim has been infringed, including the URL (i.e., web page address) of the location where the copyrighted work exists or a copy of the copyrighted work;",
              "identification of the URL or other specific location on the Service where the material that you claim is infringing is located;",
              "your address, telephone number, and email address;",
              "a statement by you that you have a good faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law;",
              "a statement by you, made under penalty of perjury, that the above information in your notice is accurate and that you are the copyright owner or authorized to act on the copyright owner’s behalf.",
            ]}
          />
          <p>

            You can contact our Copyright Agent via email at <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span>.

          </p>
        </Section>

        <Section title="22. Error Reporting and Feedback">
          <p>
            You may provide us either directly at <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span> or via third party sites and tools with information and feedback concerning errors, suggestions for improvements, ideas, problems, complaints, and other matters related to our Service (“Feedback”). You acknowledge and agree that: (i) you shall not retain, acquire or assert any intellectual property right or other right, title or interest in or to the Feedback; (ii) Company may have development ideas similar to the Feedback; (iii) Feedback does not contain confidential information or proprietary information from you or any third party; and (iv) Company is not under any obligation of confidentiality with respect to the Feedback. In the event the transfer of the ownership to the Feedback is not possible due to applicable mandatory laws, you grant Company and its affiliates an exclusive, transferable, irrevocable, free-of-charge, sub-licensable, unlimited and perpetual right to use (including copy, modify, create derivative works, publish, distribute and commercialize) Feedback in any manner and for any purpose.
          </p>
        </Section>

        <Section title="23. Links to Third-Party Websites and Services">
          <Sub>23.1 Third-Party Links</Sub>
          <L
            items={[
              "The Platform may contain links to third-party websites, platforms, applications, or services that are not owned, operated, or controlled by OPH Community. These may include, without limitation, YouTube, Instagram, audio streaming platforms, payment services, distribution platforms, and other third-party services."
            ]}
          />
          <Sub>23.2 No Control or Responsibility</Sub>
          <L
            items={[
              "OPH Community does not control and is not responsible for the content, availability, accuracy, security, privacy practices, terms, policies, or practices of any third-party website, platform, or service. The inclusion of any link does not constitute or imply our endorsement, sponsorship, recommendation, or affiliation with the relevant third party."
            ]}
          />
          <Sub>23.3 Third-Party Services</Sub>
          <L
            items={[
              "Your use of any third-party website, platform, or service is governed by that third party’s own terms, conditions, privacy policy, and other applicable policies. You are responsible for reviewing those terms and policies before using such third-party services."
            ]}
          />
          <Sub>23.4 No Liability for Third-Party Content or Services</Sub>
          <L
            items={[
              "To the maximum extent permitted by applicable law, OPH Community shall not be responsible or liable, directly or indirectly, for any loss, damage, claim, or other consequence arising from or relating to your access to, use of, reliance upon, or inability to use any third-party website, platform, service, content, product, or offering, including any transaction or interaction between you and such third party."
            ]}
          />
          <Sub>23.5 Third-Party Availability and Changes</Sub>
          <L
            items={[
              "Third-party platforms and services may change, become unavailable, restrict access, modify their policies, or remove or alter content or functionality without notice. OPH Community does not guarantee the continued availability, compatibility, accuracy, or functionality of any third-party service or integration."
            ]}
          />
          <Sub>23.6 Review Before Use</Sub>
          <L
            items={[
              "We strongly recommend that you read the Terms of Service, Privacy Policy, and other applicable policies of any third-party website, platform, or service before accessing or using it."
            ]}
          />
        </Section>

        <Section title="24. Changes To Service">
          <p>
            We reserve the right to withdraw or amend our Service, and any service or material we provide via the Service, in our sole discretion without notice. We will not be liable if for any reason all or any part of the Service is unavailable at any time or for any period. From time to time, we may restrict access to some parts of the Service, or the entire Service, to users, including registered users.
          </p>
        </Section>

        <Section title="25. Waiver And Severability">
          <p>
            No waiver by Company of any term or condition set forth in these Terms shall be deemed a further or continuing waiver of such term or condition or a waiver of any other term or condition, and any failure of Company to assert a right or provision under these Terms shall not constitute a waiver of such right or provision. If any provision of these Terms is held by a court or other tribunal of competent jurisdiction to be invalid, illegal or unenforceable for any reason, such provision shall be eliminated or limited to the minimum extent such that the remaining provisions of these Terms will continue in full force and effect.
          </p>
        </Section>

        <Section title="26. Acknowledgement">
          <L
            items={[
              "By accessing, registering on, or using the OPH Community Platform or any Services provided by us, you acknowledge that you have read, understood, and agreed to be bound by these Terms &amp; Conditions and all policies incorporated into them."
            ]}
          />
          <L
            items={[
              "If you do not agree with these Terms or any applicable policy, you must not access or use the Platform or Services."
            ]}
          />
        </Section>

        <Section title="27. Communications">
          <p>
            By using our Service, you agree to subscribe to newsletters, marketing or promotional materials and other information we may send. However, you may opt out of receiving any, or all, of these communications from us by following the unsubscribe link or by emailing at <span className="text-[#5DC9DE]"> connect@ophcommunity.org </span>.
          </p>
        </Section>

        <Section title="28. Contact Us">
          <li>

            For any questions regarding these Terms, please contact us at:
          </li>
          <li>OPH Community</li>
          <li>Mumbai, Maharashtra, India</li>
          <li>
            Email:{" "}
            <span className="text-[#5DC9DE]">
              connect@ophcommunity.org
            </span>
          </li>
        </Section>

      </div>
    </div>
  );
}
