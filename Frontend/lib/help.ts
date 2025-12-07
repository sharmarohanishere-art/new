import { LifeBuoy, Mail, MessageSquare, ShieldCheck, Phone, Send } from "lucide-react";
import { BRAND } from "./brand";

export type SupportChannel = {
  title: string;
  desc: string;
  actionLabel: string;
  href: string;
  badge: string;
  icon: typeof Mail;
};

export type Department = {
  title: string;
  desc: string;
  href: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type ContactItem = {
  title: string;
  desc?: string;
  href: string;
  label?: string;
  icon?: typeof Mail;
};

export const HELP_CONTENT = {
  hero: {
    label: "Help Center",
    title: "Need help? We have you covered.",
    description:
      "Find quick answers, open a ticket, or talk to an engineer. Our team is online around the clock to keep your infrastructure running smoothly.",
  },
  departments: [
    {
      title: "Support Desk",
      desc: "Handles technical issues, server management, and account-related concerns.",
      href: `mailto:${BRAND.contacts.support}`,
    },
    {
      title: "Abuse Desk",
      desc: "Report misuse, spam, or security incidents for rapid review.",
      href: `mailto:${BRAND.contacts.abuse}`,
    },
    {
      title: "Presale Desk",
      desc: "Ask about plans, pricing, and architecture fit before you buy.",
      href: `mailto:${BRAND.contacts.sales}`,
    },
  ] as Department[],
  telegram: [
    {
      title: "Telegram Support",
      desc: "Reach a support engineer directly via Telegram DM.",
      href: BRAND.social.telegramSupport,
      label: BRAND.social.telegramSupport.replace("https://t.me/", "@"),
      icon: MessageSquare,
    },
    {
      title: "Updates Channel",
      desc: "Follow maintenance and incident updates in real-time.",
      href: BRAND.social.telegramUpdates,
      label: BRAND.social.telegramUpdates.replace("https://t.me/", "@"),
      icon: Send,
    },
  ] as ContactItem[],
  emails: [
    {
      title: "Legal",
      href: `mailto:${BRAND.contacts.legal}`,
      label: BRAND.contacts.legal,
    },
    {
      title: "Abuse",
      href: `mailto:${BRAND.contacts.abuse}`,
      label: BRAND.contacts.abuse,
    },
  ] as ContactItem[],
  faqs: [
    {
      q: "How fast can I get a new server?",
      a: "Most plans deploy in under 5 minutes. Premium regions may take up to 10 minutes during peak hours.",
    },
    {
      q: "Do you offer refunds?",
      a: "Monthly plans can be refunded within 24 hours of purchase if the server was not provisioned as expected.",
    },
    {
      q: "Can I bring my own ISO or image?",
      a: "Yes. Upload an ISO via the dashboard or provide an HTTPS URL and we will attach it to your instance.",
    },
    {
      q: "How do I request DDoS mitigations?",
      a: "Open a ticket with the target IP and traffic profile. Our network team will apply tuned rules within minutes.",
    },
  ] as Faq[],
};
