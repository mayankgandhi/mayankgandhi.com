/* ============ EDIT HERE ============
   Screenshots: put a file path or URL in `src` and the placeholder disappears.
   need('...') marks copy that still has to come from Mayank. */
const CONTACT={phone:'',email:'mayankgandhi50@gmail.com',linkedin:'https://linkedin.com/in/mayankgandhi98',github:'https://github.com/mayankgandhi'};
const need=t=>`<span class="need">Needed: ${t}</span>`;
const APPS={
 popup:{name:'Popup',icon:'/phone/assets/popup.svg',h1:`<svg viewBox="0 0 984 269" aria-hidden="true"><g fill="#2340E8" fill-rule="evenodd"><path d="M0 100a100 100 0 1 1 60 91.65V269H0Zm60 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z"/><circle cx="300" cy="100" r="100" fill="#FF5A4E"/><path transform="translate(400)" d="M0 100a100 100 0 1 1 60 91.65V269H0Zm60 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z"/><path transform="translate(600)" d="M0 3H60V108a32 32 0 0 0 64 0V3H184V108a92 92 0 0 1-184 0Z"/><path transform="translate(784)" d="M0 100a100 100 0 1 1 60 91.65V269H0Zm60 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z"/></g></svg>`,logo:1,
  lede:'One shop for makers who sell at a stall and online. I built all of it: the iPhone app, the web dashboard and the backend under both.',
  when:'February 2026 to now. Designed and built solo.',
  chose:'Buyers pay the seller directly. Popup never holds the money.',gave:'A cut of every sale.',number:'0% commission',
  cta:'<button class="go web" id="go">Open it out to the web</button>'},
 cashew:{name:'Cashew',icon:'/phone/assets/cashew.svg',tint:'#EAF1F0',
  lede:'For people in India with several credit cards. It answers one question first: what do I owe, and when?',
  when:'June 2024 to now. On the App Store since June 2025. Designed and built solo.',
  chose:'No bank login. Your card data stays on your device and in your iCloud.',gave:'Pulling bills in from the bank automatically.',number:need('one number, such as downloads or bills tracked'),
  cta:'<a class="go" href="https://apps.apple.com/in/app/cashew-credit-card-tracker/id6746769434" target="_blank" rel="noopener noreferrer">See it on the App Store</a>',
  shots:[{src:'',want:'All your cards',note:'The card list, with what is due and when.'},{src:'',want:'Spending summary',note:'The monthly chart, split by card.'},{src:'',want:'Statements',note:'The unpaid and paid list.'},{src:'',want:'One card',note:'A single card with its statements.'},{src:'',want:'Reminders',note:'The notification settings.'}]},
 grab:{name:'Grab',icon:'/phone/assets/grab.svg',tint:'#EAF7EE',
  lede:'I built risk-management features in an app that more than 10 million people used.',
  when:'January 2020 to July 2022. iOS engineer.',
  chose:need('one decision you made on the risk work'),gave:need('what that decision cost'),number:'$150K recovered',
  shots:[{src:'',want:'Where the risk flow starts',note:'The first screen of a feature you built. Released screens only.'},{src:'',want:'The moment you decided on',note:'The screen where your decision shows. Released screens only.'},{src:'',want:'How it ends',note:'What the person sees after the check. Released screens only.'}]}
};
const HOME={h1:'I build whole products on my own.',lede:'Across web, mobile and backend. Open an app to see what I chose and what it cost.',when:'Previously iOS at Grab, Compass and Radius.'};
/* =================================== */
