import { ContentStrings } from './types';

export const CONTENT: Record<string, ContentStrings> = {
  en: {
    nav: {
      philosophy: "Philosophy",
      about: "About",
      contact: "Contact",
      book: "Book Session",
    },
    journey: {
      step1: {
        title: "DREAM",
        subtitle: "You've climbed the mountain, but the view feels empty. It's time to find what was lost in transit.",
        placeholder: "I secretly dream of...",
        button: "Begin Journey",
      },
      step2: {
        title: "THE VALLEY OF FEARS",
        subtitlePlaceholder: "As you step toward your dream, the mist rises.",
        cardDoubter: "The Self-Doubter",
        cardProcrastinator: "The Procrastinator",
        cardCritic: "The Inner Critic",
        cardOther: "Something else...",
        button: "Confront This Voice",
      },
      step3: {
        title: "FREEDOM",
        cta: "Book a Free Discovery Session",
      },
      loading: "Reflecting...",
    },
    sections: {
      hero: {
        title1: "Modern",
        title2: "Rebel.",
        subtitle: "A coach focused on inner transformation, authentic relationships, and courageous life choices. Radical honesty for courageous lives.",
        cta: "Start your journey",
      },
      philosophy: {
        title: "Silence the Noise",
        quote: "We spend our lives climbing mountains only to realize we conquered the wrong peaks. True success isn't about height, it's about depth.",
        pillars: [
          { title: "NVC", desc: "Communication that connects rather than corrects." },
          { title: "Internal Family Systems", desc: "Embracing every part of who you are, even the rebels." },
          { title: "Radical Honesty", desc: "The courage to speak your truth, shaking voices and all." }
        ]
      },
      testimonials: {
        title: "Voices",
        items: [
           { quote: "Keyvan just does magic! I shouldn't say this as a therapist, but you do a better job than therapists.", author: "Sahar", role: "Therapist" },
           { quote: "A session with Keyvan is like a deep breath for the soul.", author: "Tom", role: "Artist" },
           { quote: "He helped me untie knots I didn't even know existed within my business and personal life.", author: "Alireza", role: "Entrepreneur" }
        ]
      },
      about: {
        title: "The Guide.",
        content: "I'm Keyvan. For over a decade, I lived on the road—hitchhiking, exploring, and unlearning the scripts society gave me. That journey pushed me to ask: How do we stay true to ourselves in a noisy world? Today, I combine the raw wisdom of the road with frameworks like NVC and IFS to help you lead with love, courage, and a rebel heart.",
      },
      booking: {
        title: "Ready to Break Free?",
        desc: "A discovery session is a safe space to unpack your dreams and obstacles. We'll check if we are a good match, discuss logistics, and help you make a decision with clarity.",
        button: "Book Discovery Session",
      },
      contact: {
        title: "Get in Touch",
        subtitle: "Questions about coaching, speaking, or collaboration?",
        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        messagePlaceholder: "How can I help?",
        submitButton: "Send Message",
      }
    },
    footer: {
      rights: "All rights reserved. Keyvan Coaching.",
    }
  },
  fa: {
    nav: {
      philosophy: "فلسفه",
      about: "درباره من",
      contact: "تماس",
      book: "رزرو جلسه",
    },
    journey: {
      step1: {
        title: "رویا",
        subtitle: "شما قله را فتح کرده‌اید، اما منظره خالی به نظر می‌رسد. وقت آن است که آنچه در مسیر گم شده را بیابید.",
        placeholder: "رویای پنهان من این است که...",
        button: "شروع سفر",
      },
      step2: {
        title: "دره ترس‌ها",
        subtitlePlaceholder: "همانطور که به سمت رویای خود قدم برمی‌دارید، مه بالا می‌آید.",
        cardDoubter: "شکاک درون",
        cardProcrastinator: "اهمال‌کار",
        cardCritic: "منتقد درون",
        cardOther: "چیزی دیگر...",
        button: "روبرو شدن با این صدا",
      },
      step3: {
        title: "آزادی",
        cta: "رزرو جلسه رایگان اکتشافی",
      },
      loading: "در حال تامل...",
    },
    sections: {
       hero: {
        title1: "طغیانگر",
        title2: "مدرن.",
        subtitle: "کوچی متمرکز بر تحول درونی، روابط اصیل و انتخاب‌های شجاعانه. صداقت رادیکال برای زندگی‌های جسورانه.",
        cta: "شروع سفر",
      },
      philosophy: {
        title: "سکوت در هیاهو",
        quote: "ما زندگی‌مان را صرف صعود از کوه‌ها می‌کنیم تا بفهمیم قله‌های اشتباهی را فتح کرده‌ایم. موفقیت حقیقی در ارتفاع نیست، در عمق است.",
        pillars: [
          { title: "ارتباط بدون خشونت", desc: "ارتباطی که متصل می‌کند نه اصلاح." },
          { title: "سیستم‌های خانواده درونی", desc: "پذیرش تمام بخش‌های وجودتان، حتی طغیانگران." },
          { title: "صداقت رادیکال", desc: "شجاعت بیان حقیقت، حتی با صدایی لرزان." }
        ]
      },
      testimonials: {
        title: "صداها",
        items: [
           { quote: "کیوان جادو می‌کند! نباید این را به عنوان یک درمانگر بگویم، اما کار تو از درمانگرها بهتر است.", author: "سحر", role: "درمانگر" },
           { quote: "یک جلسه با کیوان مثل یک نفس عمیق برای روح است.", author: "تام", role: "هنرمند" },
           { quote: "او کمکم کرد گره‌هایی را باز کنم که حتی نمی‌دانستم در کسب‌وکار و زندگی شخصی‌ام وجود دارند.", author: "علیرضا", role: "کارآفرین" }
        ]
      },
      about: {
        title: "راهنما.",
        content: "من کیوان هستم. بیش از یک دهه در جاده زندگی کردم - هیچ‌هایک، کاوش و فراموش کردن متن‌هایی که جامعه به من داده بود. آن سفر مرا واداشت تا بپرسم: چگونه در دنیایی پرهیاهو با خود صادق بمانیم؟ امروز، من حکمت خام جاده را با چارچوب‌هایی مثل NVC و IFS ترکیب می‌کنم تا به شما کمک کنم با عشق، شجاعت و قلبی طغیانگر رهبری کنید.",
      },
      booking: {
        title: "آماده رهایی هستید؟",
        desc: "جلسه اکتشافی فضایی امن برای بررسی رویاها و موانع شماست. ما بررسی می‌کنیم که آیا هم‌مسیر مناسبی هستیم، درباره شرایط صحبت می‌کنیم و به شما کمک می‌کنیم با شفافیت تصمیم بگیرید.",
        button: "رزرو جلسه اکتشافی",
      },
      contact: {
        title: "تماس با من",
        subtitle: "سوالی درباره کوچینگ، سخنرانی یا همکاری دارید؟",
        namePlaceholder: "نام شما",
        emailPlaceholder: "ایمیل شما",
        messagePlaceholder: "پیام شما...",
        submitButton: "ارسال پیام",
      }
    },
    footer: {
      rights: "تمامی حقوق محفوظ است.",
    }
  }
};