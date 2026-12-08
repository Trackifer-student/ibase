export const privacyUpdated = 'December 8, 2026'
export const privacyContact = 'mailto:ibasesupportline@gmail.com'
export const privacySections = [
  { id: 'scope', title: 'Who operates IBase and what this covers', paragraphs: [
    'IBase is a free finance education website created and maintained by Zachary Blacher. This Privacy Policy explains how information is handled when you browse the site, study, save progress, use optional account sync, ask the lesson assistant a question or contact us.',
    'You can study without an account. This policy distinguishes information kept on your device from information processed by hosting, authentication, sync and AI providers. It covers IBase’s practices; external websites and providers also have their own privacy policies.'
  ] },
  { id: 'information', title: 'Information handled by the service', paragraphs: ['The information involved depends on the features you choose:'], bullets: [
    'Learning data: completed lessons, learning points, quiz scores and variants, review items, saved vocabulary, notes, unfinished answers and lesson position, recruiting checklists, daily technical and behavioral responses, AI workflow reviews and handoffs, Northstar company-case answers and reasoning, modeling activity and preferences such as your desk color.',
    'Optional account information: an account identifier, email address and profile information supplied through Google sign-in to Supabase Auth. This can include a display name or profile image if provided by Google. IBase does not receive your Google password.',
    'Assistant requests: the question you submit, limited recent conversation history, the selected lesson and step, and relevant course content. Anything you type into a question can become part of the request, including personal information you choose to enter.',
    'Technical information: network requests, IP address, browser or device information, timestamps, request status and performance or security information processed in delivering and protecting the site.',
    'Contact information: your email address, message and any attachments you choose to send to ibasesupportline@gmail.com. Support correspondence is processed through Gmail to respond to your request. Avoid sending unnecessary personal or confidential information.'
  ] },
  { id: 'local-storage', title: 'Browser storage and device-only study', paragraphs: [
    'Without enabled account sync, saved learning data is kept in local browser storage on your device. It is not automatically uploaded as a learning profile merely because you open a lesson. The site still makes ordinary hosting and analytics requests, and optional assistant requests are handled separately below.',
    'Browser storage supports returning to lessons, preserving unfinished answers where compatible, keeping notes and recording preferences. Your browser or device can remove this information. Private browsing, changing devices, storage limits or clearing site data can affect what remains available.',
    'Guest and signed-in learning profiles use separate device storage. The application can retain a signed-in account’s cached progress and sync state on the device for recovery. On shared devices, signing out alone should not be treated as erasing all locally cached learning information.'
  ] },
  { id: 'accounts', title: 'Optional Google sign-in and cloud sync', paragraphs: [
    'Google handles sign-in and Supabase provides account authentication and cloud progress storage. Signing in shares the identity information needed for those features. Authentication session information is stored in your browser so the service can recognize an existing session. The session is separate from an exported learning-progress backup.',
    'When you enable sync, a copy of the active account’s learning data, including saved notes and unfinished answers, can be sent to Supabase and associated with your account identifier. Sync can run automatically while enabled. The initial choice to merge guest progress determines whether that guest study data is included; choosing account progress only keeps the guest profile separate.',
    'An account cache that previously enabled sync can resume syncing when that account returns. Signing out returns to the guest profile and stops that signed-in sync session in the application. It does not delete the cloud account, its progress or every device cache. The optional progress and sync controls show the available choices.'
  ], links: [{ label: 'Google Privacy Policy', url: 'https://policies.google.com/privacy' }, { label: 'Supabase privacy information', url: 'https://supabase.com/privacy' }] },
  { id: 'purposes', title: 'Why information is used', paragraphs: ['Information is used to provide and maintain the features described in this policy:'], bullets: [
    'Save and restore learning work, show progress and apply your preferences.',
    'Authenticate an optional account and merge or synchronize its study data.',
    'Respond to submitted lesson-assistant questions and display relevant course references.',
    'Deliver the website, understand aggregate use and performance, prevent abuse and enforce request limits.',
    'Investigate reported problems and respond to support, correction or privacy requests.'
  ] },
  { id: 'assistant', title: 'The lesson assistant and local answer checks', paragraphs: [
    'Optional interview dictation uses your browser’s speech-recognition feature, which may process audio through its speech-service provider. IBase does not record or store audio; recognized text appears in the current practice answer. You can speak aloud without dictation or type instead. Optional question readout uses browser speech synthesis. The mock timer runs on your device.',
    'Written-answer grading and the course’s predefined quiz and worksheet checks run in the browser. They do not require sending your saved learning profile to an AI model. Draft answers can still be saved locally and included in optional cloud sync.',
    'If you submit a question to the optional lesson assistant, it is sent to IBase’s Cloudflare Worker with up to two recent user/assistant exchanges, the lesson identifier and step. For ordinary teaching steps, the Worker sends your question, that limited history and relevant course content to Cloudflare Workers AI to generate a reply. On practice-question steps, the Worker substitutes a generic teaching request and does not forward your question or history to the AI model.',
    'Saved notes, scores, vocabulary and your learning profile are not automatically added to assistant requests. However, if you type or paste that information into an assistant question, the submitted text is part of the request. Do not submit confidential documents, passwords, sensitive personal information or information you lack permission to share.',
    'Assistant conversations are held in page memory and are not saved by the IBase application to a chat database or browser storage. They reset when the lesson step is left or refreshed. This describes the application’s chat storage, not every operational record processed by the hosting or AI provider. Cloudflare’s published data-use policy explains its processing, operational metadata and exceptions; consult that policy rather than assuming every type of record has the same retention period.',
    'For request limiting, the Worker derives a daily hash from the request IP address and UTC date. This is a network-based abuse control, not a promise of anonymity; users on a shared network can share a limit. The hosting provider necessarily processes the request IP to deliver the service.'
  ], links: [{ label: 'Cloudflare Workers AI data usage', url: 'https://developers.cloudflare.com/workers-ai/platform/data-usage/' }] },
  { id: 'analytics', title: 'Analytics, cookies and similar technology', paragraphs: [
    'IBase includes Cloudflare Web Analytics to understand page use and performance. Its beacon sends page-view and performance information to Cloudflare. It is separate from the notes and progress stored by the learning application. Cloudflare describes this product as not using cookies or browser fingerprinting to track people across websites.',
    'The current site does not run targeted advertising or sell personal information. Hosting, analytics, optional authentication, sync and submitted assistant questions involve the processing described here.',
    'IBase uses browser local storage for learning data and optional authentication/session state. Local storage is different from a cookie, but it still stores information on your device. Google, GitHub and other external services can use their own cookies or storage when you visit or sign in to them. Browser settings can clear or restrict storage; doing so may affect saved progress or sign-in.'
  ], links: [{ label: 'Cloudflare Web Analytics information', url: 'https://developers.cloudflare.com/web-analytics/' }] },
  { id: 'sharing', title: 'Providers and other disclosures', paragraphs: [
    'Cloudflare provides hosting, request delivery, security, Web Analytics and the optional Workers AI assistant. Supabase provides optional account authentication and cloud progress storage. Google provides optional sign-in. Google’s Gmail service processes email correspondence sent to the support address. Each receives the information needed for the relevant feature rather than a single shared learning profile for every provider.',
    'Saved cloud progress is intended to be accessed through the account it belongs to; the site does not publish your synced notes as public course content. Providers and authorized operators may process information to operate, secure and support their services. Do not treat cloud storage or a support request as a way to share confidential employer or client material.',
    'Information may also need to be disclosed when required by applicable law or a valid legal process, or where necessary to investigate abuse and protect the service or the rights and safety of others. Any such handling remains subject to applicable requirements.'
  ], links: [{ label: 'Cloudflare Privacy Policy', url: 'https://www.cloudflare.com/privacypolicy/' }, { label: 'Google Privacy Policy (including Gmail)', url: 'https://policies.google.com/privacy' }] },
  { id: 'retention', title: 'How long information can remain', paragraphs: [
    'Browser learning data generally remains until you replace or remove it, your browser removes it, or the application changes how it is stored. Account caches and downloaded backup files are separate copies. Signing out, deleting one backup or clearing one browser does not necessarily remove other copies.',
    'Synced progress can remain associated with your account after you close the site or stop studying. The current application does not provide a self-service cloud-account deletion button. Use the contact route below to request account or cloud-progress deletion and arrange appropriate identity verification.',
    'Support emails may remain in the support mailbox as needed to address requests, maintain relevant records and meet applicable obligations. Contact us about deletion of correspondence. IBase does not save assistant conversations as a persistent chat history in the application. Hosting, authentication, security, analytics and provider backup records can follow different retention processes. Removal of provider backups and operational records follows the applicable provider processes and legal retention requirements.'
  ] },
  { id: 'choices', title: 'Your choices and control', paragraphs: ['You can choose how much of the optional service to use:'], bullets: [
    'Study without an account and leave optional cloud sync unused.',
    'Keep the lesson assistant closed and do not submit questions to it.',
    'Edit your notes and supported learning preferences in the application.',
    'Export a progress backup before moving devices, importing another backup or clearing site data. Store it privately; it can contain your notes and unfinished answers.',
    'Sign out of the optional account, clear this site’s browser data and remove backup files you no longer want. Clearing browser data does not delete a cloud copy.',
    'Use the contact route below for cloud-account or progress-deletion requests. Do not post account identifiers, email addresses, identity documents or other sensitive details publicly.'
  ] },
  { id: 'rights', title: 'Privacy requests and applicable rights', paragraphs: [
    'Depending on where you live and which laws apply, you may have rights to request access to, correction of, a copy of or deletion of personal information, or to object to or restrict particular processing. These rights can have conditions and exceptions. Nothing in this policy limits rights provided by applicable law.',
    'To raise a privacy request, email ibasesupportline@gmail.com with a brief description of your request. Appropriate verification may be needed before account information can be disclosed, corrected or deleted. Do not email passwords or authentication codes; we will explain any necessary verification steps. Requests are reviewed and handled in accordance with applicable requirements.',
    'Where applicable, you may also contact the relevant privacy or data-protection authority. Requests about information controlled independently by Google, GitHub or another provider may need to be made directly to that provider.'
  ] },
  { id: 'security', title: 'Security and international processing', paragraphs: [
    'The service uses HTTPS connections for its hosted application and configured authentication and sync endpoints. Optional account access and database access controls are designed to separate account progress. Exported progress backups exclude authentication tokens. These measures reduce risk but do not guarantee that information cannot be lost, accessed improperly or affected by a security incident.',
    'Keep your sign-in account secure, use care on shared devices and avoid putting sensitive information in study notes, questions or public support posts. Browser storage can be accessible to someone using your browser profile or device.',
    'Providers may process information using infrastructure outside your state or country. Their service terms, data-processing arrangements and privacy policies explain their processing. Processing locations and safeguards depend on the provider and service configuration.'
  ] },
  { id: 'children', title: 'Students and children’s information', paragraphs: [
    'IBase is designed for students learning finance and preparing for college recruiting and analyst work. It is not designed as a service for children under 13 and does not provide a parental-consent workflow.',
    'Do not submit personal information about a child under 13 through notes, assistant questions or public support issues. If you are a parent or guardian and believe a child has provided personal information that requires attention, use the contact route below to request a private follow-up without posting the child’s information publicly. Any resulting request will need appropriate review under applicable requirements.'
  ] },
  { id: 'changes', title: 'Changes to this policy', paragraphs: [
    'The date at the top identifies this version. This policy will be updated before a material change to the ways IBase collects, uses or shares personal information. Additional notice or consent will be provided where applicable law requires it.',
    'Review this page when choosing optional features or returning after an update. Provider policies can change independently; the linked provider pages describe their current practices.'
  ] },
  { id: 'contact', title: 'Contact and privacy questions', paragraphs: [
    'For questions about this policy, privacy requests or support, email ibasesupportline@gmail.com. No GitHub account is required.',
    'Include a brief description and only the information needed to respond. Do not send passwords, authentication codes, confidential documents or unnecessary sensitive information. The Terms and Conditions explain the conditions for using the service.'
  ] },
]
