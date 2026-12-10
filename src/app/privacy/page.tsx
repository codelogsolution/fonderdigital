import type { Metadata } from "next";
import { createPageMetadata } from "@/config/seo";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How Fonder Digital collects, uses, and protects your personal information when you visit our website, contact us, book a meeting, or engage with our services.",
  path: "/privacy",
});

const toc = [
  { id: "intro", label: "Introduction" },
  { id: "who-we-are", label: "1. Who We Are" },
  { id: "definitions", label: "2. Definitions" },
  { id: "information-we-collect", label: "3. Information We Collect" },
  { id: "how-we-use-information", label: "4. How We Use Your Information" },
  { id: "legal-grounds", label: "5. Legal Grounds for Processing" },
  { id: "cookies", label: "6. Cookies and Similar Technologies" },
  { id: "third-party-services", label: "7. Third-Party Services" },
  { id: "how-we-share", label: "8. How We Share Information" },
  { id: "international-transfers", label: "9. International Data Transfers" },
  { id: "client-data", label: "10. Client Data and Development Projects" },
  { id: "data-retention", label: "11. Data Retention" },
  { id: "your-rights", label: "12. Your Privacy Rights" },
  { id: "marketing", label: "13. Marketing Communications" },
  { id: "security", label: "14. Data Security" },
  { id: "breaches", label: "15. Data Breaches and Security Incidents" },
  { id: "children", label: "16. Children's Privacy" },
  { id: "third-party-links", label: "17. Third-Party Websites and Links" },
  {
    id: "ai-processing",
    label: "18. Automated Processing and Artificial Intelligence",
  },
  { id: "choices", label: "19. Your Choices and Privacy Controls" },
  { id: "changes", label: "20. Changes to This Privacy Policy" },
  { id: "contact", label: "21. Contact Us" },
];

const sections = [
  {
    id: "intro",
    title: "",
    content: (
      <div className="prose prose-slate max-w-none mb-8">
        <p className="leading-relaxed text-muted/90">
          At Fonder Digital (
          <span className="font-semibold">"Fonder Digital,"</span>{" "}
          <span className="font-semibold">"Fonder,"</span>
          <span className="font-semibold">"we,"</span>{" "}
          <span className="font-semibold">"us,"</span> or
          <span className="font-semibold">"our"</span>), we respect your privacy
          and are committed to handling your personal information responsibly.
          This Privacy Policy explains how we collect, use, store, disclose, and
          protect personal information when you visit our website, contact us,
          book a meeting, interact with our digital tools, or engage with our
          services.
        </p>
        <p className="mt-4 leading-relaxed text-muted/90">
          This Privacy Policy applies to visitors, prospective clients, clients,
          business partners, and other individuals who interact with Fonder
          Digital through our website or business operations.
        </p>
      </div>
    ),
  },
  {
    id: "who-we-are",
    title: "1. Who We Are",
    content: (
      <>
        <p className="leading-relaxed">
          Fonder Digital is an India-based technology and AI development agency
          providing AI development, generative AI solutions, web development,
          mobile application development, custom software development, UI/UX
          design, and digital services.
        </p>
        <p className="mt-4 leading-relaxed">
          Our business is based in Noida, Uttar Pradesh, India, and we work with
          businesses, entrepreneurs, startups, and clients across India and
          international markets.
        </p>
        <p className="mt-4 leading-relaxed">
          For personal information collected through our website and business
          communications, Fonder Digital generally determines the purposes and
          means of processing and acts as the data controller, or equivalent
          entity under applicable privacy laws.
        </p>
        <p className="mt-4 leading-relaxed">
          When we process personal information or other data on behalf of a
          client as part of a development project, we may act as a data
          processor or service provider, while the client may act as the data
          controller or business responsible for that information. Our
          responsibilities in such circumstances are governed by the applicable
          agreement and data protection requirements.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    title: "2. Definitions",
    content: (
      <dl className="space-y-4 text-sm leading-relaxed">
        <div>
          <dt className="font-semibold text-foreground">
            Personal Data / Personal Information
          </dt>
          <dd className="mt-1 text-muted">
            Any information that relates to an identified or identifiable
            natural person, such as a name, email address, phone number,
            physical address, IP address, device information, or project-related
            data.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Data Controller</dt>
          <dd className="mt-1 text-muted">
            The entity that determines the purposes and means of processing
            personal data. Fonder Digital acts as a Data Controller with respect
            to website visitor and marketing subscriber data.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Data Processor</dt>
          <dd className="mt-1 text-muted">
            An entity that processes personal data on behalf of a controller.
            Fonder Digital acts as a Data Processor with respect to data that
            our clients provide to us for the delivery of professional services.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">
            Sensitive Data / Special Category Data
          </dt>
          <dd className="mt-1 text-muted">
            Personal data revealing racial or ethnic origin, political opinions,
            religious beliefs, health data, biometric data, or data concerning
            criminal convictions. We do not knowingly collect sensitive data
            except where strictly necessary and where you have explicitly
            consented.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Processing</dt>
          <dd className="mt-1 text-muted">
            Any operation performed on personal data, including collection,
            recording, storage, use, transmission, erasure, or destruction.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Cookies</dt>
          <dd className="mt-1 text-muted">
            Small text files placed on your device that enable analytics and
            functionality.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">GDPR</dt>
          <dd className="mt-1 text-muted">
            The General Data Protection Regulation (EU) 2016/679, as applied in
            the United Kingdom through the UK GDPR.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">PIPEDA</dt>
          <dd className="mt-1 text-muted">
            Canada's Personal Information Protection and Electronic Documents
            Act.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">CCPA / CPRA</dt>
          <dd className="mt-1 text-muted">
            The California Consumer Privacy Act and the California Privacy
            Rights Act.
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">DPDP Act</dt>
          <dd className="mt-1 text-muted">
            The Digital Personal Data Protection Act, 2023 of India.
          </dd>
        </div>
      </dl>
    ),
  },
  {
    id: "information-we-collect",
    title: "3. Information We Collect",
    content: (
      <>
        <p className="leading-relaxed mb-6">
          We may collect different types of personal information depending on
          how you interact with us.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          3.1 Information You Provide Directly
        </h3>
        <p className="leading-relaxed mb-3">
          When you contact us, request information, submit a project inquiry,
          book a meeting, or communicate with our team, we may collect:
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>Name</li>
          <li>Email address</li>
          <li>Phone number, if provided</li>
          <li>Company or organisation name</li>
          <li>Job title or professional information, if provided</li>
          <li>Project requirements, ideas, objectives, and descriptions</li>
          <li>Budget, timeline, and service preferences, if provided</li>
          <li>Information submitted through contact forms</li>
          <li>Information shared during meetings or business communications</li>
          <li>
            Files, documents, images, or other materials you voluntarily share
            with us
          </li>
        </ul>
        <p className="leading-relaxed mb-6 text-sm italic">
          We collect only the information reasonably necessary for the relevant
          interaction or business purpose.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          3.2 Automatically Collected Information
        </h3>
        <p className="leading-relaxed mb-3">
          When you visit our website, certain information may be collected
          automatically through our hosting infrastructure, server logs,
          cookies, analytics tools, and similar technologies.
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>IP address</li>
          <li>Browser type and version</li>
          <li>Device type and operating system</li>
          <li>Website pages visited</li>
          <li>Referring website or source</li>
          <li>Date and time of visits</li>
          <li>Time spent on pages</li>
          <li>Clicks, navigation, and interactions</li>
          <li>General diagnostic and performance information</li>
        </ul>
        <p className="leading-relaxed mb-6">
          This information may be used for website security, troubleshooting,
          analytics, performance monitoring, and improving our website and
          services.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          3.3 Information Collected Through Meetings and Scheduling
        </h3>
        <p className="leading-relaxed mb-3">
          If you schedule a meeting or call with us using our
          appointment-booking functionality or a third-party scheduling service,
          we may collect information such as:
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>Your name</li>
          <li>Email address</li>
          <li>Meeting date and time</li>
          <li>Time zone</li>
          <li>Meeting purpose or project details</li>
          <li>
            Any additional information you voluntarily provide during booking
          </li>
        </ul>
        <p className="leading-relaxed mb-6">
          Where a third-party scheduling platform is used, your information may
          also be processed by that provider in accordance with its own privacy
          policy and terms.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          3.4 Information Collected Through Chatbots and AI Tools
        </h3>
        <p className="leading-relaxed mb-3">
          Our website may offer chatbots, AI assistants, interactive tools, or
          other automated features to help visitors learn about our services or
          communicate with us.
        </p>
        <p className="leading-relaxed mb-3">
          If you interact with these features, we may collect:
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>Messages and prompts you submit</li>
          <li>Questions or requests</li>
          <li>Contact information you voluntarily share</li>
          <li>Conversation history, where retained</li>
          <li>
            Technical and usage information associated with the interaction
          </li>
        </ul>
        <p className="leading-relaxed mb-3 text-sm">
          <strong>Please avoid submitting</strong> passwords, payment card
          information, confidential business information, sensitive personal
          information, or other information that you do not want processed
          through these tools unless the relevant feature is specifically
          designed and authorised to handle such information.
        </p>
        <p className="leading-relaxed mb-6">
          AI-powered features may rely on third-party technology providers.
          Information submitted through these features may be processed by those
          providers to deliver the requested functionality, subject to
          applicable agreements, settings, and privacy practices.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "4. How We Use Your Information",
    content: (
      <ul className="space-y-4 text-sm leading-relaxed">
        <li>
          <strong className="text-foreground">
            4.1 Responding to Inquiries
          </strong>
          <span className="text-muted ml-2">
            To respond to contact form submissions, project inquiries, requests
            for information, meeting bookings, and other communications.
          </span>
        </li>
        <li>
          <strong className="text-foreground">
            4.2 Providing Our Services
          </strong>
          <span className="text-muted ml-2">
            To understand your requirements, plan projects, deliver development
            services, manage client relationships, provide technical support,
            and fulfil contractual obligations.
          </span>
        </li>
        <li>
          <strong className="text-foreground">4.3 Project Communication</strong>
          <span className="text-muted ml-2">
            To communicate with clients regarding project progress,
            deliverables, timelines, updates, technical matters, meetings, and
            support requests.
          </span>
        </li>
        <li>
          <strong className="text-foreground">4.4 Business Operations</strong>
          <span className="text-muted ml-2">
            To manage our business, maintain records, process administrative
            activities, manage contractual relationships, and improve our
            operations.
          </span>
        </li>
        <li>
          <strong className="text-foreground">
            4.5 Website Improvement and Analytics
          </strong>
          <span className="text-muted ml-2">
            To understand how visitors interact with our website, evaluate
            website performance, identify technical issues, improve usability,
            and enhance our content and services.
          </span>
        </li>
        <li>
          <strong className="text-foreground">
            4.6 Marketing and Promotional Communications
          </strong>
          <span className="text-muted ml-2">
            Where permitted by applicable law and, where required, with your
            consent, we may send newsletters, updates, information about our
            services, AI and technology insights, industry news, announcements,
            or other promotional communications. You may opt out of marketing
            communications at any time using the unsubscribe link provided in an
            email or by contacting us directly.
          </span>
        </li>
        <li>
          <strong className="text-foreground">
            4.7 Security and Fraud Prevention
          </strong>
          <span className="text-muted ml-2">
            To protect our website, business, clients, users, systems, and
            services; detect suspicious activity; prevent misuse; and
            investigate potential security incidents.
          </span>
        </li>
        <li>
          <strong className="text-foreground">
            4.8 Legal and Regulatory Obligations
          </strong>
          <span className="text-muted ml-2">
            To comply with applicable laws, legal processes, regulatory
            requirements, enforceable requests, and obligations relating to our
            business.
          </span>
        </li>
      </ul>
    ),
  },
  {
    id: "legal-grounds",
    title: "5. Legal Grounds for Processing",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          This policy reflects our obligations under applicable data protection
          laws, including the General Data Protection Regulation (GDPR), UK
          GDPR, Canada's Personal Information Protection and Electronic
          Documents Act (PIPEDA), the California Consumer Privacy Act (CCPA),
          and India's Digital Personal Data Protection Act, 2023.
        </p>
        <p className="leading-relaxed mb-4">
          Where applicable data protection laws require a legal basis for
          processing personal information, we may rely on one or more of the
          following:
        </p>
        <ul className="space-y-3 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">Consent:</strong>
            <span className="text-muted ml-2">
              Where you have voluntarily consented to a specific processing
              activity, such as certain marketing communications or
              non-essential cookies.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Contractual necessity:</strong>
            <span className="text-muted ml-2">
              Where processing is necessary to enter into or fulfil a contract
              or to take steps requested by you before entering into a contract.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Legitimate interests:</strong>
            <span className="text-muted ml-2">
              Where processing is necessary for legitimate business purposes,
              such as responding to inquiries, maintaining and securing our
              website, improving our services, and managing business operations,
              provided those interests are not overridden by your rights and
              freedoms.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Legal obligations:</strong>
            <span className="text-muted ml-2">
              Where processing is necessary to comply with applicable laws or
              legal obligations.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Other lawful grounds:</strong>
            <span className="text-muted ml-2">
              Where another lawful basis is recognised under the privacy laws
              applicable to the relevant processing activity.
            </span>
          </li>
        </ul>
        <p className="leading-relaxed text-sm">
          Where we rely on consent, you may withdraw it at any time. Withdrawal
          does not affect the lawfulness of processing carried out before
          consent was withdrawn.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "6. Cookies and Similar Technologies",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Our website may use cookies, pixels, local storage, analytics tools,
          and similar technologies to support website functionality and
          understand how visitors use our website.
        </p>
        <p className="leading-relaxed mb-4">
          These technologies may serve the following purposes:
        </p>
        <ul className="space-y-3 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">6.1 Essential Cookies</strong>
            <span className="text-muted ml-2">
              These cookies may be necessary for website functionality,
              security, navigation, or the proper operation of certain features.
            </span>
          </li>
          <li>
            <strong className="text-foreground">6.2 Analytics Cookies</strong>
            <span className="text-muted ml-2">
              Where enabled, analytics cookies or similar technologies may help
              us understand website traffic, visitor interactions, page
              performance, and usage trends.
            </span>
          </li>
          <li>
            <strong className="text-foreground">6.3 Functional Cookies</strong>
            <span className="text-muted ml-2">
              These technologies may help remember certain preferences or
              improve the functionality and experience of our website.
            </span>
          </li>
          <li>
            <strong className="text-foreground">6.4 Marketing Cookies</strong>
            <span className="text-muted ml-2">
              If used, marketing or advertising technologies may help measure
              campaigns, understand engagement, or deliver relevant advertising.
            </span>
          </li>
        </ul>
        <p className="leading-relaxed mb-3">
          Where required by applicable law, we will seek your consent before
          placing or using non-essential cookies and similar technologies.
        </p>
        <p className="leading-relaxed">
          You may manage cookies through available website cookie controls or
          your browser settings. Disabling certain cookies may affect the
          availability or functionality of some website features.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "7. Third-Party Services",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          We may use trusted third-party service providers to support our
          website, business operations, communication, analytics, development
          services, and other functions.
        </p>
        <p className="leading-relaxed mb-4">These providers may include:</p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          7.1 Website Hosting and Infrastructure
        </h3>
        <p className="leading-relaxed mb-4">
          Our website and related infrastructure may be hosted or supported by
          providers such as Hostinger. Hosting providers may process technical
          information, server logs, IP addresses, submitted form information,
          and other data necessary to operate, secure, and maintain our website.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          7.2 Email and Business Communication
        </h3>
        <p className="leading-relaxed mb-4">
          We may use email hosting, communication, and business productivity
          providers to receive inquiries, communicate with clients, manage
          business correspondence, and provide support. Information sent to us
          by email may be processed and stored through the systems used to
          operate our business communications.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          7.3 Analytics Providers
        </h3>
        <p className="leading-relaxed mb-4">
          We may use analytics services, such as Google Analytics, to understand
          website traffic, visitor behaviour, and website performance. Where
          these services are enabled, certain usage and technical information
          may be shared with the relevant provider, subject to applicable
          consent requirements and settings.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          7.4 Appointment Scheduling Services
        </h3>
        <p className="leading-relaxed mb-4">
          If we use an external scheduling platform to facilitate calls or
          meetings, information submitted during the booking process may be
          shared with and processed by that platform to manage appointments,
          confirmations, reminders, and scheduling.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          7.5 AI and Technology Providers
        </h3>
        <p className="leading-relaxed mb-4">
          We may use third-party AI models, APIs, cloud infrastructure, software
          tools, development platforms, and other technology services to deliver
          our website functionality, business operations, or client projects.
          Depending on the feature or service involved, information may be
          processed by these providers to generate outputs, provide
          functionality, maintain services, or support technical operations. We
          seek to use providers appropriate to the relevant service and, where
          applicable, implement contractual or other safeguards for information
          processing.
        </p>

        <p className="leading-relaxed text-sm italic">
          Third-party providers process information in accordance with their own
          terms, privacy policies, and applicable agreements.
        </p>
      </>
    ),
  },
  {
    id: "how-we-share",
    title: "8. How We Share Information",
    content: (
      <>
        <p className="leading-relaxed mb-3 font-medium">
          We do not sell your personal information in exchange for money or
          other consideration.
        </p>
        <p className="leading-relaxed mb-3 font-medium">
          We do not sell or share your personal information for cross-context
          behavioral advertising, and we do not process it for the purpose of
          profiling in connection with such advertising, as "sharing" is defined
          under the CCPA.
        </p>
        <p className="leading-relaxed mb-4">
          We may disclose or share information in the following circumstances:
        </p>
        <ul className="space-y-3 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">8.1 Service Providers</strong>
            <span className="text-muted ml-2">
              We may share information with hosting providers, email providers,
              analytics providers, scheduling services, AI service providers,
              software vendors, contractors, and other service providers who
              support our business or help us deliver services.
            </span>
          </li>
          <li>
            <strong className="text-foreground">8.2 Client Projects</strong>
            <span className="text-muted ml-2">
              Where necessary to deliver a project, we may share information
              with authorised team members, contractors, technology providers,
              or other parties involved in project delivery, subject to
              appropriate obligations.
            </span>
          </li>
          <li>
            <strong className="text-foreground">8.3 Legal Requirements</strong>
            <span className="text-muted ml-2">
              We may disclose information where required by law, regulation,
              legal process, court order, or lawful governmental request.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              8.4 Security and Protection of Rights
            </strong>
            <span className="text-muted ml-2">
              We may disclose information where reasonably necessary to protect
              our rights, property, business, systems, clients, users, or
              others; investigate suspected fraud; or address security concerns.
            </span>
          </li>
          <li>
            <strong className="text-foreground">8.5 Business Transfers</strong>
            <span className="text-muted ml-2">
              In the event of a merger, acquisition, restructuring, sale of
              assets, investment, or other business transaction, information may
              be transferred or disclosed as part of that transaction, subject
              to applicable legal requirements.
            </span>
          </li>
        </ul>
        <p className="leading-relaxed text-sm italic">
          We do not permit third-party service providers to use personal
          information entrusted to them by us for purposes unrelated to their
          contracted services, except where permitted or required by law or
          otherwise authorised.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "9. International Data Transfers",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Fonder Digital is based in India and works with clients and
          individuals in different countries.
        </p>
        <p className="leading-relaxed mb-4">
          Your personal information may be stored, accessed, or processed in
          India or other countries where we or our service providers operate.
          These countries may have data protection laws that differ from those
          in your country of residence.
        </p>
        <p className="leading-relaxed mb-4">
          Where applicable, we take reasonable steps to ensure that
          international transfers of personal information are carried out in
          accordance with applicable laws and that appropriate safeguards are
          implemented when required.
        </p>
        <p className="leading-relaxed">
          Such safeguards may include contractual protections, data processing
          agreements, standard contractual clauses, or other legally recognised
          transfer mechanisms where applicable.
        </p>
      </>
    ),
  },
  {
    id: "client-data",
    title: "10. Client Data and Development Projects",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          When providing AI development, software development, web development,
          mobile application development, or other technology services, we may
          process data provided by clients or made available through their
          systems.
        </p>
        <p className="leading-relaxed mb-4">
          Such data may include business information, user information,
          application data, files, documents, technical information, or other
          materials necessary to perform the agreed services.
        </p>
        <p className="leading-relaxed mb-4">
          Where we process personal information on behalf of a client, our
          processing activities are governed by the applicable project
          agreement, service agreement, data processing terms, and instructions
          provided by the client.
        </p>
        <p className="leading-relaxed mb-4">
          We generally process such information only as necessary to provide the
          agreed services, maintain or troubleshoot systems, fulfil contractual
          obligations, or comply with applicable laws.
        </p>
        <p className="leading-relaxed mb-4">
          Clients are responsible for ensuring that they have the necessary
          rights, permissions, legal bases, and notices to provide personal
          information to us for processing.
        </p>
        <p className="leading-relaxed">
          Where appropriate, a separate Data Processing Agreement may govern the
          handling of personal information during a project.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "11. Data Retention",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          We retain personal information only for as long as reasonably
          necessary for the purposes for which it was collected, including
          providing services, maintaining business records, resolving disputes,
          enforcing agreements, meeting legal obligations, and protecting our
          legitimate business interests.
        </p>
        <p className="leading-relaxed mb-4">
          Our retention practices may include:
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          11.1 Website Inquiries
        </h3>
        <p className="leading-relaxed mb-4">
          Information submitted through contact forms or general inquiries may
          be retained for up to 12 months after the last meaningful
          communication, unless longer retention is necessary for an ongoing
          business relationship, legal obligation, dispute, or other lawful
          purpose.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          11.2 Client and Project Information
        </h3>
        <p className="leading-relaxed mb-4">
          Client information, project files, communications, contracts,
          technical records, and related materials may be retained for the
          duration of the business relationship and for an appropriate period
          afterward to fulfil contractual, legal, accounting, tax, security, and
          dispute-resolution requirements.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          11.3 Marketing Information
        </h3>
        <p className="leading-relaxed mb-4">
          Marketing contact information may be retained until you unsubscribe,
          withdraw consent where applicable, request deletion, or we determine
          that it is no longer necessary for the relevant purpose, subject to
          applicable legal requirements.
        </p>

        <h3 className="text-lg font-semibold text-foreground mb-3">
          11.4 Technical and Security Information
        </h3>
        <p className="leading-relaxed mb-4">
          Technical logs and security-related information may be retained for
          periods reasonably necessary to monitor, secure, maintain, and
          troubleshoot our website, systems, and services.
        </p>

        <p className="leading-relaxed">
          When personal information is no longer required, we will take
          reasonable steps to delete, destroy, anonymise, or otherwise dispose
          of it, subject to applicable legal requirements and legitimate
          retention needs.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "12. Your Privacy Rights",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Depending on your location and the privacy laws applicable to you, you
          may have certain rights regarding your personal information.
        </p>
        <p className="leading-relaxed mb-4">These rights may include:</p>
        <ul className="space-y-3 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            <strong className="text-foreground">Right of Access:</strong>
            <span className="text-muted ml-2">
              Request information about the personal information we hold about
              you.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Right to Correction:</strong>
            <span className="text-muted ml-2">
              Request correction of inaccurate or incomplete information.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Right to Deletion:</strong>
            <span className="text-muted ml-2">
              Request deletion of personal information, subject to applicable
              legal exceptions.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              Right to Withdraw Consent:
            </strong>
            <span className="text-muted ml-2">
              Withdraw consent where processing is based on consent.
            </span>
          </li>
          <li>
            <strong className="text-foreground">Right to Object:</strong>
            <span className="text-muted ml-2">
              Object to certain processing activities where applicable.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              Right to Restrict Processing:
            </strong>
            <span className="text-muted ml-2">
              Request restriction of certain processing activities where legally
              available.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              Right to Data Portability:
            </strong>
            <span className="text-muted ml-2">
              Request a copy of certain personal information in a portable
              format where applicable.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              Right to Opt Out of Marketing:
            </strong>
            <span className="text-muted ml-2">
              Unsubscribe from promotional communications at any time.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              Right to Lodge a Complaint:
            </strong>
            <span className="text-muted ml-2">
              Submit a complaint to the relevant data protection authority where
              permitted under applicable law.
            </span>
          </li>
        </ul>
        <p className="leading-relaxed mb-4 text-sm">
          These rights are not absolute and may be subject to limitations,
          exceptions, verification requirements, and applicable legal
          provisions.
        </p>
        <p className="leading-relaxed mb-4">
          We may need to verify your identity before responding to certain
          requests to protect your personal information.
        </p>
        <p className="leading-relaxed">
          To exercise your rights, please contact us using the details provided
          in Section 21 (Contact Us) of this Privacy Policy. We will review and
          respond to requests within the timeframes required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "marketing",
    title: "13. Marketing Communications",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          We may send business updates, newsletters, service announcements,
          technology insights, AI-related information, industry news, or
          promotional communications where permitted by applicable law.
        </p>
        <p className="leading-relaxed mb-4">
          Where consent is required, we will obtain it before sending such
          communications.
        </p>
        <p className="leading-relaxed mb-4">
          You can opt out of marketing emails at any time by:
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            Clicking the unsubscribe link included in the email, where
            available; or
          </li>
          <li>
            Contacting us directly and requesting that you be removed from
            marketing communications.
          </li>
        </ul>
        <p className="leading-relaxed mb-4">
          Opting out of marketing communications will not prevent us from
          sending non-promotional communications necessary for an ongoing
          project, contractual relationship, service delivery, security, or
          other legitimate business purposes.
        </p>
        <p className="leading-relaxed">
          We do not intend to send unsolicited marketing communications in
          violation of applicable laws.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "14. Data Security",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          We take reasonable technical, administrative, and organisational
          measures designed to protect personal information against unauthorised
          access, disclosure, alteration, loss, misuse, and destruction.
        </p>
        <p className="leading-relaxed mb-4">
          Depending on the nature of the information and the services involved,
          these measures may include:
        </p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>Access controls and permissions</li>
          <li>Secure account management</li>
          <li>Password protection</li>
          <li>Appropriate system and software updates</li>
          <li>Security monitoring and troubleshooting</li>
          <li>Secure communication practices</li>
          <li>Restricted access to client information</li>
          <li>Use of trusted service providers</li>
          <li>Data handling procedures</li>
        </ul>
        <p className="leading-relaxed mb-4">
          We periodically review our security practices and take reasonable
          steps to improve them.
        </p>
        <p className="leading-relaxed text-sm italic">
          However, no internet transmission, electronic storage system, or
          method of data processing can be guaranteed to be completely secure.
          We cannot guarantee absolute security of personal information.
        </p>
      </>
    ),
  },
  {
    id: "breaches",
    title: "15. Data Breaches and Security Incidents",
    content: (
      <>
        <p className="leading-relaxed">
          If we become aware of a security incident involving personal
          information under our responsibility, we will investigate the
          incident, take appropriate steps to contain and address it, and
          provide notifications to affected individuals, clients, authorities,
          or other parties where required by applicable law or contractual
          obligations.
        </p>
        <p className="mt-4 leading-relaxed">
          Where we process personal information on behalf of a client, we will
          handle relevant incidents in accordance with our contractual
          responsibilities and applicable legal requirements.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "16. Children's Privacy",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Our website, services, and business offerings are intended for
          businesses, professionals, entrepreneurs, and individuals who are
          legally able to engage with our services.
        </p>
        <p className="leading-relaxed mb-4">
          We do not knowingly collect personal information from children where
          such collection is prohibited by applicable law.
        </p>
        <p className="leading-relaxed mb-4">
          If we become aware that personal information has been collected from a
          child in circumstances where collection is not permitted, we will take
          reasonable steps to address the information, including deletion where
          appropriate and legally required.
        </p>
        <p className="leading-relaxed">
          Parents, guardians, or individuals who believe that a child has
          provided personal information to us may contact us using the details
          provided in this Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "17. Third-Party Websites and Links",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Our website may contain links to third-party websites, platforms,
          applications, services, or resources.
        </p>
        <p className="leading-relaxed mb-4">
          These third-party websites and services operate independently of
          Fonder Digital and may have their own privacy policies, terms, and
          practices.
        </p>
        <p className="leading-relaxed mb-4">
          We are not responsible for the privacy practices, security, content,
          or policies of third-party websites or services that we do not
          control.
        </p>
        <p className="leading-relaxed">
          We encourage you to review the privacy policy of any third-party
          website or service you visit or use.
        </p>
      </>
    ),
  },
  {
    id: "ai-processing",
    title: "18. Automated Processing and Artificial Intelligence",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          Fonder Digital may use artificial intelligence, automation, and
          related technologies in its website functionality, business
          operations, development processes, or service delivery.
        </p>
        <p className="leading-relaxed mb-4">
          Depending on the relevant feature or project, information may be
          processed using AI tools or automated systems to generate responses,
          analyse inputs, support development, improve functionality, or perform
          requested tasks.
        </p>
        <p className="leading-relaxed mb-4">
          We do not intend to use personal information collected through our
          website to make decisions producing legal or similarly significant
          effects about individuals solely through automated processing unless
          such processing is appropriately disclosed and permitted under
          applicable law.
        </p>
        <p className="leading-relaxed mb-4">
          Where AI-powered features involve third-party providers, the
          processing of information may also be subject to those providers'
          privacy practices and applicable agreements.
        </p>
        <p className="leading-relaxed text-sm italic">
          You should avoid submitting sensitive or confidential information
          through general AI-powered website features unless the feature is
          specifically designed and authorised to handle it.
        </p>
      </>
    ),
  },
  {
    id: "choices",
    title: "19. Your Choices and Privacy Controls",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          You may have choices regarding the information you provide and how it
          is used.
        </p>
        <p className="leading-relaxed mb-4">These may include:</p>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            Choosing whether to submit information through your contact forms.
          </li>
          <li>Choosing whether to book a meeting with us.</li>
          <li>
            Managing cookie preferences where cookie controls are available.
          </li>
          <li>Disabling cookies through your browser settings.</li>
          <li>Opting out of marketing communications.</li>
          <li>
            Requesting access, correction, deletion, or other applicable rights
            regarding your personal information.
          </li>
        </ul>
        <p className="leading-relaxed text-sm italic">
          Please note that refusing to provide certain information may limit our
          ability to respond to your inquiry, arrange a meeting, enter into a
          contract, or provide requested services.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "20. Changes to This Privacy Policy",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          We may update or revise this Privacy Policy from time to time to
          reflect changes in our services, business operations, technologies,
          privacy practices, legal requirements, or other relevant
          circumstances.
        </p>
        <p className="leading-relaxed mb-4">
          Any updated Privacy Policy will be published on this page, together
          with a revised "Last Updated" date.
        </p>
        <p className="leading-relaxed mb-4">
          Where required by applicable law, we will provide additional notice or
          obtain consent for material changes.
        </p>
        <p className="leading-relaxed">
          We encourage you to review this page periodically to remain informed
          about how we handle personal information.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "21. Contact Us",
    content: (
      <>
        <p className="leading-relaxed mb-4">
          If you have questions about this Privacy Policy, our privacy
          practices, the information we collect, or wish to exercise your
          privacy rights, please contact us:
        </p>
        <address className="not-italic leading-relaxed mb-4">
          <p className="font-medium">Fonder Digital</p>
          <p>Technology & AI Development Agency</p>
          <p>Noida, Uttar Pradesh, India</p>
        </address>
        <ul className="space-y-2 mb-6 pl-5 list-disc text-sm leading-relaxed">
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:info@fonderdigital.com"
              className="text-primary underline-offset-4 hover:underline"
            >
              info@fonderdigital.com
            </a>{" "}
            (general inquiries){" | "}
            <a
              href="mailto:support@fonderdigital.com"
              className="text-primary underline-offset-4 hover:underline"
            >
              support@fonderdigital.com
            </a>{" "}
            (support and privacy-related requests)
          </li>
          <li>
            <strong>Website:</strong>{" "}
            <a
              href="https://www.fonderdigital.com/"
              className="text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.fonderdigital.com/
            </a>
          </li>
        </ul>
        <p className="leading-relaxed mb-4">
          When submitting a privacy-related request, please include sufficient
          information for us to understand and respond to your request. We may
          ask you to verify your identity where reasonably necessary.
        </p>
        <p className="leading-relaxed">
          We will review and respond to privacy inquiries in accordance with
          applicable law.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-25 pb-5 sm:pt-25 sm:pb-14 lg:pt-34 lg:pb-14 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
              Legal
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl xl:text-6xl text-balance">
              Privacy
              <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
                Policy
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-2xl">
              Effective Date: November 29, 2026 &nbsp;|&nbsp; Last Updated:
              November 29, 2026
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sm:py-9 lg:py-12.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">
            {/* Table of Contents - Sticky Sidebar */}
            <aside className="lg:sticky lg:top-28 hidden lg:block">
              <nav aria-label="Privacy Policy table of contents">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-px w-7 bg-primary/55"
                    />
                    Contents
                  </span>
                </h2>
                <ul className="space-y-1.5 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block py-1.5 px-3 rounded-lg text-muted/80 hover:text-foreground hover:bg-primary/5 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="prose prose-slate max-w-none">
              <div className="space-y-12 lg:space-y-16">
                {sections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="relative scroll-mt-24"
                  >
                    <Reveal direction="up" delay={0.05}>
                      <h2 className="text-2xl font-extrabold tracking-tight text-foreground border-l-4 border-primary pl-4">
                        {section.title}
                      </h2>
                    </Reveal>
                    <Reveal direction="up" delay={0.1} className="mt-5">
                      <div className="text-sm leading-relaxed text-muted/90">
                        {section.content}
                      </div>
                    </Reveal>
                  </article>
                ))}
              </div>

              {/* Footer notice */}
              <div className="mt-16 pt-8 border-t border-border-subtle text-center">
                <p className="text-sm text-muted/60">
                  © {new Date().getFullYear()} Fonder Digital. All rights
                  reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
