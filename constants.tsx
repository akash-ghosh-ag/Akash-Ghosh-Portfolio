
import { SocialLink } from './types';

export const AKASH_INFO = {
  name: "Akash Ghosh",
  firstName: "Akash",
  lastName: "Ghosh",
  profession: "Nurse",
  headline: "Registered Nurse from Bangalore",
  location: "Bangalore, India",
  email: "akashghosh2596@gmail.com",
  phone: "+91 8617630217",
  whatsapp: "https://wa.me/8617630217",
  nuid: "KA1388241",
  regNumber: "313460",
  bio: "Dedicated healthcare professional with a passion for patient care and medical excellence. Currently serving in Bangalore, committed to providing compassionate nursing services.",
  interests: "Photography & Travel"
};

export const SOCIAL_LINKS: SocialLink[] = [
  { 
    name: "LinkedIn", 
    url: "https://www.linkedin.com/in/akash-ghosh-profile-view", 
    icon: "💼", 
    color: "bg-blue-600" 
  },
  { 
    name: "Instagram", 
    url: "https://www.instagram.com/mr.photographerakash", 
    icon: "📸", 
    color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" 
  },
  { 
    name: "Facebook", 
    url: "https://www.facebook.com/share/18yWcc1BMA/", 
    icon: "👥", 
    color: "bg-blue-700" 
  },
  { 
    name: "WhatsApp", 
    url: AKASH_INFO.whatsapp, 
    icon: "💬", 
    color: "bg-green-500" 
  }
];

export const NAVIGATION = [
  { label: "Home", path: "#home" },
  { label: "About", path: "#about" },
  { label: "Credentials", path: "#credentials" },
  { label: "Contact", path: "#contact" }
];
