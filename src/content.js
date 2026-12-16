// All the words and contact details on the site live here.
// Change a service, phone number or page title in this file and rebuild.

export const business = {
  name: 'Mozy IT',
  legalName: 'Mozy Information Technology (Pty) Ltd',
  email: 'mozy.infotech@gmail.com',
  phone: '061 402 4333',
  phoneIntl: '+27614024333',
  whatsapp: '27614024333',
  address: 'Mandela Park, Phuthaditjhaba, Free State',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mandela+Park+Phuthaditjhaba+Free+State',
  facebook: 'https://www.facebook.com/profile.php?id=61562549380637',
  formEndpoint: 'https://formspree.io/f/mrblzwkp',
};

export const whatsappLink = (text = 'Hi Mozy IT, I need some help with ') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

export const businessServices = [
  {
    id: 'it-support',
    title: 'IT support and repairs',
    topic: 'IT support and repairs',
    text: 'When a computer, laptop or printer stops working, we find the fault and fix it. We also do routine maintenance so that fewer things break.',
    items: ['Hardware and software faults', 'Virus removal', 'Windows reinstalls and driver problems', 'Routine maintenance'],
  },
  {
    id: 'remote-support',
    title: 'Remote support',
    topic: 'remote support',
    text: 'Many problems don’t need a visit. With your permission we connect to your computer over the internet and fix it while you watch.',
    items: ['TeamViewer or AnyDesk', 'Software and settings problems', 'Printer and email setup'],
  },
  {
    id: 'networks',
    title: 'Networks and Wi-Fi',
    topic: 'a network or Wi-Fi setup',
    text: 'We install wired and wireless networks in homes, offices and schools, then test them before we leave.',
    items: ['Network cabling and Wi-Fi', 'Router and switch setup', 'Cable fault-finding'],
  },
  {
    id: 'cctv',
    title: 'CCTV cameras',
    topic: 'CCTV cameras',
    text: 'We install and set up security cameras, and connect them to your phone so that you can check in from anywhere.',
    items: ['Analog and IP cameras', 'DVR and NVR recorders', 'Viewing on your phone'],
  },
  {
    id: 'websites',
    title: 'Websites and hosting',
    topic: 'a website',
    text: 'We design and build websites for businesses, NGOs and personal brands, and help with the domain name and hosting.',
    items: ['Works on phones and computers', 'Custom or WordPress sites', 'Domain and hosting setup'],
  },
  {
    id: 'ai-tools',
    title: 'AI tools and training',
    topic: 'AI tools or training',
    text: 'We help your team choose an AI tool, set it up and learn to use it for everyday work. Training covers what to keep private and how to check the answers.',
    items: ['ChatGPT, Copilot, Gemini or Claude setup', 'Training for office staff', 'Training for teachers', 'Using AI safely with private information'],
  },
  {
    id: 'ai-automation',
    title: 'Chatbots and automation',
    topic: 'a chatbot or automation',
    text: 'We build assistants that answer common customer questions, and automate the jobs that your staff repeat every week.',
    items: ['WhatsApp and website chatbots', 'Reports and email', 'Data capture', 'Automatic alerts'],
  },
  {
    id: 'equipment',
    title: 'Computers and equipment',
    topic: 'buying equipment',
    text: 'We supply affordable hardware and software for students, teachers and small businesses.',
    items: ['Laptops, desktops and printers', 'Routers, cameras and recorders', 'Windows and Office licences'],
  },
  {
    id: 'consulting',
    title: 'IT advice and audits',
    topic: 'an IT audit',
    text: 'We look at what you have, show you what is at risk, and recommend improvements that fit your budget.',
    items: ['Review of your current setup', 'Security checks', 'Upgrade planning'],
  },
];

export const communityServices = [
  {
    id: 'cv',
    title: 'CVs',
    topic: 'a CV',
    text: 'We write you a clean, modern CV, or update the one you have, so that employers can see your skills, education and work history at a glance.',
    items: ['New CVs', 'Updates to old CVs', 'School leavers and graduates welcome'],
  },
  {
    id: 'cover-letters',
    title: 'Cover letters',
    topic: 'a cover letter',
    text: 'We write a letter for the job you are applying for, and explain clearly why you qualify.',
    items: ['Written for each job', 'Help explaining your experience'],
  },
  {
    id: 'applications',
    title: 'Online applications and email',
    topic: 'an online application',
    text: 'Not used to applying online? We set up your email address and go through the application with you.',
    items: ['Jobs, internships and government posts', 'University and bursary applications', 'Gmail and Yahoo accounts'],
  },
  {
    id: 'typing',
    title: 'Typing, printing and scanning',
    topic: 'typing or printing',
    text: 'Bring us your assignment, letter or ID copy and we will type, print or scan it.',
    items: ['Typing and formatting', 'Printing, copies and scanning', 'USB backups and file transfers'],
  },
  {
    id: 'lessons',
    title: 'Computer lessons',
    topic: 'computer lessons',
    text: 'For beginners of any age. We start from the basics and go step by step.',
    items: ['Typing and Microsoft Word', 'Email and the internet', 'Staying safe online'],
  },
  {
    id: 'ai-lessons',
    title: 'AI lessons',
    topic: 'AI lessons',
    text: 'Learn to use AI on your phone or computer, even if you have never tried it. We show you how to ask good questions and how to spot wrong answers.',
    items: ['AI for beginners', 'Job seekers: better CVs and interview practice', 'Students: studying with AI without cheating'],
  },
  {
    id: 'social-media',
    title: 'Social media and posters',
    topic: 'social media or a poster',
    text: 'We set up your WhatsApp group or Facebook business page, and design and print posters and flyers.',
    items: ['WhatsApp groups', 'Facebook business pages', 'Event posters and business flyers'],
  },
];

export const pages = {
  '/': {
    title: 'Mozy IT | IT support, websites, CCTV and CVs in Phuthaditjhaba',
    description:
      'Computer repairs, networks, CCTV, websites and AI for businesses and schools, plus CVs, applications, computer and AI lessons. Based in Phuthaditjhaba, Free State.',
  },
  '/services': {
    title: 'IT services for businesses and schools | Mozy IT',
    description:
      'IT support, remote help, networks and Wi-Fi, CCTV, websites, AI tools, chatbots, equipment and IT audits for businesses and schools around Phuthaditjhaba.',
  },
  '/community': {
    title: 'CVs, typing, applications and computer lessons | Mozy IT',
    description:
      'Help with CVs, cover letters, online applications, typing, printing, computer and AI lessons, and social media in Phuthaditjhaba.',
  },
  '/about': {
    title: 'About Mozy IT | Phuthaditjhaba, Free State',
    description:
      'Mozy IT was founded by Teboho Motholo to bring affordable IT services and digital skills to communities in the Free State.',
  },
  '/contact': {
    title: 'Contact Mozy IT | WhatsApp 061 402 4333',
    description: 'WhatsApp or call 061 402 4333, email us, or send a message. Mandela Park, Phuthaditjhaba, Free State.',
  },
};

export const notFound = {
  title: 'Page not found | Mozy IT',
  description: 'This page does not exist.',
};
