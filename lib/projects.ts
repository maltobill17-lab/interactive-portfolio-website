export interface Project {
  id: number;
  title: string;
  description: string;
  images: string[];
  badges: string[];
  // detail overlay fields
  tools?: string[];
  categories?: string[];
  challenge?: string;
  solution?: string;
  results?: string;
  tagline?: string;
}

export const GHL_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'GHL Calendar Setup',
    description:
      'Fully configured GoHighLevel calendar system with booking rules, availability windows, and automated confirmation messages — ready for client scheduling from day one.',
    images: [
      '/project-images/ghl/p1-calendars-1.png',
      '/project-images/ghl/p1-calendars-2.png',
    ],
    badges: ['Booking automation', 'Custom availability', '100% configured'],
    tools: ['GoHighLevel'],
    categories: ['Scheduling', 'CRM', 'Client Management'],
    challenge:
      'Service businesses managed bookings through manual back-and-forth, missed appointments, and struggled to enforce availability rules consistently.',
    solution:
      'Fully configured GHL calendar system with custom availability, booking buffers, service-type routing, automated confirmations and reminders — integrated with CRM pipeline.',
    results:
      'Eliminated scheduling conflicts and no-shows; all bookings flow automatically into CRM and trigger appropriate follow-up sequences.',
    tagline: 'Every booking, perfectly orchestrated',
  },
  {
    id: 2,
    title: 'GHL Custom Forms',
    description:
      'Beautifully designed GoHighLevel forms for lead capture, intake, and surveys — each wired to CRM pipelines and automated follow-up sequences on submission.',
    images: [
      '/project-images/ghl/p2-forms-1.png',
      '/project-images/ghl/p2-forms-2.png',
      '/project-images/ghl/p2-forms-3.png',
    ],
    badges: ['Lead capture', 'CRM-connected', '100% automated'],
    tools: ['GoHighLevel'],
    categories: ['Lead Capture', 'CRM', 'Forms', 'Automation'],
    challenge:
      'Disconnected form tools required manual data entry and caused lead leakage between form submission and follow-up.',
    solution:
      'Custom GHL forms for lead capture, client intake, and surveys — wired to CRM pipelines, triggering automated sequences and notifications on submission.',
    results:
      'Seamless lead capture with zero manual entry, instant pipeline updates, and follow-up sequences starting within seconds of submission.',
    tagline: 'Every form submission, a new opportunity',
  },
  {
    id: 3,
    title: 'GHL Sales Funnels',
    description:
      'High-converting sales funnels built in GoHighLevel for two industries — Car Service Cleaning and Skin Care — each with optimized landing pages and automated follow-ups.',
    images: [
      '/project-images/ghl/p3-funnels-1.png',
      '/project-images/ghl/p3-funnels-2.png',
      '/project-images/ghl/p3-funnels-3.png',
    ],
    badges: ['Multi-industry', 'Conversion-optimized', '100% automated'],
    tools: ['GoHighLevel'],
    categories: ['Sales Funnel', 'Landing Pages', 'Conversion', 'Marketing'],
    challenge:
      'Two service businesses (car cleaning, skin care) needed high-converting funnels integrated with their CRM but lacked the technical resources to build them.',
    solution:
      'Complete GHL sales funnels for both: landing pages, offer pages, and thank-you pages — conversion-optimized and connected to automated lead nurturing sequences.',
    results:
      'Both businesses saw immediate improvement in lead capture quality, with all funnel leads entering automated CRM workflows driving higher booking rates.',
    tagline: 'Funnels that convert and follow up automatically',
  },
  {
    id: 4,
    title: 'GHL Website Builds',
    description:
      'Professional websites built directly inside GoHighLevel for a Car Detailing business and multiple client brands — mobile-responsive, SEO-ready, and integrated with CRM.',
    images: [
      '/project-images/ghl/p4-website-1.png',
      '/project-images/ghl/p4-website-2.png',
      '/project-images/ghl/p4-website-3.png',
      '/project-images/ghl/p4-website-4.png',
    ],
    badges: ['Multi-client', 'CRM-integrated', 'Mobile-responsive'],
    tools: ['GoHighLevel'],
    categories: ['Web Design', 'CRM', 'Marketing', 'Lead Generation'],
    challenge:
      'Small business owners needed professional websites integrated with their CRM — off-the-shelf solutions didn\'t connect to their existing GHL setup.',
    solution:
      'Multiple client websites built directly inside GHL — car detailing and professional service brands — mobile-responsive, SEO-structured, integrated with CRM pipelines and forms.',
    results:
      'Professional web presence that actively captures leads into the CRM pipeline, with no third-party integration overhead.',
    tagline: 'Websites that work for your CRM',
  },
  {
    id: 5,
    title: 'GHL Workflow Automation',
    description:
      'End-to-end GoHighLevel workflows automating lead nurturing, follow-up sequences, pipeline stage triggers, and internal notifications — keeping deals moving without manual effort.',
    images: [
      '/project-images/ghl/p5-automation-1.png',
      '/project-images/ghl/p5-automation-2.png',
      '/project-images/ghl/p5-automation-3.png',
      '/project-images/ghl/p5-automation-4.png',
    ],
    badges: ['Pipeline automation', 'Lead nurturing', '100% automated'],
    tools: ['GoHighLevel'],
    categories: ['Workflow Automation', 'CRM', 'Lead Nurturing', 'Marketing'],
    challenge:
      'Businesses had GHL set up but weren\'t using automation — leads sat idle, follow-ups were missed, pipeline stages didn\'t trigger next steps.',
    solution:
      'Comprehensive GHL workflows automating lead nurturing, pipeline-stage triggers, internal notifications, re-engagement campaigns, and appointment reminders across the full client lifecycle.',
    results:
      'Dramatically reduced lead fall-off through the pipeline, with automated touchpoints ensuring no lead went cold and every stage triggered the right action.',
    tagline: 'Your pipeline, always moving forward',
  },
];

export const N8N_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'AI Facebook Chatbot',
    description:
      'An AI-powered Facebook Messenger bot built on n8n that handles customer inquiries, answers FAQs, and escalates complex issues to human agents automatically.',
    images: ['/project-images/n8n/p1-fb-chatbot.png'],
    badges: ['AI chatbot', 'Facebook Messenger', '100% automated'],
    tools: ['n8n', 'OpenAI', 'Facebook Messenger API'],
    categories: ['Chatbot', 'AI', 'Social Media', 'Customer Service'],
    challenge:
      'Businesses missed leads and inquiries on Facebook Messenger because they couldn\'t respond instantly or consistently around the clock.',
    solution:
      'n8n workflow connects Messenger to an AI engine — handles FAQs from a knowledge base, captures lead data, and escalates complex queries to humans with full context.',
    results:
      'Achieved 24/7 Messenger coverage, capturing leads that would have been missed and significantly reducing manual message handling.',
    tagline: 'Always on, always responsive',
  },
  {
    id: 2,
    title: 'AI Social Media Content Creator',
    description:
      'Generates platform-optimized social media posts using AI, complete with unique captions and hashtags, then schedules and publishes across channels hands-free.',
    images: ['/project-images/n8n/p2-social-media.png'],
    badges: ['AI-generated', 'Multi-platform', '100% automated'],
    tools: ['n8n', 'OpenAI', 'Buffer', 'Instagram', 'LinkedIn', 'Facebook'],
    categories: ['Content Creation', 'AI', 'Social Media'],
    challenge:
      'Creating platform-optimized content across multiple channels consumed disproportionate resources while output remained generic and inconsistent.',
    solution:
      'n8n workflow generates unique, platform-tailored posts using AI with hashtag strategies, then schedules and publishes across all connected channels automatically.',
    results:
      'Tripled posting frequency while reducing content creation time by 80%+, with measurably higher engagement on AI-optimized posts.',
    tagline: 'Content that works as hard as you do',
  },
  {
    id: 3,
    title: 'AI Smart Telegram Calendar Sync',
    description:
      'A Telegram bot that reads natural-language scheduling messages, creates calendar events intelligently, and sends instant confirmations — zero manual input.',
    images: ['/project-images/n8n/p3-telegram-calendar.png'],
    badges: ['Telegram bot', 'Calendar sync', '100% automated'],
    tools: ['n8n', 'Telegram Bot API', 'Google Calendar', 'OpenAI'],
    categories: ['Productivity', 'Scheduling', 'AI', 'Chatbot'],
    challenge:
      'Professionals context-switched between Telegram and calendar to manually create events from conversation, losing time and occasionally missing bookings.',
    solution:
      'n8n Telegram bot reads scheduling messages in natural language, AI extracts event details, creates Google Calendar events, and sends instant confirmation in-chat.',
    results:
      'Event creation dropped to seconds with zero manual calendar access, virtually eliminating missed bookings from Telegram conversations.',
    tagline: 'Schedule anything, just by saying it',
  },
  {
    id: 4,
    title: 'AI-Powered Short Video Generator',
    description:
      'Turns written content into short-form videos with AI-generated scripts, voiceovers, and visuals — ready to publish on Reels, TikTok, and YouTube Shorts.',
    images: ['/project-images/n8n/p4-short-video.png'],
    badges: ['AI video', 'Short-form', '100% automated'],
    tools: ['n8n', 'OpenAI', 'ElevenLabs', 'Creatomate'],
    categories: ['Video Production', 'AI', 'Content Creation'],
    challenge:
      'Brands struggled to maintain a consistent short-form presence due to the time and cost of traditional scripting, voiceover, and editing for every piece.',
    solution:
      'n8n takes a topic, generates an AI script, synthesizes professional voiceover via ElevenLabs, renders the video with Creatomate, and outputs a publish-ready short.',
    results:
      'Reduced video production time from days to minutes — enabling daily Reels, TikToks, and Shorts with zero production overhead.',
    tagline: 'Studio-quality videos, fully automated',
  },
  {
    id: 5,
    title: 'ASMR Video Creator',
    description:
      'Automates ASMR-style video production using AI audio synthesis and visual composition, outputting upload-ready content for YouTube on a set schedule.',
    images: ['/project-images/n8n/p5-asmr-video.png'],
    badges: ['AI audio/video', 'YouTube-ready', '100% automated'],
    tools: ['n8n', 'OpenAI', 'ElevenLabs', 'Creatomate'],
    categories: ['Video Production', 'AI', 'Content Creation', 'YouTube'],
    challenge:
      'ASMR creators needed high-volume themed content but faced repetitive, time-consuming production workflows for every upload.',
    solution:
      'n8n automation generates ASMR scripts, synthesizes calming audio via ElevenLabs, pairs with curated visuals via Creatomate, and produces upload-ready YouTube videos on schedule.',
    results:
      'Enabled consistent ASMR publishing with zero manual production effort, maintaining upload frequency and growing subscriber engagement.',
    tagline: 'Relaxing content, created on demand',
  },
  {
    id: 6,
    title: 'AI Voice Receptionist (VAPI + n8n)',
    description:
      'A real-time AI voice receptionist powered by VAPI and n8n — answers inbound calls, qualifies leads, books appointments, and routes urgent inquiries instantly.',
    images: [
      '/project-images/n8n/p6-voice-receptionist-1.png',
      '/project-images/n8n/p6-voice-receptionist-2.png',
    ],
    badges: ['Voice AI', 'VAPI + n8n', '100% automated'],
    tools: ['n8n', 'VAPI', 'OpenAI', 'Google Calendar', 'Twilio'],
    categories: ['Voice AI', 'Lead Qualification', 'Scheduling', 'AI'],
    challenge:
      'Small businesses missed inbound calls off-hours and had no system to qualify leads or book appointments without a dedicated receptionist.',
    solution:
      'VAPI + n8n build a conversational AI voice receptionist — answers calls, qualifies leads with dynamic questions, books into Google Calendar, and routes urgent calls in real time.',
    results:
      'Achieved 100% call answer rate with qualified leads booked directly into the calendar, dramatically reducing missed opportunities and front-desk costs.',
    tagline: 'Your business never misses a call',
  },
  {
    id: 7,
    title: 'AI Receptionist',
    description:
      'Handles inbound messages, responds to common questions, captures lead details, and schedules follow-ups — a tireless digital front-desk with no human intervention.',
    images: ['/project-images/n8n/p7-ai-receptionist.png'],
    badges: ['AI receptionist', 'Lead capture', '100% automated'],
    tools: ['n8n', 'OpenAI', 'Twilio', 'Airtable'],
    categories: ['AI', 'Lead Capture', 'Communication', 'CRM'],
    challenge:
      'Inbound inquiries across email and chat fell through the cracks — unanswered, unlogged, unrouted — costing businesses leads and damaging reputation.',
    solution:
      'n8n AI receptionist monitors channels, responds instantly to common questions, captures lead info into Airtable, and schedules follow-ups with the right team member.',
    results:
      'Zero missed inquiries, lead response time under 60 seconds, and every conversation logged and acted on automatically.',
    tagline: 'No lead left behind',
  },
  {
    id: 8,
    title: 'Auto Post AI Images to Facebook',
    description:
      'Generates unique AI artwork on a schedule and publishes it to a Facebook Page with AI-written captions, driving consistent engagement without lifting a finger.',
    images: ['/project-images/n8n/p8-auto-post-facebook.png'],
    badges: ['AI imagery', 'Auto-post', '100% automated'],
    tools: ['n8n', 'OpenAI DALL-E', 'Facebook Graph API'],
    categories: ['Social Media', 'AI', 'Content Automation', 'Facebook'],
    challenge:
      'Brands needed a regular, visually engaging Facebook presence but lacked budget or bandwidth for consistent graphic design and copywriting.',
    solution:
      'n8n uses DALL-E to generate on-brand AI artwork on schedule, writes matching captions with AI, and publishes directly to the Facebook Page via Graph API.',
    results:
      'Daily unique AI-generated visuals with matching copy, increasing page engagement while eliminating graphic design costs entirely.',
    tagline: 'Unique visuals, posted daily, automatically',
  },
  {
    id: 9,
    title: 'AI-Powered UGC Creator',
    description:
      'Produces UGC-style videos and posts using AI, mimicking authentic testimonials and reviews for social media campaigns — without needing real creators.',
    images: ['/project-images/n8n/p9-ugc-creator.png'],
    badges: ['UGC-style', 'AI content', '100% automated'],
    tools: ['n8n', 'OpenAI', 'ElevenLabs', 'Creatomate'],
    categories: ['Content Creation', 'AI', 'Marketing', 'Video'],
    challenge:
      'E-commerce brands needed UGC-style testimonial videos for social proof but couldn\'t source authentic creators quickly or affordably for every product.',
    solution:
      'n8n generates UGC-style scripts with AI, synthesizes realistic voiceovers via ElevenLabs, assembles the video with Creatomate — outputting authentic-looking testimonial content at scale.',
    results:
      'Brands now produce dozens of UGC-style videos per week at a fraction of traditional creator costs, with full messaging control.',
    tagline: 'Authentic-looking content, AI-powered',
  },
  {
    id: 10,
    title: 'AI Research & Fact Validation Expert',
    description:
      'A multi-agent AI workflow that conducts deep web research, cross-validates facts across sources, and outputs structured reports — eliminating hours of manual research.',
    images: [
      '/project-images/n8n/p10-research-expert-1.png',
      '/project-images/n8n/p10-research-expert-2.png',
      '/project-images/n8n/p10-research-expert-3.png',
    ],
    badges: ['AI research', 'Fact validation', '3-view workflow'],
    tools: ['n8n', 'OpenAI', 'Perplexity AI', 'Google Search API'],
    categories: ['Research', 'AI', 'Fact-Checking', 'Productivity'],
    challenge:
      'Research and content teams spent hours manually cross-referencing sources, fact-checking claims, and compiling findings — slow and error-prone.',
    solution:
      'Multi-agent n8n workflow accepts a topic, runs parallel web searches, AI extracts and cross-validates facts from multiple sources, outputs structured report with citations.',
    results:
      'Research time cut by up to 80%, fact accuracy improved through multi-source validation, teams now produce research-backed content at 5× previous velocity.',
    tagline: 'Research in minutes, not hours',
  },
];

export const MAKE_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Xero Report Sync to Asana',
    description:
      'Automatically fetches financial reports from Xero and uploads them as Asana task attachments, keeping project managers updated without lifting a finger.',
    images: ['/project-images/make/p1-xero-asana.png'],
    badges: ['Finance sync', 'Xero + Asana', '100% automated'],
    tools: ['Make.com', 'Xero', 'Asana'],
    categories: ['Finance', 'Project Management', 'Sync'],
    challenge:
      'Project managers manually downloaded Xero reports and uploaded them to Asana — tedious, delay-prone, and often out of date.',
    solution:
      'Make.com scenario fetches latest Xero reports on schedule and uploads them as Asana task attachments, keeping all stakeholders current automatically.',
    results:
      'Eliminated manual report handling, saved hours of weekly admin, and ensured real-time financial visibility in Asana.',
    tagline: 'Finance data where your team already works',
  },
  {
    id: 2,
    title: 'AI Gmail Attachment Processor',
    description:
      'Monitors incoming Gmail messages, extracts attachments, and uses AI to process, categorize, and route documents — no manual sorting required.',
    images: ['/project-images/make/p2-gmail-attachment.png'],
    badges: ['AI-powered', 'Email automation', '100% automated'],
    tools: ['Make.com', 'Gmail', 'OpenAI', 'Google Drive'],
    categories: ['Email Automation', 'AI', 'Document Processing'],
    challenge:
      'Teams manually opened emails, downloaded attachments, classified documents, and routed them — consuming hours of daily admin time with inconsistent results.',
    solution:
      'Make.com monitors Gmail, extracts attachments, uses AI to categorize each document by type and urgency, then routes it to the correct destination automatically.',
    results:
      'Eliminated manual document sorting entirely — processing time dropped from hours to seconds per attachment with consistent AI accuracy.',
    tagline: 'Your inbox, intelligently sorted',
  },
  {
    id: 3,
    title: 'AI Social Media Content Engine',
    description:
      'Generates and publishes fresh, AI-written social media posts daily across multiple platforms, eliminating manual content creation entirely.',
    images: ['/project-images/make/p3-social-media.png'],
    badges: ['Daily AI posts', 'Multi-platform', '100% automated'],
    tools: ['Make.com', 'OpenAI', 'Facebook', 'Instagram', 'LinkedIn'],
    categories: ['Content', 'Social Media', 'AI', 'Automation'],
    challenge:
      'Marketing teams spent hours writing platform-specific posts and struggled to maintain a consistent publishing schedule across multiple channels.',
    solution:
      'Make.com scenario generates fresh AI-written posts daily, adapts them per platform\'s format and tone, then publishes automatically on schedule.',
    results:
      'Maintained daily posting cadence across all platforms with zero manual effort, freeing the team for strategy while boosting posting frequency.',
    tagline: 'Fresh content, every day, on autopilot',
  },
  {
    id: 4,
    title: 'AI Customer Support Agent',
    description:
      'An AI agent that handles incoming Zendesk support tickets, drafts intelligent responses, and routes complex cases to the right team members automatically.',
    images: ['/project-images/make/p4-customer-support.png'],
    badges: ['AI agent', 'Zendesk', '100% automated'],
    tools: ['Make.com', 'OpenAI', 'Zendesk'],
    categories: ['Customer Support', 'AI', 'Ticketing'],
    challenge:
      'Support teams were overwhelmed with repetitive tickets, causing slow reply times and agent burnout — especially for predictable, common inquiries.',
    solution:
      'Make.com + Zendesk integration uses an AI agent to analyze tickets, draft intelligent responses, and route complex cases to the right human agent.',
    results:
      'Dramatically reduced first-response times, resolved a large share of tickets without human touch, and freed agents for high-value interactions.',
    tagline: 'Support that never sleeps',
  },
  {
    id: 5,
    title: 'Smart Booking & Availability System',
    description:
      'End-to-end booking automation: checks real-time availability by time preference, initializes reservation variables, and handles cancellation flows seamlessly.',
    images: [
      '/project-images/make/p5-booking-1.png',
      '/project-images/make/p5-booking-2.png',
      '/project-images/make/p5-booking-3.png',
    ],
    badges: ['3-view workflow', 'Smart scheduling', '100% automated'],
    tools: ['Make.com', 'Google Calendar', 'Twilio', 'Airtable'],
    categories: ['Scheduling', 'Booking', 'Automation'],
    challenge:
      'Manual booking systems caused double-bookings, availability confusion, and slow cancellation handling — losing clients and damaging reputation.',
    solution:
      'Multi-flow Make.com scenario checks real-time availability by time preference, initializes booking variables dynamically, and handles cancellations without human involvement.',
    results:
      'Eliminated booking conflicts, reduced cancellation processing to near-zero, and boosted satisfaction with instant confirmations.',
    tagline: 'Bookings handled, every step of the way',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Content Repurposing Automation',
    description:
      'Watches Google Drive for new files, generates AI transcriptions and blog posts, then auto-publishes to Facebook, LinkedIn, and Instagram.',
    images: ['/project-images/zapier/p1-content-repurposing.png'],
    badges: ['~7 hrs/week saved', '3 platforms', '100% automated'],
    tools: ['Zapier', 'AI by Zapier', 'Google Drive', 'Facebook', 'LinkedIn', 'Instagram'],
    categories: ['Content', 'Automation', 'Multi-Platform', 'Distribution'],
    challenge:
      'Content creators manually reformatted and reposted content across platforms — inconsistent branding, wasted hours, delayed distribution.',
    solution:
      'Zapier workflow watches Google Drive for new files, generates AI transcriptions and blog posts, then auto-publishes to Facebook, LinkedIn, and Instagram with platform-specific formatting via their APIs.',
    results:
      'Cut repurposing time by ~90%, reaching all platforms simultaneously while saving ~7 hrs/week with consistent brand voice.',
    tagline: 'Seamless content distribution across channels',
  },
  {
    id: 2,
    title: 'Asana CRM Automation',
    description:
      'Monitors Asana task updates across 5 deal stages and triggers tailored email sequences, Drive folder creation, and daily & weekly task digests.',
    images: [
      '/project-images/zapier/p2-asana-crm-1.png',
      '/project-images/zapier/p2-asana-crm-2.png',
      '/project-images/zapier/p2-asana-crm-3.png',
    ],
    badges: ['5 status paths', '~11 hrs/week saved', '100% automated'],
    tools: ['Zapier', 'Asana', 'Gmail', 'Google Drive'],
    categories: ['CRM', 'Email Automation', 'Project Management'],
    challenge:
      'Sales teams manually sent emails and created Drive folders for each deal stage change — hours of repetitive admin per week.',
    solution:
      '5-path Zapier automation monitors Asana deal stages, triggers tailored Gmail sequences, auto-creates Drive folders, and sends daily & weekly digest emails.',
    results:
      'Eliminated CRM admin overhead, saving ~11 hrs/week with zero missed follow-ups across all 5 pipeline stages.',
    tagline: 'Your CRM running on autopilot',
  },
  {
    id: 3,
    title: 'Lead Qualification Workflow',
    description:
      'Captures leads via webhook, enriches them with Apollo data, scores by priority, then routes to the sales team with AI-drafted outreach via Slack and Gmail.',
    images: ['/project-images/zapier/p3-lead-qualification.png'],
    badges: ['AI-enriched', '~9 hrs/week saved', '100% automated'],
    tools: ['Zapier', 'Apollo', 'Slack', 'Gmail', 'Google Sheets'],
    categories: ['Lead Generation', 'AI', 'Sales Automation'],
    challenge:
      'Sales reps spent hours researching leads, manually scoring them, and writing individual outreach emails — only to find many unqualified.',
    solution:
      'Webhook captures leads → Apollo enriches company data → AI scores High/Low priority → high-priority leads go to Google Sheets, Slack, and AI-drafted Gmail outreach.',
    results:
      'Saved ~9 hrs/week, raised high-priority response rates, and eliminated manual research entirely.',
    tagline: 'Let the right leads find you',
  },
  {
    id: 4,
    title: 'Employee Onboarding Automation',
    description:
      'Triggered on button click — schedules calendar events, adds the hire to onboarding sessions, sends a Slack welcome, provisions Okta access, and emails an AI-written welcome message.',
    images: ['/project-images/zapier/p4-employee-onboarding.png'],
    badges: ['8-step flow', '~4 hrs/hire saved', '100% automated'],
    tools: ['Zapier', 'Google Calendar', 'Slack', 'Okta', 'Gmail', 'ChatGPT'],
    categories: ['HR Automation', 'Onboarding', 'AI'],
    challenge:
      'HR spent 4+ hours per hire on manual onboarding tasks — calendar invites, Slack messages, system access, and welcome emails all done one by one.',
    solution:
      '8-step Zapier flow triggered by button click: schedules calendar, Slack welcome, provisions Okta, generates personalized ChatGPT welcome email, sends via Gmail.',
    results:
      'Reduced per-hire onboarding setup from ~4 hours to minutes, with a consistent, professional experience for every new employee.',
    tagline: 'First impressions automated, every time',
  },
  {
    id: 5,
    title: 'Help Desk Ticket Automation',
    description:
      'Picks up new support tickets from Zapier Tables, uses ChatGPT to summarize and categorize them, then dispatches routed responses via Gmail automatically.',
    images: ['/project-images/zapier/p5-helpdesk-tickets.png'],
    badges: ['AI-summarized', '~6 hrs/week saved', '100% automated'],
    tools: ['Zapier', 'Zapier Tables', 'ChatGPT', 'Gmail'],
    categories: ['Support Automation', 'AI', 'Ticketing'],
    challenge:
      'Support agents manually read, categorized, and routed every ticket — slow, error-prone triage causing delayed responses and inconsistent handling.',
    solution:
      'New Zapier Tables tickets are automatically summarized and categorized by ChatGPT, then dispatched via Gmail to the right team — no human triage needed.',
    results:
      'Saved ~6 hrs/week, cut response times, and eliminated miscategorized tickets entirely.',
    tagline: 'Every ticket handled before you notice it',
  },
  {
    id: 6,
    title: 'Scheduling & Notification System',
    description:
      'Fires on Calendly bookings — sends instant email confirmations and Slack alerts, then delivers timed reminder sequences to eliminate no-shows.',
    images: ['/project-images/zapier/p6-scheduling.png'],
    badges: ['Zero no-shows', 'Multi-channel', '100% automated'],
    tools: ['Zapier', 'Calendly', 'Gmail', 'Slack'],
    categories: ['Scheduling', 'Notifications', 'Client Communication'],
    challenge:
      'Businesses lost clients to no-shows because confirmations were sent manually and reminders were routinely forgotten.',
    solution:
      'Calendly bookings trigger instant email + Slack confirmations, then timed pre-meeting reminder sequences for both host and attendee automatically.',
    results:
      'Zero no-shows since deployment with professional, timely communications — zero manual effort required.',
    tagline: 'No-shows eliminated, every booking confirmed',
  },
];
