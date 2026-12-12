export const profile = {
  name: 'Abdelrahman Maghrbi Mohamed',
  headline: 'Software Engineer & Tech Entrepreneur | Building AI, Software and Automation Solutions for Businesses',
  location: 'Giza, Egypt',
  email: 'abdu.maghrbi@gmail.com',
  github: 'https://github.com/AbduarhmAN',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-maghrbi/',
  ventures: ['ATMATA', 'Nexill'],
}

export const projects = [
  {
    id: 'nexill', screenshot: 'nexill-checkout.svg', name: 'Nexill Retail Store POS', label: 'Retail software', status: 'Live',
    summary: 'An offline Windows checkout that keeps sales, inventory and staff permissions in one place.',
  },
  {
    id: 'zain', name: 'Zain Checker', label: 'Collections automation', status: 'Live',
    summary: 'A Telegram bot that helps collectors spot partial and full repayments and see how much customers still owe.',
  },
  {
    id: 'support', name: 'AI Customer Service Automation', label: 'AI integration', status: 'In testing',
    summary: 'A customer service system that routes requests to defined workflows using language models and n8n.',
  },
]

export const services = [
  ['Custom software development', 'From a first product to a new module, I design and build desktop, web and mobile applications, including the database, interfaces and release process.'],
  ['Business process automation', 'I map the steps your team repeats, then connect your tools through n8n, webhooks and APIs. Examples include checking the payment status of a batch of debts and preparing an operations report.'],
  ['AI integration', 'I connect language models to business systems. A model can classify a request and return structured data, while defined rules control what happens next.'],
  ['Retail management systems', 'I help independent retailers bring checkout, stock records, staff access and reporting together, including stores that need to keep working offline.'],
]
