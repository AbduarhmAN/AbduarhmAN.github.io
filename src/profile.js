export const profile = {
  name: 'Abdelrahman Maghrbi Mohamed',
  email: 'abdu.maghrbi@gmail.com',
  github: 'https://github.com/AbduarhmAN',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-maghrbi/',
}

export const projects = [
  {
    id: 'nexill',
    name: 'Nexill Retail Store POS',
    category: 'Retail software',
    image: 'nexill-checkout.svg',
    icon: 'globe',
    summary: 'Cashiers can scan items, complete sales and print receipts even when the internet goes down.',
    result: '550+ installations across 114 countries and territories',
  },
  {
    id: 'zain',
    name: 'Zain Checker',
    category: 'Workflow automation',
    image: 'zain.svg',
    icon: 'clock',
    summary: 'Over 150 active users check full and partial repayments in Telegram before calling customers.',
    result: 'From hours to under 20 minutes for some repayment checks',
  },
  {
    id: 'support',
    name: 'AI Social Media Management',
    category: 'Customer service',
    status: 'Live at ATMATA',
    image: 'support.svg?v=2',
    icon: 'workflow',
    summary: 'I built an AI system that answers private messages and public comments across WhatsApp, Messenger, Instagram, Facebook and TikTok.',
    result: 'In use on ATMATA’s own page. No public release yet.',
  },
]

export const services = [
  {
    title: 'Custom software development',
    description: 'I work with your team to map the job, design the screens and build a desktop, web or mobile app. I handle the database, integrations and release.',
    project: 'nexill',
    link: 'See the checkout design',
  },
  {
    title: 'Business process automation',
    description: 'I connect spreadsheets, APIs and the tools your team already uses. For example, a collector can upload a debt list and get a repayment report without checking each entry by hand.',
    project: 'zain',
    link: 'See how Zain Checker works',
  },
  {
    title: 'AI for social media and customer service',
    description: 'I build systems that answer customers where they get in touch, from a WhatsApp message to a comment on a Facebook post. I use one on ATMATA’s own page.',
    project: 'support',
    link: 'See example conversations',
  },
  {
    title: 'Retail management systems',
    description: 'I build checkout, inventory and reporting tools for retailers. Staff can keep selling offline while managers track sales and spot low stock.',
    project: 'nexill',
    link: 'Explore Nexill POS',
  },
]
