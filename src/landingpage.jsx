import React, { useEffect, useState } from "react";
import book from "./assets/img/hero.webp";
import booke from "./assets/img/hero.webp";

import bookimage from "./assets/img/hero.webp";
import bimg from "./assets/img/back_book.png";
import work from "./assets/img/workedwith.png";
import img3 from "./assets/img/v1.png";
import video1 from './assets/img/video1 (2).mp4'
import learned from './assets/img/lyingbooktws.webp'
import bestseller from "./assets/img/bestseller.png";
import mamata_jain from "./assets/img/mamta_jain.png";
import learn_img from "./assets/img/learn_img.png";
import commercial from "./assets/img/commercial.png";
import mamatajain from "./assets/img/mamatajain1.png";
import group from "./assets/img/group.png";
import logo from "./assets/img/logo.webp";
import thought from "./assets/img/thought.png";
import image10 from "./assets/img/background.png";
import add1 from "./assets/img/twobooks.webp";
import add2 from "./assets/img/twobooks.webp";
import add3 from "./assets/img/lyingbooktws.webp";
import bg from "./assets/img/bg.png";
import backimg from "./assets/img/back_image.png";
import frame from "./assets/img/frame.png";
import award1 from "./assets/img/heroimages1.png";
import award2 from "./assets/img/heroimages2.png";
// import award3 from "./assets/img/heroimages3.png";

import award3 from './assets/Awards/40 Under 40 – 2024.jpg'
// import award3 from './assets/A'
import award4 from './assets/Awards/Business Icons of the Year 2025.jpg'
import award5 from './assets/Awards/Indo Global Awards 2025.jpg'
import award6 from './assets/Awards/Most Influential CEOs 2025 Awards.jpg'
import award7 from './assets/Awards/Ph.D. in Guerrilla Marketing.png'
import award8 from './assets/Awards/Super 30 Visionary Leaders To Watch in 2025.jpg'
import award9 from './assets/Awards/The Leader Behind An Admirable Company 2025 .jpg'
import award10 from './assets/Awards/UAE Business Leader of the Year 2025 awards .jpg'
import award11 from './assets/img/img (14).webp'
import tbg from "./assets/img/testibg.png";
import c from "./assets/img/hero.webp";
import center from "./assets/img/center.png";

import "./App.css";
import ImageGalleryMarquee from "./image_marquee";
import {
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Globe,
  Minus,
  Plus,
  Target,
  Play,
  X,
  Award,
  Users,
  Building2,
  Bitcoin,
} from "lucide-react";
import { useLocation } from "react-router-dom";

function Landing_page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [pricing, setPricing] = useState({ symbol: "$", amount: "4.99" });
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 30,
    seconds: 23,
  });
const location = useLocation();
const params = new URLSearchParams(location.search);

// 📌 GET VALUES
const reference = params.get("reference") || "direct";
const utm_source = params.get("utm_source") || sessionStorage.getItem("utm_source") || null;
const utm_medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || null;
const utm_campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || null;
const utm_content = params.get("utm_content") || sessionStorage.getItem("utm_content") || null;

// 📌 STORE IN SESSION
sessionStorage.setItem("reference", reference);
if (utm_source) sessionStorage.setItem("utm_source", utm_source);
if (utm_medium) sessionStorage.setItem("utm_medium", utm_medium);
if (utm_campaign) sessionStorage.setItem("utm_campaign", utm_campaign);
if (utm_content) sessionStorage.setItem("utm_content", utm_content);

// use ref value
const ref = sessionStorage.getItem("reference") || "direct";
  const featuresLeft = [
    "Transforms Elite UHNI Investment Principles into Easy-to-Apply Frameworks.",
    "Simplifies Global & UAE Real Estate Trends for Smarter Decision-Making.",
    "Converts Long-Term Wealth Planning into Clear, Step-by-Step Strategies.",
  ];

  const featuresRight = [
    "Breaks Down Portfolio Design, Risk Management, & Asset Selection with Clarity.",
    "Makes Governance, Succession, & Family Legacy Planning Practical and Achievable.",
    "Turns PropTech, ESG, & Innovation Insights into Real, High-Impact Opportunities.",
  ];

  const faqs = [
  {
    question: "Who is this book meant for?",
    answer:
      "This book is designed for Ultra High Net Worth Individuals (UHNIs), family offices, wealth managers, and sophisticated real estate investors who want to build and protect generational wealth through strategic property investments.",
  },
  {
    question: "Who should read this book?",
    answer:
      "Perfect for UHNIs, family offices, wealth managers, and real estate investors looking to build and protect generational wealth through strategic property investments.",
  },
  {
    question: "Do I need prior real estate experience to understand this book?",
    answer:
      "No, prior experience is not required. The book simplifies complex financial concepts into clear, practical insights, making it accessible to readers of all experience levels while still providing value for seasoned investors.",
  },
  {
    question: "How is this book different from other real estate guides?",
    answer:
      "This book goes beyond traditional real estate guides by focusing on generational wealth for UHNIs. It combines actionable strategies, global diversification, and legacy planning to help investors build and preserve wealth through real estate, with a special emphasis on the UAE market.",
  },
  {
    question: "Does the book cover only UAE real estate?",
    answer:
      "No, while it has a special focus on the UAE market with in-depth case studies from Dubai, Abu Dhabi, and other emirates, the book also covers global diversification strategies and international investment opportunities.",
  },
  {
    question: "Will this book help me create generational wealth?",
    answer:
      "Yes, the book provides a strategic guide with actionable frameworks for building, growing, and preserving generational wealth through real estate. It covers wealth preservation strategies, family governance, and legacy planning specifically designed for UHNIs.",
  },
  {
    question: "Is this book relevant if I already invest internationally?",
    answer:
      "Absolutely. Even experienced international investors will benefit from the book's insights on UAE market opportunities, advanced diversification strategies, family office structuring, and generational wealth preservation techniques tailored for UHNIs.",
  },
];
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    // Detect user location and set pricing
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        const country = data.country_code;
        if (country === "IN") setPricing({ symbol: "₹", amount: "99" });
        else if (country === "AE") setPricing({ symbol: "AED", amount: "9" });
        else setPricing({ symbol: "$", amount: "4.99" });
      })
      .catch(() => setPricing({ symbol: "$", amount: "4.99" }));

    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      name: "Rohit Mehra",
      location: "Delhi, India",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },

      text: `"A must-read for anyone looking to understand how real estate can create sustainable income while preserving family wealth across generations. The book is practical, insightful, and filled with actionable strategies."`,
    },
    {
      name: "Ayesha Al Mizmouri",
      location: "Abu Dhabi, UAE",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"Family Office Real Estate Simplified bridges the gap between theory and practice. It helped us rethink our property allocation strategy with our family values and long-term goals."`,
    },
    {
      name: "Jonathan Clark",
      location: "London, UK",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"This book is a comprehensive guide for family offices and HNIs alike. Remarkable insights on taxation, due diligence, and governance structures for structuring real estate investments effectively."`,
    },
    {
      name: "Omar Al Farsi",
      location: "Dubai, UAE",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"The practical simplicity of this book is unmatched. It explains complex real estate formation governance and investment principles while keeping legacy at the core."`,
    },
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"Dr. Mamata Jain has simplified complex concepts without losing depth. I now have a clear framework for evaluating property investments for multi-generational wealth preservation."`,
    },
    {
      name: "Anil Kapoor",
      location: "Singapore",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"I recommend this book to both family members and executives. It provides clear insights on creating predictable income streams while respecting family values and long-term objectives."`,
    },
    {
      name: "Laila Haddad",
      location: "Doha, Qatar",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"Practical and research-backed insights, this book helped our fund understand how to integrate real estate into a diversified family office strategy that spans generations."`,
    },
    {
      name: "Sophia Martinez",
      location: "New York, USA",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"A must for anyone managing family real estate assets. It's simple, powerful, and structured around family continuity and growth."`,
    },
  ];
  const testimonialscard = [
    {
      name: "Omar Farsi",
      title: "Portfolio Manager",
      quote: "It helped our family redefine our vision, strengthen our succession planning, and expand into new asset classes with confidence. Every UHNI household should read this."
    },
    {
      name: "Priya Sharma",
      title: "Family Office Director",
      quote: "The insights on UAE real estate, family governance, and diversification go far beyond typical investment advice. It's strategic, practical, and truly built for long-term legacy builders."
    },
    {
      name: "Rohit Mehra",
      title: "Global Investor",
      quote: "This book made UHNI-level real estate strategies incredibly clear and usable. I've already applied several frameworks to restructure our portfolio, and the results are remarkable."
    }
  ];


  const links = [
    {
      id: 1,
      link: "About the Book",
      src: "#about-book",
    },
    {
      id: 2,
      link: "About the Author",
      src: "#about-author",
    },
    {
      id: 3,
      link: "Reader Reviews",
      src: "#reader-reviews",
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs",
    },
  ];

  const chapters = [
    {
      number: "01",
      title: "Understanding Timeless Wealth",
      description:
        "How true wealth is built on sustainability, long-term value, and legacy giving UHNIs a blueprint for prosperity that outlives generations.",
    },
    {
      number: "02",
      title: "The UHNI Mindset & Value Creation",
      description:
        "Why the ultra-wealthy think differently and how their strategic, value-driven decisions create exponential real estate growth.",
    },
    {
      number: "03",
      title: "Global Real Estate Trends & Opportunities",
      description:
        "A snapshot of high-growth markets worldwide, helping investors identify where the next big opportunities are emerging.",
    },
    {
      number: "04",
      title: "The UAE as a Strategic Investment Hub",
      description:
        "How the UAE became a global magnet for elite investors through its stability, innovation, and world-class real estate ecosystem.",
    },
    {
      number: "05",
      title: "Setting Investment Goals & Family Vision",
      description:
        "How families can define shared values, long-term goals, and intergenerational visions to guide every investment decision.",
    },
    {
      number: "06",
      title: "Portfolio Design & Asset Allocation",
      description:
        "A step-by-step approach to building a balanced, diversified UHNI property portfolio across asset classes and geographies.",
    },
  ];

  const whoisfor = [
    {
      icon: <Bitcoin className="w-6 h-6 text-[#123050]" />,
      title: "Ultra-High-Net-Worth Individuals (UHNIs)",
      desc: "Use strategic, future-proof frameworks to grow and protect large real estate portfolios.",
      points: [
        "Long-term wealth preservation",
        "Smarter global diversification",
        "Stronger governance & legacy planning",
      ],
    },
    {
      icon: <Globe className="w-6 h-6 text-[#123050]" />,
      title: "Family Offices & Wealth Managers",
      desc: "Implement structured models that streamline investment decisions and intergenerational continuity.",
      points: [
        "Asset allocation clarity",
        "Risk & compliance frameworks",
        "Sustainable wealth transfer",
      ],
    },
    {
      icon: <Target className="w-6 h-6 text-[#123050]" />,
      title: "Real Estate Investors & Portfolio Builders",
      desc: "Unlock deeper insights into global markets, luxury assets, and value-creation opportunities.",
      points: [
        "Identify high-performing markets",
        "Find luxury & redevelopment assets",
        "Improve portfolio resilience",
      ],
    },
    {
      icon: <Building2 className="w-6 h-6 text-[#123050]" />,
      title: "Entrepreneurs & Business Leaders",
      desc: "Leverage real estate as a stable, scalable wealth pillar alongside business growth.",
      points: [
        "Build secondary income streams",
        "Reduce long-term financial risk",
        "Strengthen legacy & family security",
      ],
    },

  ];

  const COLORS = {
    gold: "#C89B3C",
    goldLight: "#101828",
    goldGradient: "#1E466F0D",
    white: "#fff",
    textDark: "#151515",
    textBody: "rgba(13,13,13,1)",
    background: "#fff",
    buttonShadow: "0 3px 8px rgba(29,26,11,0.13)",
    featureShadow: "0 1px 4px rgba(0,0,0,0.04)",
  };

  const learnings = [
    {
      title: "The Foundations of Timeless Wealth:",
      body: "Learn how enduring wealth is built on purpose, patience, sustainability, and long-term value not speculation.",
    },
    {
      title: "The UHNI Mindset for Strategic Decision-Making:",
      body: "Understand how the world’s wealthiest families think in decades, not quarters, and make calm, high-impact investment choices.",
    },
    {
      title: "Global & UAE Real Estate Opportunities Explained:",
      body: "Discover where global capital is moving, why the UAE leads luxury investment, and how to capitalise on emerging markets.",
    },
    {
      title: "Portfolio Design & Asset Allocation for UHNIs:",
      body: "Master how to structure, balance, and diversify a real estate portfolio for growth, resilience, and intergenerational security.",
    },
    {
      title: "Risk Management & Downturn Resilience Strategies:",
      body: "Learn systems UHNIs use to protect wealth during economic cycles, regulatory shifts, and global disruptions.",
    },
    {
      title: "Legal Structures, Tax Planning & Succession Systems:",
      body: "Gain clarity on ownership models, SPVs, trusts, cross-border compliance, and planning wealth transfer that lasts.",
    },
    {
      title: "Identifying High-value redevelopment Assets:",
      body: "Learn how to spot undervalued opportunities and redevelopment projects that generate superior returns.",
    },
    {
      title: "PropTech, ESG & The Future of Elite Real Estate Investing:",
      body: "Understand how technology, sustainability, and innovation drive modern property performance and long-term wealth creation.",
    }
  ];
  // const awardsRow1 = [
  //   { img: award1, label: "Iconic Power Couple of the UAE 2025 by the India Today Group" },
  //   { img: award2, label: "The Economic Times Indo Global Leaders 2025" },
    
  // ];

  // const awardsRow2 = [
  //   { img: award3, label: "40 Under 40 – 2024" },
  //   { img: award4, label: "Business Icons of the Year 2025" },
  //   { img: award5, label: "The Economic Times Indo Global Leaders 2025" },
  //   { img: award6, label: "Most Influential CEOs 2025 Awards" },
  //   { img: award7, label: "PhD in Guerrilla Marketing" },
  //   { img: award8, label: "Super 30 Visionary Leaders To Watch in 2025" },
  //   { img: award9, label: "The Leader Behind An Admirable Company 2025" },
  //   { img: award10, label: "UAE Business Leader of the Year 2025" },
  //   { img: award11, label: "World Class Visionaries: Leadership Beyond Borders" },
  // ];
  const items = [
    {
      title: "1. The Foundations of Timeless Wealth",
      desc: "Understand the principles of sustainability, long-term value creation, and legacy-focused investing that guide UHNI wealth.",
    },
    {
      title: "2. The UHNI Mindset & High-level Decision Models",
      desc: "Discover how ultra-wealthy families think, plan, and execute strategies that compound wealth over decades.",
    },
    {
      title: "3. Global & UAE Real Estate Opportunities",
      desc: "A deep dive into worldwide investment hubs with special insights into why the UAE is a top destination for elite investors.",
    },
    {
      title: "4. Crafting a Resilient Real Estate Strategy",
      desc: "Step-by-step frameworks for family vision setting, portfolio design, asset allocation, and risk management.",
    },
    {
      title: "5. Legal, Tax & Ownership Structures",
      desc: " A concise overview of global investment hubs, highlighting why the UAE is a preferred destination for elite investors through its legal, tax, and ownership advantages.",
    },
    {
      title: "6. Asset Selection & Luxury Property Playbook",
      desc: "How to identify high-value residential, hospitality, specialised, and redevelopment projects that produce superior returns.",
    },
  ];



  const visibleTestimonials = () => {
    const next = (currentIndex + 1) % testimonials.length;
    return [testimonials[currentIndex], testimonials[next]];
  };

 const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-white mx-6 font-medium hover:-translate-y-0.5  transition-transform whitespace-nowrap"
        >
          <span className="text-[20px]">{item.icon}</span>
          <span className="ml-2 font-semibold">{item.text}</span>
        </span>
      ))}
    </>
  );
};
 
  const CTA_button = () => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-[50px] px-4 "  style={{ 
              animation: 'heartbeat 1s ease-in-out infinite',
            }}>
        {/* Hardcopy Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)
          }
         className="
  flex items-center justify-center gap-2 cursor-pointer rounded-lg
  bg-gradient-to-b from-[#3B7EAE] to-[#101828]
  hover:from-[#C89B3C] hover:to-[#C89B3C] 
  px-4 sm:px-6 py-3
  text-white font-medium text-[16px] sm:text-[18px]
  transition-all duration-300 ease-out
  w-full sm:w-auto
  shadow-2xl hover:shadow-blue-900/40
  hover:scale-105
"


        >
          📘 Get Your Hard Copy Now
        </button>

        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)
          }
         className="
  flex items-center justify-center gap-2 cursor-pointer rounded-lg
  bg-gradient-to-b from-[#3B7EAE] to-[#101828]
  hover:from-[#C89B3C] hover:to-[#C89B3C] 
  px-4 sm:px-6 py-3
  text-white font-medium text-[16px] sm:text-[18px]
  transition-all duration-300 ease-out
  w-full sm:w-auto
  shadow-2xl hover:shadow-blue-900/40
  hover:scale-105
"
        >

          📥 Get Your Digital Copy Now
        </button>
      </div>
    );
  };

  return (
    <>
      {/* 🟡 Marquee Section */}
      <div className="overflow-hidden whitespace-nowrap bg-gradient-to-b from-[#3B7EAE] to-[#101828] text-white shadow-md py-2 text-sm sm:text-base">
        <style>
          {`
            @keyframes heartbeat {
              0%, 100% { transform: scale(1); }
              25% { transform: scale(1.05); }
              50% { transform: scale(1); }
              75% { transform: scale(1.05); }
            }
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
             .animate-marquee {
            display: inline-flex;
            animation: marquee 25s linear infinite;
          }
            }
            @keyframes gradientShift {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-6px); }
            }
            @keyframes ripple {
              0% { transform: scale(0); opacity: 0.8; }
              100% { transform: scale(3); opacity: 0; }
            }
            .cta-dynamic {
              position: relative;
              overflow: hidden;
              background: #C89B3C;
              background-size: 400% 400%;
              animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
              color: #000;
              font-weight: 600;
              padding: 0.8rem 1.8rem;
              border-radius: 0.75rem;
              font-size: 1rem;
              transition: all 0.4s ease;
              box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
              cursor: pointer;
            }
            .cta-dynamic:hover {
              transform: scale(1.05) translateY(-4px);
              background: #FFD700;
              box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
            }
            .cta-dynamic::after {
              content: "";
              position: absolute;
              top: 50%;
              left: 50%;
              width: 20px;
              height: 20px;
              background: rgba(255, 255, 255, 0.6);
              border-radius: 50%;
              transform: translate(-50%, -50%) scale(0);
              opacity: 0;
              pointer-events: none;
            }
            .cta-dynamic:hover::after {
              animation: ripple 0.6s ease-out;
              opacity: 1;
            }
            .cta-text {
              animation: heartbeat 1s ease-in-out infinite;
              display: inline-block;
            }
            .cta-dynamic-footer {
              position: relative;
              overflow: hidden;
              background: #C89B3C;
              background-size: 400% 400%;
              animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
              color: #C89B3C;
              font-weight: 600;
              padding: 0.5rem 1.0rem;
              border-radius: 0.75rem;
              font-size: 1rem;
              transition: all 0.4s ease;
              box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
              cursor: pointer;
            }
            .cta-dynamic-footer:hover {
              transform: scale(1.05) translateY(-4px);
              box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
            }
            .cta-dynamic-footer::after {
              content: "";
              position: absolute;
              top: 50%;
              left: 50%;
              width: 20px;
              height: 20px;
              background: rgba(255, 255, 255, 0.6);
              border-radius: 50%;
              transform: translate(-50%, -50%) scale(0);
              opacity: 0;
              pointer-events: none;
            }
            .cta-dynamic-footer:hover::after {
              animation: ripple 0.6s ease-out;
              opacity: 1;
            }

            /* Mobile specific styles */
            @media (max-width: 768px) {
              .cta-dynamic {
                padding: 0.7rem 2.8rem;
                font-size: 0.9rem;
              }
              .hero-buttons {
                flex-direction: column;
                gap: 12px;
              }
              .hero-buttons button {
                width: 100%;
                justify-content: center;
              }
            }
          `}
        </style>

        <div className="flex items-center gap-2 text-[14px] sm:text-[16px] md:text-[18px] font-medium overflow-hidden py-2 ">
  <div className="animate-marquee inline-flex whitespace-nowrap">
    {[...Array(3)].map((_, i) => (
      <MarqueeContent key={i} />
    ))}
  </div>
  
  <style>{`
    @keyframes marqueee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }

    .animate-marqueee {
      animation: marqueee 25s linear infinite;
    }

    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>
</div>

      </div>

      {/* 🟢 Hero Section */}
      <section
        className="bg-cover bg-center "
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className=" lg:pl-15 p-5 lg:p-0 mx-auto grid grid-cols-1 
                  lg:grid-cols-[60%_40%] gap-10 lg:gap-12 items-center">

          {/* Left Side - 60% */}
          <div className="text-white space-y-5  md:space-y-6 xl:-mt-12 text-center lg:text-left">
            <h1 style={{ fontFamily: 'Tinos' }} className="text-[32px] sm:text-[40px] md:text-[50px] font-serif lg:text-[47px] font-bold leading-snug">
              Learn <span className="text-[#C89B3C]">The Growth Secrets </span>Used by Top
              CEOs & Fastest Growing Businesses
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-200 mx-auto md:mx-0">
Discover how proven strategies, systems, and mindsets help UHNI investors grow and preserve wealth through strategic real estate with clarity and confidence.
            </p>

            <div className="lg:flex gap-7">
              <div className="flex justify-center lg:justify-start lg:mb-0 mb-5">
                <button
                  onClick={() => (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)}
                  className="cta-dynamic bg-[#C89B3C] flex items-center gap-2" 
                >
                  <span className="cta-text">📘 Get Your Hard Copy Now</span>
                </button>
              </div>

              <div className="flex justify-center lg:justify-start">
                <button
                  onClick={() => (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)}
                  className="cta-dynamic bg-[#C89B3C] flex items-center gap-2"
                >
                  <span className="cta-text text-black hover:text-white font-semibold">
                    📥 Get Your Digital Copy Now
                  </span>
                </button>
              </div>
            </div>

            <div className='flex flex-col sm:flex-row gap-4
 mt-10'>
              <div className='bg-[#FFFFFF1A] text-[#FFFFFF] border border-[#FFFFFF33] text-[16px] py-3 px-6 rounded-[8px] flex items-center justify-center gap-2'> <Award className='w-4 h-4' /> Bestseller 2025</div>
              <div className='bg-[#FFFFFF1A] text-[#FFFFFF] border border-[#FFFFFF33] text-[16px] py-3 px-6 rounded-[8px] flex items-center justify-center gap-2'><Users className='w-4 h-4' />5,000+ Readers</div>
              <div className='bg-[#FFFFFF1A] text-[#FFFFFF] border border-[#FFFFFF33] text-[16px] py-3 px-6 rounded-[8px] text-center'>★ 4.5 Review</div>
            </div>
          </div>

          {/* Right Side - 40% */}
          <div className="hidden lg:flex justify-center lg:justify-end xl:mb-10">
            <img
              src={book}
              style={{
      filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))'
    }}
              alt="Commercial Rental Cash Flow Simplified Book"
              className="w-[240px] sm:w-[300px] xl:mt-5 lg:h-[480px] xl:h-[500px] h-[550px] md:w-[380px] lg:w-[450px] xl:w-[420px] xl:mr-30 drop-shadow-2xl transition-transform duration-300"
            />
          </div>
        </div>
      </section>


      {/* Work Section */}
      

      {/* Book Features Section */}
      <section>
        <div
          className="book-features-root"
          style={{
            background: COLORS.background,
            padding: "40px 0 30px 0",
            width: "100%",
            textAlign: "center",
          }}
        >
          <style>
            {`
            /* ===== iPad Air / Mini / Pro FIX ===== */
@media (min-width: 769px) and (max-width: 1024px) {

  .book-features-root .bf-content-layout {
    flex-direction: column !important;
    align-items: center !important;
  }

  .book-features-root .bf-book-image {
    order: -1 !important;
    width: 260px !important;
    margin-bottom: 24px !important;
  }

  .book-features-root .bf-book-image img {
    width: 260px !important;
    height: auto !important;
  }

  .book-features-root .bf-feature-column {
    width: 100% !important;
    align-items: center !important;
  }

  .book-features-root .bf-feature-box {
    width: 92% !important;
    max-width: 520px !important;
    height: auto !important;
    margin-bottom: 14px !important;
  }
}

              /* Mobile Responsive Styles */
              @media (max-width: 768px) {
                .book-features-root { padding: 40px 0 30px 0 !important; }
                .bf-heading { font-size: 1.8rem !important; line-height: 1.2 !important; padding: 0 15px !important; margin-bottom: 16px !important; }
                .bf-subheading { font-size: 1rem !important; line-height: 1.4 !important; padding: 0 15px !important; margin-bottom: 2px !important; max-width: 95vw !important; }
                .bf-content-layout { flex-direction: column !important; gap: 2px !important; padding: 0 15px !important; }
                .bf-feature-column { align-items: center !important; width: 100% !important; }
                .bf-feature-box { width: 95vw !important; max-width: 400px !important; height: auto !important; min-height: 70px !important; padding: 15px 12px !important; font-size: 14px !important; line-height: 1.4 !important; margin-bottom: 12px !important; }
                .bf-feature-icon { width: 20px !important; height: 20px !important; min-width: 20px !important; min-height: 20px !important; font-size: 12px !important; margin-right: 12px !important; margin-left: 8px !important; border-radius: 50% !important; }
                .bf-book-image { width: 200px !important; height: 325px !important; order: -1 !important; margin-bottom: 20px !important; }
                .bf-book-image img { width: 180px !important; height: 300px !important; }
                .bf-cta-button { margin-top: 20px !important; padding: 0 15px !important; }
                .bf-button { font-size: 16px !important; padding: 12px 30px !important; gap: 10px !important; }
                .bf-button svg { font-size: 20px !important; margin-right: 8px !important; }
              }
              @media (max-width: 380px) {
                .bf-heading { font-size: 1.5rem !important; }
                .bf-subheading { font-size: 0.9rem !important; }
                .bf-feature-box { font-size: 13px !important; min-height: 65px !important; padding: 12px 10px !important; }
                .bf-book-image { width: 180px !important; height: 290px !important; }
                .bf-book-image img { width: 160px !important; height: 270px !important; }
                .bf-button { font-size: 14px !important; padding: 10px 25px !important; }
              }
              @media (min-width: 769px) {
                .book-features-root { padding: 80px 0 60px 0 !important; }
                .bf-heading { font-size: 53px !important; line-height: 100% !important; margin-bottom: 2px !important; }
                .bf-subheading { font-size: 20px !important; line-height: 28px !important; max-width: 898px !important; margin-bottom: 0px !important; }
                .bf-content-layout { flex-direction: row !important; max-width: 1120px !important; gap: 0 !important; }
                .bf-feature-column { align-items: flex-end !important; width: auto !important; }
                .bf-feature-box { width: 416px !important; height: 82px !important; font-size: 20px !important; line-height: 28px !important; margin-bottom: 18px !important; }
                .bf-feature-icon { width: 24px !important; height: 24px !important; font-size: 16px !important; margin-right: 18px !important; margin-left: 10px !important; border-radius: 50% !important; }
                .bf-book-image { width: 340px !important; height: 519px !important; order: 0 !important; }
                .bf-book-image img { width: 451px !important; height: 465px !important; }
                .bf-cta-button { margin-top: 15px !important; }
                .bf-button { font-size: 22px !important; padding: 15px 58px !important; gap: 14px !important; }
                .bf-button svg { font-size: 27px !important; margin-right: 11px !important; }
              }
            `}
          </style>

          {/* Heading */}
          <div id="about-book" className="sm:px-3" style={{ marginBottom: 14 }}>
            <h2
              className="bf-heading"
              style={{
                fontFamily: "Tinos, serif",
                fontWeight: 700,
                color: COLORS.textDark,
              }}
            >
              What is{" "}
              <span style={{ color: COLORS.gold }}>
                Timeless Wealth Simplified
              </span>
              <br />
              <span style={{ color: COLORS.textDark }}>Book All About?</span>
            </h2>
          </div>

          {/* Subheading */}
          <div
            className="bf-subheading overflow-x-hidden"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              color: COLORS.textBody,
              letterSpacing: "0px",
              textAlign: "center",
              margin: "0 auto",
            }}
          >
            Turns Complex Real Estate Concepts into Simple, Actionable Strategies for UHNIs.
          </div>

          {/* Features & Book Layout */}
          <div
            className="bf-content-layout px-10 lg:px-10"
            style={{
              display: "flex",
              margin: "0 auto",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Left Feature List */}
            <div className="flex flex-col items-stretch text-justify md:items-end w-full md:flex-1 gap-3">
    {featuresLeft.map((feature, idx) => (
      <p
        key={idx}
        className="
          flex items-start w-full 
          rounded-[16px] border-l-4 
          px-3 py-3 md:py-4 shadow-md text-justify
        "
        style={{
          background: COLORS.goldGradient,
          borderLeftColor: "rgba(13, 44, 75, 1)",
          boxShadow: COLORS.featureShadow,
          fontFamily: "Inter, sans-serif",
          color: COLORS.textBody,
        }}
      >
        <span
          className="
            flex items-center justify-center 
            rounded-full mr-3 mt-1 md:mr-4 ml-1 
            text-white font-bold 
            text-[12px] md:text-[16px] 
            w-5 h-5 md:w-6 md:h-6 flex-shrink-0
          "
          style={{ background: COLORS.goldLight }}
        >
          ✔
        </span>
        <span className="text-[14px] text-justify leading-[1.35] md:text-[17px]" style={{wordSpacing: 'normal'}}>
          {feature}
        </span>
      </p>
    ))}
  </div>

            {/* Book Image */}
            <div
              className="bf-book-image"
              style={{
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 38,
              }}
            >
           <img
  src={bookimage}
  
  alt="Dubai Rental Wealth Simplified Book"
  className="lg:mt-[0px]"
/>
            </div>

            {/* Right Feature List */}
           <div className="flex flex-col items-stretch md:items-start w-full md:flex-1 gap-3">
    {featuresRight.map((feature, idx) => (
      <p
        key={idx}
        className="
          flex items-start w-full 
          rounded-[16px] border-l-4 
          px-3 py-3 md:py-4 shadow-md text-left
        "
        style={{
          background: COLORS.goldGradient,
          borderLeftColor: "rgba(13, 44, 75, 1)",
          boxShadow: COLORS.featureShadow,
          fontFamily: "Inter, sans-serif",
          color: COLORS.textBody,
        }}
      >
        <span
          className="
            flex items-center justify-center 
            rounded-full mr-3 mt-1 md:mr-4 ml-1
            text-white font-bold 
            text-[12px] md:text-[18px] 
            w-5 h-5 md:w-6 md:h-6 flex-shrink-0
          "
          style={{ background: COLORS.goldLight }}
        >
          ✔
        </span>
        <span className="text-[14px] leading-[1.35] text-justify md:text-[17px]">
          {feature}
        </span>
      </p>
    ))}
  </div>
          </div>

          {/* CTA Buttons */}
          <div className="button mt-12 lg:mt-20 xl:mt-0">
            <CTA_button />
          </div>

        </div>
      </section>

      {/* 📖 What Is Book About Section */}
      <section id="about-author" className="py-10 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="space-y-6 lg:w-[50%] text-center lg:text-left">
              <h2 className="text-black font-serif text-[32px] sm:text-[40px] lg:text-[40px] xl:text-[45px] font-bold leading-tight">
                Meet The <span className="text-[#C89B3C]">Visionary </span>{" "}
                Behind The Book
              </h2>

              <h3 className="text-[24px] sm:text-[25px] font-bold text-[#101828]">
                <a href="https://DrMamataJain.com" className="underline" target="_blank" rel="noreferrer">
          Dr. Mamata Dhiraj Jain
        </a>
              </h3>

              <ul className="lg:pt-6 pr-5 sm:pr-0 space-y-4 text-[#374151] text-justify text-[22px]">
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
                  She is a{" "}
                  <span className="font-bold">
                    Visionary Entrepreneur and Philanthropist, 
                  </span>
                   recognised for her transformative work in Dubai’s real estate market.

                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
                  As the managing director of{" "}
                  <span className="font-bold">
                    <span className="font-nunito font-bold">1XL</span>
                  </span>
                 , she has led the company to become a pioneer in sustainable real estate, blending cutting-edge technology with eco-friendly practices to create impactful infrastructure.


                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#374151] font-bold mt-1">•</span>
                <div>
Her journey from humble beginnings to a leader in the competitive Dubai market reflects her resilience and entrepreneurial spirit.

                </div>
              </li>
            </ul>

            </div>

            <div className="flex justify-center lg:justify-end mb-5 -mt-5">
              <img
                src={img3}
                alt="Author"
                className="w-[300px] sm:w-[400px] lg:w-[480px] xl:w-[550px] xl:ml-5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Information section */}
       <section className="bg-gradient-to-b from-[#3B7EAE] to-[#101828] py-10 px-4 sm:px-6 lg:px-16 xl:px-60">
      <center className="lg:text-[40px] xl:text-[45px] text-[35px] text-[#F9C646]">
          Beyond the Book: A Legacy of Impact
        </center>
        <center className="lg:text-[22px] text-[20px] px-2 sm:px-4 text-white mt-5 text-justify">
         Dr. Mamata Jain has been recognised for her academic excellence and pioneering innovations in real estate. She is a TEDx speaker and earned her{" "}
          <span className="text-[#F9C646]">PhD in 2025 </span>
         for groundbreaking research on FDI and Dubai’s Property Market Evolution, establishing her as a thought leader in the industry.
          <span className="text-[#F9C646]"> Through <span className="font-nunito">1XL</span> Infra,</span> she has<span className="text-[#F9C646]"> 4 pending patents & 2 awards</span> for sustainable urban spaces, aiming to transform real estate with eco-friendly solutions that empower communities. Beyond business, her vision extends to the 
          <span className="text-[#F9C646]"> Jainam Jivika Foundation (JJF), </span>
         where she champions social welfare, education, healthcare and environmental sustainability.


        </center>
        <center className="lg:text-[22px] text-[20px] text-white font-bold mt-5">
          Follow her journey and insights on @MamataJain<span className="font-nunito font-bold">1XL</span>
        </center>
        <center className="flex flex-wrap justify-center gap-2 lg:gap-5 mt-10">
          <a
            href="https://www.instagram.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Instagram"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Instagram
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/company/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="LinkedIn"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              LinkedIn
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Facebook"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Facebook
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <a
            href="https://www.youtube.com/@MamataJain1XL"
            className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="YouTube"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              YouTube
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>

          <a
            href="https://x.com/MamataJain1XL"
            className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="X"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              X
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <a
            href="https://www.threads.com/@MamataJain1XL"
            className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Threads"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Threads
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 16 16"
            >
              <path
                fill="#fff"
                d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
              />
            </svg>
          </a>



          <a
            href="https://www.pinterest.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Pinterest"
            target="blank"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Pinterest
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
            </svg>
          </a>
        </center>
      </section>

      {/* Image Section */}
      {/* Awards Section */}
      {/* Photo Gallery */}
      <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 35s linear infinite;
          }

          .marquee-container:hover .marquee-track {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Awards Section */}
      {/* <section className="py-12 bg-white px-4 sm:px-6 lg:px-8 mt-2">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-8">
            <div className="overflow-hidden py-8">
              <div className="flex justify-center gap-6 md:gap-8 px-4 flex-wrap">
                {awardsRow1.map((award, idx) => (
                  <div
                    key={`award-row1-${idx}`}
                    className="flex-shrink-0 w-full max-w-[360px] sm:w-[360px]"
                  >
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                      <div className="h-[240px] md:h-[260px] lg:h-[280px] flex items-center justify-center bg-gray-50">
                        <img loading = "lazy"
                          src={award.img}
                          alt={award.label}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="bg-white px-4 py-4">
                        <p className="text-[14px] md:text-[16px] font-semibold text-[#C89B3C] text-center">
                          {award.label}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="marquee-container overflow-hidden w-full py-4">
  <div className="marquee-track flex gap-8">
    {[...Array(2)].map((_, setIndex) => (
      <React.Fragment key={setIndex}>
        {awardsRow2.map((award, idx) => (
          <div
            key={`row2-${setIndex}-${idx}`}
            className="flex-shrink-0 w-[320px]"
          >
            <div className="bg-white rounded-2xl shadow-md overflow-hidden h-[390px] flex flex-col">
              
              <div className="h-[330px] flex items-center justify-center bg-gray-50">
                <img
                  loading="lazy"
                  src={award.img}
                  alt={award.label}
                  className="max-w-full w-[370px] max-h-full object-contain"
                />
              </div>

              <div className="flex-1 px-4 flex items-center justify-center">
                <p className="text-[15px] font-semibold text-[#C89B3C] text-center leading-tight">
                  {award.label}
                </p>
              </div>

            </div>
          </div>
        ))}
      </React.Fragment>
    ))}
  </div>
</div>

          </div>

          {/* CTA Buttons */}
          {/* <div
            className="
              flex flex-wrap justify-center md:justify-center 
              gap-7 mt-10 w-full px-2 sm:px-4 cursor-pointer
              lg:mr-10 lg:pl-1 lg:pr-0
            "
          >
            <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)
            }
            className="w-full sm:w-auto animate-bounce cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-[#C89B3C] px-6 py-3 text-white font-medium text-base sm:text-lg hover:bg-[#5a4311] transition-colors duration-200"
          >
            📘 Get Your Hard Copy Now
          </button>

            <button
              onClick={() =>
                (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)
              }
             className="w-full sm:w-auto animate-bounce cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-[#C89B3C] px-6 py-3 text-white font-medium text-base sm:text-lg hover:bg-[#5a4311] transition-colors duration-200"
            >
              📥 Get Your Digital Copy Now
            </button>
          </div>
        </div> 
      </section> */}

      {/* Testimonials Section */}
      <section id="test" className="bg-gradient-to-b from-[#3B7EAE] to-[#101828] py-12 lg:py-16 lg:mt-12 xl:mt-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl xl:text-[45px]  sm:text-3xl xl:-mt-5 lg:text-[40px] font-serif font-bold text-center text-white leading-tight">
            What Users are Saying About
            <br />
            <span className="text-[#C89B3C]">
              {" "}
              Timeless Wealth Simplified Book?
            </span>
          </h2>
          <p className="text-center mt-3 text-sm sm:text-[18px] text-white">
            Real Stories of Impact from Investors, Leaders & Family Offices.

          </p>

          <div className="mt-8 lg:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonialscard.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden bg-cover bg-center p-8 relative 
                 w-full h-[300px] sm:h-[320px] lg:h-[350px]"
                style={{
                  backgroundImage: `url(${tbg})`,
                }}
              >
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-[18px] font-bold text-[#FFFFFF] text-center">
                    {testimonial.name}
                  </h3>

                  <p className="text-[#FFFFFF] text-[16px] text-center mb-6">
                    {testimonial.title}
                  </p>

                  <div className="flex justify-center mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M8.9237 12.451C8.3672 12.4529 7.82054 12.598 7.33634 12.8723C8.01804 11.1078 9.14869 9.55184 10.6164 8.35847C10.7004 8.28932 10.7699 8.2043 10.821 8.10827C10.8721 8.01224 10.9038 7.90709 10.9143 7.79881C10.9248 7.69053 10.9138 7.58124 10.8821 7.4772C10.8503 7.37315 10.7984 7.27638 10.7292 7.1924C10.6601 7.10843 10.5751 7.03889 10.479 6.98778C10.383 6.93666 10.2778 6.90496 10.1696 6.89448C10.0613 6.884 9.952 6.89495 9.84796 6.92671C9.74391 6.95846 9.64713 7.0104 9.56316 7.07956C6.55394 9.52454 5.21484 12.9099 5.21484 15.0088C5.22003 15.751 5.44119 16.4756 5.85132 17.0941C6.26146 17.7126 6.84281 18.1984 7.52442 18.492C7.96554 18.7057 8.44861 18.8188 8.93875 18.823C9.37016 18.844 9.80135 18.7771 10.2061 18.6265C10.6109 18.4758 10.9809 18.2445 11.2937 17.9466C11.6064 17.6487 11.8554 17.2904 12.0255 16.8934C12.1957 16.4964 12.2834 16.0689 12.2834 15.637C12.2834 15.2051 12.1957 14.7777 12.0255 14.3806C11.8554 13.9836 11.6064 13.6253 11.2937 13.3274C10.9809 13.0295 10.6109 12.7982 10.2061 12.6475C9.80135 12.4969 9.37016 12.43 8.93875 12.451H8.9237Z" fill="#C89B3C" />
                    <path d="M17.3026 12.4508C16.746 12.452 16.1992 12.5971 15.7152 12.872C16.3967 11.1094 17.5243 9.55396 18.9878 8.35822C19.0794 8.2922 19.1565 8.20813 19.2144 8.11119C19.2723 8.01424 19.3097 7.90648 19.3244 7.79453C19.3391 7.68257 19.3307 7.5688 19.2998 7.46021C19.2688 7.35161 19.216 7.2505 19.1445 7.16309C19.0731 7.07568 18.9844 7.00382 18.8842 6.95193C18.7839 6.90004 18.674 6.86922 18.5614 6.86138C18.4488 6.85353 18.3357 6.86881 18.2292 6.90629C18.1227 6.94377 18.025 7.00265 17.9421 7.07931C14.9329 9.52429 13.5938 12.9097 13.5938 15.0086C13.5973 15.7423 13.812 16.4595 14.2122 17.0745C14.6124 17.6895 15.1812 18.1763 15.8507 18.4767C16.303 18.6967 16.7997 18.8099 17.3026 18.8077C17.734 18.8287 18.1652 18.7618 18.57 18.6112C18.9748 18.4605 19.3448 18.2292 19.6575 17.9313C19.9703 17.6334 20.2193 17.2751 20.3894 16.8781C20.5595 16.4811 20.6472 16.0536 20.6472 15.6217C20.6472 15.1898 20.5595 14.7624 20.3894 14.3654C20.2193 13.9683 19.9703 13.61 19.6575 13.3121C19.3448 13.0142 18.9748 12.7829 18.57 12.6323C18.1652 12.4816 17.734 12.4147 17.3026 12.4357V12.4508Z" fill="#C89B3C" />
                  </svg></div>

                  <p className="text-[#FFFFFF] -mt-2 text-justify leading-relaxed text-[16px]">
                    "{testimonial.quote}"
                  </p>
                  <p>
                    <svg className=" justify-self-center lg:mt-1 -mt-1"  width="96" height="16" viewBox="0 0 96 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.67932 1.53058C7.70854 1.47155 7.75367 1.42187 7.80963 1.38713C7.86558 1.35239 7.93013 1.33398 7.99599 1.33398C8.06185 1.33398 8.1264 1.35239 8.18236 1.38713C8.23831 1.42187 8.28344 1.47155 8.31266 1.53058L9.85266 4.64991C9.95411 4.85523 10.1039 5.03285 10.2891 5.16755C10.4743 5.30225 10.6894 5.38999 10.916 5.42325L14.36 5.92725C14.4252 5.9367 14.4866 5.96423 14.537 6.00671C14.5874 6.0492 14.6249 6.10495 14.6453 6.16765C14.6657 6.23036 14.6682 6.29752 14.6524 6.36154C14.6366 6.42556 14.6032 6.48388 14.556 6.52991L12.0653 8.95525C11.9011 9.11531 11.7782 9.3129 11.7072 9.531C11.6363 9.7491 11.6194 9.98117 11.658 10.2072L12.246 13.6339C12.2575 13.6991 12.2505 13.7663 12.2257 13.8277C12.2008 13.8891 12.1593 13.9423 12.1057 13.9812C12.0521 14.0202 11.9886 14.0432 11.9226 14.0478C11.8565 14.0524 11.7905 14.0384 11.732 14.0072L8.65332 12.3886C8.45047 12.2821 8.22478 12.2264 7.99566 12.2264C7.76654 12.2264 7.54085 12.2821 7.33799 12.3886L4.25999 14.0072C4.20155 14.0382 4.13559 14.0521 4.06963 14.0474C4.00366 14.0427 3.94034 14.0196 3.88685 13.9807C3.83337 13.9418 3.79188 13.8887 3.7671 13.8274C3.74231 13.7661 3.73523 13.699 3.74666 13.6339L4.33399 10.2079C4.37279 9.98174 4.35598 9.74951 4.28502 9.53128C4.21405 9.31304 4.09106 9.11535 3.92666 8.95525L1.43599 6.53058C1.38839 6.4846 1.35465 6.42618 1.33863 6.36196C1.32261 6.29775 1.32495 6.23033 1.34538 6.16737C1.36581 6.10442 1.4035 6.04847 1.45418 6.0059C1.50485 5.96333 1.56646 5.93585 1.63199 5.92658L5.07532 5.42325C5.30216 5.39025 5.51758 5.30262 5.70305 5.1679C5.88851 5.03319 6.03846 4.85543 6.13999 4.64991L7.67932 1.53058Z" fill="#F9C646" stroke="#F9C646" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M27.6793 1.53058C27.7085 1.47155 27.7537 1.42187 27.8096 1.38713C27.8656 1.35239 27.9301 1.33398 27.996 1.33398C28.0619 1.33398 28.1264 1.35239 28.1824 1.38713C28.2383 1.42187 28.2834 1.47155 28.3127 1.53058L29.8527 4.64991C29.9541 4.85523 30.1039 5.03285 30.2891 5.16755C30.4743 5.30225 30.6894 5.38999 30.916 5.42325L34.36 5.92725C34.4252 5.9367 34.4866 5.96423 34.537 6.00671C34.5874 6.0492 34.6249 6.10495 34.6453 6.16765C34.6657 6.23036 34.6682 6.29752 34.6524 6.36154C34.6366 6.42556 34.6032 6.48388 34.556 6.52991L32.0653 8.95525C31.9011 9.11531 31.7782 9.3129 31.7072 9.531C31.6363 9.7491 31.6194 9.98117 31.658 10.2072L32.246 13.6339C32.2575 13.6991 32.2505 13.7663 32.2257 13.8277C32.2008 13.8891 32.1593 13.9423 32.1057 13.9812C32.0521 14.0202 31.9886 14.0432 31.9226 14.0478C31.8565 14.0524 31.7905 14.0384 31.732 14.0072L28.6533 12.3886C28.4505 12.2821 28.2248 12.2264 27.9957 12.2264C27.7665 12.2264 27.5408 12.2821 27.338 12.3886L24.26 14.0072C24.2015 14.0382 24.1356 14.0521 24.0696 14.0474C24.0037 14.0427 23.9403 14.0196 23.8869 13.9807C23.8334 13.9418 23.7919 13.8887 23.7671 13.8274C23.7423 13.7661 23.7352 13.699 23.7467 13.6339L24.334 10.2079C24.3728 9.98174 24.356 9.74951 24.285 9.53128C24.2141 9.31304 24.0911 9.11535 23.9267 8.95525L21.436 6.53058C21.3884 6.4846 21.3547 6.42618 21.3386 6.36196C21.3226 6.29775 21.3249 6.23033 21.3454 6.16737C21.3658 6.10442 21.4035 6.04847 21.4542 6.0059C21.5048 5.96333 21.5665 5.93585 21.632 5.92658L25.0753 5.42325C25.3022 5.39025 25.5176 5.30262 25.703 5.1679C25.8885 5.03319 26.0385 4.85543 26.14 4.64991L27.6793 1.53058Z" fill="#F9C646" stroke="#F9C646" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M47.6793 1.53058C47.7085 1.47155 47.7537 1.42187 47.8096 1.38713C47.8656 1.35239 47.9301 1.33398 47.996 1.33398C48.0619 1.33398 48.1264 1.35239 48.1824 1.38713C48.2383 1.42187 48.2834 1.47155 48.3127 1.53058L49.8527 4.64991C49.9541 4.85523 50.1039 5.03285 50.2891 5.16755C50.4743 5.30225 50.6894 5.38999 50.916 5.42325L54.36 5.92725C54.4252 5.9367 54.4866 5.96423 54.537 6.00671C54.5874 6.0492 54.6249 6.10495 54.6453 6.16765C54.6657 6.23036 54.6682 6.29752 54.6524 6.36154C54.6366 6.42556 54.6032 6.48388 54.556 6.52991L52.0653 8.95525C51.9011 9.11531 51.7782 9.3129 51.7072 9.531C51.6363 9.7491 51.6194 9.98117 51.658 10.2072L52.246 13.6339C52.2575 13.6991 52.2505 13.7663 52.2257 13.8277C52.2008 13.8891 52.1593 13.9423 52.1057 13.9812C52.0521 14.0202 51.9886 14.0432 51.9226 14.0478C51.8565 14.0524 51.7905 14.0384 51.732 14.0072L48.6533 12.3886C48.4505 12.2821 48.2248 12.2264 47.9957 12.2264C47.7665 12.2264 47.5408 12.2821 47.338 12.3886L44.26 14.0072C44.2015 14.0382 44.1356 14.0521 44.0696 14.0474C44.0037 14.0427 43.9403 14.0196 43.8869 13.9807C43.8334 13.9418 43.7919 13.8887 43.7671 13.8274C43.7423 13.7661 43.7352 13.699 43.7467 13.6339L44.334 10.2079C44.3728 9.98174 44.356 9.74951 44.285 9.53128C44.2141 9.31304 44.0911 9.11535 43.9267 8.95525L41.436 6.53058C41.3884 6.4846 41.3547 6.42618 41.3386 6.36196C41.3226 6.29775 41.3249 6.23033 41.3454 6.16737C41.3658 6.10442 41.4035 6.04847 41.4542 6.0059C41.5048 5.96333 41.5665 5.93585 41.632 5.92658L45.0753 5.42325C45.3022 5.39025 45.5176 5.30262 45.703 5.1679C45.8885 5.03319 46.0385 4.85543 46.14 4.64991L47.6793 1.53058Z" fill="#F9C646" stroke="#F9C646" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M67.6793 1.53058C67.7085 1.47155 67.7537 1.42187 67.8096 1.38713C67.8656 1.35239 67.9301 1.33398 67.996 1.33398C68.0619 1.33398 68.1264 1.35239 68.1824 1.38713C68.2383 1.42187 68.2834 1.47155 68.3127 1.53058L69.8527 4.64991C69.9541 4.85523 70.1039 5.03285 70.2891 5.16755C70.4743 5.30225 70.6894 5.38999 70.916 5.42325L74.36 5.92725C74.4252 5.9367 74.4866 5.96423 74.537 6.00671C74.5874 6.0492 74.6249 6.10495 74.6453 6.16765C74.6657 6.23036 74.6682 6.29752 74.6524 6.36154C74.6366 6.42556 74.6032 6.48388 74.556 6.52991L72.0653 8.95525C71.9011 9.11531 71.7782 9.3129 71.7072 9.531C71.6363 9.7491 71.6194 9.98117 71.658 10.2072L72.246 13.6339C72.2575 13.6991 72.2505 13.7663 72.2257 13.8277C72.2008 13.8891 72.1593 13.9423 72.1057 13.9812C72.0521 14.0202 71.9886 14.0432 71.9226 14.0478C71.8565 14.0524 71.7905 14.0384 71.732 14.0072L68.6533 12.3886C68.4505 12.2821 68.2248 12.2264 67.9957 12.2264C67.7665 12.2264 67.5408 12.2821 67.338 12.3886L64.26 14.0072C64.2015 14.0382 64.1356 14.0521 64.0696 14.0474C64.0037 14.0427 63.9403 14.0196 63.8869 13.9807C63.8334 13.9418 63.7919 13.8887 63.7671 13.8274C63.7423 13.7661 63.7352 13.699 63.7467 13.6339L64.334 10.2079C64.3728 9.98174 64.356 9.74951 64.285 9.53128C64.2141 9.31304 64.0911 9.11535 63.9267 8.95525L61.436 6.53058C61.3884 6.4846 61.3547 6.42618 61.3386 6.36196C61.3226 6.29775 61.3249 6.23033 61.3454 6.16737C61.3658 6.10442 61.4035 6.04847 61.4542 6.0059C61.5048 5.96333 61.5665 5.93585 61.632 5.92658L65.0753 5.42325C65.3022 5.39025 65.5176 5.30262 65.703 5.1679C65.8885 5.03319 66.0385 4.85543 66.14 4.64991L67.6793 1.53058Z" fill="#F9C646" stroke="#F9C646" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M87.6793 1.53058C87.7085 1.47155 87.7537 1.42187 87.8096 1.38713C87.8656 1.35239 87.9301 1.33398 87.996 1.33398C88.0619 1.33398 88.1264 1.35239 88.1824 1.38713C88.2383 1.42187 88.2834 1.47155 88.3127 1.53058L89.8527 4.64991C89.9541 4.85523 90.1039 5.03285 90.2891 5.16755C90.4743 5.30225 90.6894 5.38999 90.916 5.42325L94.36 5.92725C94.4252 5.9367 94.4866 5.96423 94.537 6.00671C94.5874 6.0492 94.6249 6.10495 94.6453 6.16765C94.6657 6.23036 94.6682 6.29752 94.6524 6.36154C94.6366 6.42556 94.6032 6.48388 94.556 6.52991L92.0653 8.95525C91.9011 9.11531 91.7782 9.3129 91.7072 9.531C91.6363 9.7491 91.6194 9.98117 91.658 10.2072L92.246 13.6339C92.2575 13.6991 92.2505 13.7663 92.2257 13.8277C92.2008 13.8891 92.1593 13.9423 92.1057 13.9812C92.0521 14.0202 91.9886 14.0432 91.9226 14.0478C91.8565 14.0524 91.7905 14.0384 91.732 14.0072L88.6533 12.3886C88.4505 12.2821 88.2248 12.2264 87.9957 12.2264C87.7665 12.2264 87.5408 12.2821 87.338 12.3886L84.26 14.0072C84.2015 14.0382 84.1356 14.0521 84.0696 14.0474C84.0037 14.0427 83.9403 14.0196 83.8869 13.9807C83.8334 13.9418 83.7919 13.8887 83.7671 13.8274C83.7423 13.7661 83.7352 13.699 83.7467 13.6339L84.334 10.2079C84.3728 9.98174 84.356 9.74951 84.285 9.53128C84.2141 9.31304 84.0911 9.11535 83.9267 8.95525L81.436 6.53058C81.3884 6.4846 81.3547 6.42618 81.3386 6.36196C81.3226 6.29775 81.3249 6.23033 81.3454 6.16737C81.3658 6.10442 81.4035 6.04847 81.4542 6.0059C81.5048 5.96333 81.5665 5.93585 81.632 5.92658L85.0753 5.42325C85.3022 5.39025 85.5176 5.30262 85.703 5.1679C85.8885 5.03319 86.0385 4.85543 86.14 4.64991L87.6793 1.53058Z" fill="#F9C646" stroke="#F9C646" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                    </p>
                </div>
              </div>
            ))}
          </div>


        </div>
        {/* Buttons */}
        <div className="flex flex-col mt-14 sm:flex-row gap-4 justify-center"
         style={{animation: 'heartbeat 1s ease-in-out infinite'}}>
          {/* Hardcopy Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)
            }
            className="flex items-center justify-center gap-2 border-[C89B3C] cursor-pointer rounded-lg bg-[#C89B3C] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:border-[#C89B3C] hover:bg-[#101828] transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl"

          >
            📘 Get Your Hard Copy Now
          </button>

          {/* eBook Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)
            }
            className="flex items-center justify-center border-[C89B3C] gap-2 hover:border-[#C89B3C] cursor-pointer rounded-lg bg-[#C89B3C] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#101828] transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl"
          >

            📥 Get Your Digital Copy Now
          </button>
        </div>
      </section>


      {/* Learnings Section */}
      <section className="bg-white py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl xl:text-[45px] lg:text-[40px] font-serif font-bold text-center text-[#0D0D0D] leading-snug">
          What You Will Learn in
          <br />
          <span className="text-[#C89B3C]">
            Timeless Wealth Simplified Book?
          </span>
        </h2>
        <p className="text-center mt-3 text-sm sm:text-[18px] text-[#0D0D0D]">
          A Complete UHNI Framework to Build, Grow & Preserve Generational Wealth through Real Estate.


        </p>

        <div className="max-w-8xl mx-auto flex flex-col lg:flex-row
  items-start lg:items-start
  justify-between lg:gap-10 my-10">

          {/* Left scrollable content */}
          <div className="flex-1 h-[350px] lg:h-[400px] overflow-y-auto w-full
  flex flex-col items-start justify-start
  px-0 lg:ml-25
  scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 
  hover:scrollbar-thumb-gray-300 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">



<div className="flex flex-col gap-4 w-full items-start sm:items-center px-1 sm:pr-10 sm:px-0">

              {learnings.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 shadow-sm border border-gray-100
  w-full sm:max-w-[640px]"
                >
                  <div className="mt-1 bg-gradient-to-b from-[#3B7EAE] to-[#101828] p-1 rounded-full flex-shrink-0">
                    <Check className="text-white w-4 h-4" />
                  </div>
                  <p className="text-gray-700 text-sm sm:text-[20px] leading-relaxed">
                    <span className="font-bold">{item.title}</span> {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Book Image */}
          <div className="hidden md:block flex-1 mx-auto flex justify-center lg:justify-end items-center lg:h-[400px]">
            <img
              src={booke}
               style={{
      filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))'
    }}
              alt="FDI & Property Market Evolution Book"
              className="w-[460px] mx-auto justify-center flex sm:w-[400px] md:w-[440px] lg:w-[300px] xl:w-[670px] xl:h-[470px] -mt-5 drop-shadow-2xl object-contain"
            />
          </div>
          <div className="block md:hidden flex-1 flex justify-center mx-auto lg:justify-end items-center mt-4 lg:h-[400px]">
            <img
              src={c}
               style={{
      filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))'
    }}
              alt="FDI & Property Market Evolution Book"
              className="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[500px] xl:w-[550px] drop-shadow-2xl object-contain"
            />
          </div>
        </div>
        <center className="my-10 lg:mt-20 px-4">
          <CTA_button />
        </center>
      </section>



      {/* Who Is For Section */}
      <section className="bg-[#1E466F0D] py-6 -mt-8 sm:mt-0 lg:py-16 px-4 sm:px-6  lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2
            className="font-serif xl:text-[45px] font-bold text-2xl lg:text-[40px] tracking-normal text-center"
          >
            Who is{" "}
            <span className="text-[#C89B3C]">
              Timeless Wealth Simplified
            </span>{" "}

            Book for?
          </h2>
          <p className="text-center mt-3 text-sm sm:text-[18px] text-[#0D0D0D]">
            A Definitive Guide Tailored for Visionaries Building Generational Wealth.

          </p>


          {/* Grid */}
           <div className="py-12 px-4 sm:px-6 lg:px-8 -mt-10 sm:mt-0">
      <div className="max-w-7xl mx-auto">
        <div className="mt-8 lg:mt-12 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {whoisfor.slice(0, 4).map((item, idx) => (
            <div
              key={idx}
              className="bg-white border-l-4 border-[#101828] rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-[505px] mx-auto sm:mx-0"
            >
              <div className="flex items-start gap-3">
                {/* Small icon box so text stays left */}
                <div className="p-2 bg-[#1E466F26] rounded-lg flex items-center justify-center w-[45px] h-[45px] shrink-0">
                  {item.icon}
                </div>

                {/* Content block */}
                <div className="flex flex-col text-left w-full">
                  <h3 className="font-bold text-[18px] sm:text-[22px] text-[#1a1a1a] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[#0D0D0D] text-justify text-sm sm:text-[17px] mt-1 leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="list-disc pl-4 text-[#0D0D0D] text-sm sm:text-[17px] space-y-1 mt-2">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
       <div className="relative w-full max-w-[1202px] h-auto min-h-[153px] mt-8 md:mt-12 lg:mt-15 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Main quote box */}
      <div className="w-full h-[153px]  bg-gradient-to-br from-[#101828] to-[#3B7EAE] rounded-xl md:rounded-2xl flex flex-col items-center justify-center px-6 sm:px-8 md:px-10 lg:px-12 py-6 sm:py-7 md:py-8 shadow-2xl">
        {/* Quote text */}
        <p className="text-white text-center italic text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-3 sm:mb-4">
          “Timeless wealth is not built by chasing returns, but by owning assets that endure.”

        </p>
        
        {/* Author name */}
        <p className="text-yellow-500 font-semibold text-sm sm:text-base md:text-lg">
          — Dr. Mamata Dhiraj Jain
        </p>
      </div>
    </div>



        </div>
         
       

        <div className="flex flex-wrap justify-center gap-4 px-4 mt-10"  style={{
                animation: 'heartbeat 1s ease-in-out infinite'
              }}>
          {/* Hardcopy Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)
            }
            className="flex items-center hover:from-[#C89B3C] hover:to-[#C89B3C] justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#3B7EAE] to-[#101828] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl"

          >
            📘 Get Your Hard Copy Now
          </button>

          {/* eBook Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)
            }
            className="flex items-center hover:from-[#C89B3C] hover:to-[#C89B3C] justify-center gap-2 cursor-pointer rounded-lg bg-gradient-to-b from-[#3B7EAE] to-[#101828] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] transition-colors duration-200 w-full sm:w-auto box 
          box-shadow shadow-2xl"
          >

            📥 Get Your Digital Copy Now
          </button>
        </div>
      </section>

      {/* what inside  */}
      <section className="py-16 sm:py-20 px-4">

        {/* Heading */}
        <div className="text-center max-w-5xl mx-auto">
          <h2 className="text-2xl xl:text-[45px] font-serif sm:text-[40px] font-bold text-[#1a1a1a]">
            What is Inside <span className="text-[#C89B3C]">Timeless Wealth Simplified Book</span>
          </h2>

          <p className="text-[#0D0D0D] mt-3 text-[18px]">
            A Complete Blueprint for Building, Growing & Preserving Generational Wealth <br />
            Through Real Estate.  
          </p>
        </div>

        {/* Center Image */}
        <div className="flex justify-center">
          <img
            src={c}
            style={{
      filter: 'drop-shadow(0 20px 80px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 40px rgba(212, 175, 55, 0.3))'
    }}
            alt="Timeless Wealth Simplified Book"
            className="w-[260px] sm:w-[300px] md:w-[350px] drop-shadow-xl"
          />
        </div>

        {/* Cards Section */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-bold text-lg text-[#1a1a1a] mb-2">{item.title}</h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
        <center className="mt-10 lg:mt-15 px-4">
          <CTA_button />
        </center>
      </section>




      {/* Chapters Section */}
      <section>
        <div className="relative bg-white py-8 lg:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">

          <div className="max-w-5xl mx-auto relative z-10">
            {/* Header */}
            <div className="max-w-7xl text-center mb-8 lg:mb-12">
              <h2 className="font-ibmplex text-center text-[32px] xl:text-[45px] sm:text-[40px] lg:text-[40px] font-serif font-bold leading-tight mb-4 lg:mb-6">
                <span className="text-black">Chapter Highlights of <span className="text-[#C89B3C]">
                  Timeless Wealth Simplified Book
                </span> </span>

              </h2>

              <p className="text-[14px] lg:text-[16px] text-center text-black mb-4">
                Clear, compelling one-liner insights for each major chapter in the style you requested.
              </p>

            </div>
            <div className='justify-center align-center mt-8 lg:mt-15 items-center mb-8 lg:mb-15'>
            <img src={learned} alt="Book Image" className='w-full max-w-[300px] sm:max-w-[400px] border-12 border:bg-gradient-to-b from-[#22D9FF] to-[] lg:max-w-[473px] h-auto mx-auto' />
          </div>
             



            {/* Chapter Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Chapters */}
              <div className="space-y-0">
                {chapters.map((chapter, index) => (
                  <div key={index} className="relative">
                    {/* Content Layout */}
                    <div
                      className={`flex flex-col md:px-10 lg:flex-row  items-center gap-4 lg:gap-6 mb-6 lg:mb-8 ${index % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                        }`}
                    >
                      {/* Number Badge */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-b from-[#22D9FF] to-[#101828] rounded-full flex items-center justify-center text-white text-[16px] sm:text-[18px] lg:text-[20px] shadow-lg z-10 relative">
                          {chapter.number}
                        </div>
                      </div>

                      {/* Content Card */}
                      <div
                        className={`flex-1 bg-[#FAF8FB] rounded-lg p-4 sm:p-5 lg:p-6 shadow-md border  border-[#FAF8FB] text-justify lg:text-left ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                          }`}
                      >
                        <h2 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[20px] font-serif font-semibold text-gray-900 mb-2">
                          {chapter.title}
                        </h2>
                        <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-justify text-[#000000BF] leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>
                    {/* Connecting Line */}
                    {index < chapters.length - 1 && (
                      <div className="hidden lg:block absolute left-1/2 top-full w-1 h-8 bg-[#1E466F] -translate-x-1/2"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center px-4">
              <CTA_button />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section>
        <div className="bg-[#1E466F0D]">
          {/* Hero Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
                {/* Left Content */}
                <div className="flex-1 space-y-4 lg:space-y-6 flex flex-col justify-between">
                  <div>
                    <h3 style={{fontFamily: 'Inter'}} className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center lg:text-left">
                      Timeless Wealth Simplified is NOT Just Another Real Estate Book! 


                    </h3>
                    <p className="text-[14px] text-justify lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 text-justify ">
                      Unlike typical real estate manuals packed with theory and generic advice, Timeless Wealth Simplified reveals elite-level strategies used by UHNIs to build, scale, and preserve generational wealth through real estate in a clear, structured, and actionable framework.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-start">
                    <img
                      src={add1}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md mx-auto rounded-[10px] "
                    />
                  </div>
                </div>

                {/* Right Content - Benefits Box */}
                <div className="flex-1 bg-[#FFFFFF] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 xl:py-10 flex flex-col justify-start mt-6 lg:mt-0">
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#1E466F] mb-2">
                          📘 This book gives you:
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] text-justify  sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        A step-by-step system to transition from traditional investing to legacy-grade UHNI real estate strategies.
                      </li>
                      <li className="leading-relaxed">
                        Global and UAE-focused insights to help you find premium, high-performance opportunities ahead of the market.
                      </li>
                      <li className="leading-relaxed">
                        Blueprints used by successful family offices to protect, multiply, and transfer wealth across generations.
                      </li>

                    </ul>

                    <div className="pt-6 lg:pt-10 ">
                      <p className="text-[#1E466F] text-justify lg:text-center  text-[16px]  sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        You don’t need billion-dollar resources, just the right strategy, structure, and mindset designed for long-term wealth.

                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Second Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row-reverse items-stretch justify-between gap-6 lg:gap-8">
                {/* Right Content */}
                <div className="flex-1 flex flex-col self-stretch space-y-4 lg:space-y-6">
                  <div>
                    <h3 style={{fontFamily: 'Inter'}} className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center lg:text-right">
                     We Built Generational Wealth Portfolios by Breaking the Old Rules of Real Estate!

                    </h3>
                    <p className="text-[14px] text-justify lg:text-[15px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 text-justify">
                      Gone are the days when you needed decades of experience or massive capital to build a successful property empire. This book rewrites the rules  showing you how elite investors leverage strategy, governance, resilience, and global diversification to stay ahead.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <img
                      src={add3}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md rounded-[10px] "
                    />
                  </div>
                </div>

                {/* Left Content - Success Box */}
                <div className="flex-1 flex flex-col self-stretch  bg-[#FFFFFF] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 justify-center mt-6 lg:mt-0 ">
                  <div className="space-y-4 lg:space-y-6 xl:space-y-10">
                    <div className="flex items-start gap-3 pt-4 lg:pt-10">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#1E466F] mb-2">
                          Our Insights Reveal How Nations Build Global
                          Confidence:
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] text-justify  sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        Using structured planning to align investments with family legacy and long-term vision.

                      </li>
                      <li className="leading-relaxed">
                        Leveraging diversified portfolios across residential, commercial, and specialised assets.
                      </li>
                      <li className="leading-relaxed">
                        Building resilient systems that withstand market cycles and economic uncertainty.
                      </li>
                    </ul>

                    <div className="pt-4 lg:pt-6">
                      <p className="text-[#1E466F] text-justify lg:text-center text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        Timeless Wealth Simplified proves that a strategic, well-governed portfolio outperforms size, speed, or luck every single time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Third Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
                {/* Left Content */}
                <div className="flex-1 space-y-4 lg:space-y-6 flex flex-col justify-between">
                  <div>
                    <h3 style={{fontFamily: 'Inter'}} className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center lg:text-left">
                      Our Approach to Wealth Has Created
                      Freedom, Stability & Generational Impact!
                    </h3>
                    <p className="text-[14px] lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 text-justify ">
                      By applying the frameworks inside this book, investors, entrepreneurs, and families are now building wealth that grows beyond their own lifetime.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-start">
                    <img
                      src={add2}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md mt-5 rounded-[10px]"
                    />
                  </div>
                </div>

                {/* Right Content - Benefits Box */}
                <div className="flex-1 bg-[#FFFFFF] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 flex flex-col justify-start mt-6 lg:mt-0">
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#1E466F] mb-2">
                          You'll discover how to:
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] text-justify  sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        Structure a real estate portfolio that compounds value for decades.
                      </li>
                      <li className="leading-relaxed">
                        Optimise tax efficiency and navigate global compliance.
                      </li>
                      <li className="leading-relaxed">
                        Create multi-generational succession systems that prevent conflict and protect legacy.
                      </li>
                    </ul>

                    <div className="pt-6 lg:pt-10">
                      <p className="text-[#1E466F] text-justify lg:text-center text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        This is the freedom that comes from understanding your wealth, your markets, and your long-term purpose.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* <center className="my-10 lg:my-15 px-4">
        <CTA_button />
      </center> */}

      {/* Final CTA Section */}
      <section
        id="benefits"
        className="relative py-12 lg:py-20 px-4 sm:px-6 lg:px-12 text-white"
        style={{
          backgroundImage: `url(${backimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-5xl container mx-auto relative z-10">
          <h2 className="font-ibmplex text-center text-[#FFD700] text-[20px] sm:text-[22px] lg:text-[24px] xl:text-[37px] font-bold leading-tight mb-4 lg:mb-5">
            Start Building Timeless, Generational Wealth Today
          </h2>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-justify text-white mt-2">
            Real estate is more than an asset it’s a powerful engine for legacy, stability, and long-term prosperity. With the elite strategies revealed in Timeless Wealth Simplified, you’ll learn how to invest with clarity, protect your wealth with confidence, and create a future that outlives generations.
          </p>

        </div>
        <div className="flex flex-col sm:flex-row gap-3 lg:gap-6 mt-8 lg:mt-10 justify-center px-4">
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=hardcopy&reference=${ref}`)
            }
             style={{
                animation: 'heartbeat 3s ease-in-out infinite'
              }}
            className="cursor-pointer bg-[#F9C646] border hover:bg-[#1E466F] hover:text-white border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
            
          >
            <span
              style={{
                animation: 'heartbeat 3s ease-in-out infinite'
              }}
            >
              📘 Get Your Hard Copy Now
            </span>
          </button>
          <button
            onClick={() =>
              (window.location.href = `/books/tws/checkout?type=ebook&reference=${ref}`)
            }
            style={{
                animation: 'heartbeat 3s ease-in-out infinite'
              }}
            className="cursor-pointer bg-[#F9C646] border hover:bg-[#1E466F] hover:text-white border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
          >
            <span
              style={{
                animation: 'heartbeat 3s ease-in-out infinite'
              }}
            >
             📥
              Get Your Digital Copy Now
            </span>
          </button>
        </div>
        <p
          className="text-[12px] lg:text-[14px] text-center text-white mt-6 lg:mt-8"
          style={{ fontFamily: "'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif" }}
        >
          Available in India{' '}
          <span style={{ display: 'inline-flex', verticalAlign: 'middle', width: '1em', height: '1em', marginLeft: '0.25em', marginRight: '0.25em' }}>
            {/* India flag SVG */}
            <svg
              viewBox="0 0 36 36"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              role="img"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              style={{ width: '100%', height: '100%' }}
            >
              <path fill="#138808" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-4H0v4z"></path>
              <path fill="#EEE" d="M0 13h36v10H0z"></path>
              <path fill="#F93" d="M36 13V9a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v4h36z"></path>
              <circle fill="navy" cx="18" cy="18" r="4"></circle>
              <circle fill="#EEE" cx="18" cy="18" r="3"></circle>
              <path fill="#6666B3" d="M18 15l.146 2.264 1.001-2.035-.73 2.147 1.704-1.498-1.497 1.705 2.147-.731-2.035 1.002L21 18l-2.264.146 2.035 1.001-2.147-.73 1.497 1.704-1.704-1.497.73 2.147-1.001-2.035L18 21l-.146-2.264-1.002 2.035.731-2.147-1.705 1.497 1.498-1.704-2.147.73 2.035-1.001L15 18l2.264-.146-2.035-1.002 2.147.731-1.498-1.705 1.705 1.498-.731-2.147 1.002 2.035z"></path>
              <circle fill="navy" cx="18" cy="18" r="1"></circle>
            </svg>
          </span>
          and UAE{' '}
          <span style={{ display: 'inline-flex', verticalAlign: 'middle', width: '1em', height: '1em', marginLeft: '0.25em', marginRight: '0.25em' }}>
            {/* UAE flag SVG */}
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 496 496"
              xmlSpace="preserve"
              style={{ width: '100%', height: '100%' }}
            >
              <path style={{ fill: '#4C4B4B' }} d="M0,304v65.6C0,396.8,21.6,416,48,416h400c26.4,0,48-19.2,48-46.4V304H0z" />
              <path style={{ fill: '#49A948' }} d="M448,80H48C21.6,80,0,99.2,0,126.4V192h496v-65.6C496,99.2,474.4,80,448,80z" />
              <rect y="192" style={{ fill: '#FFFFFF' }} width="496" height="112" />
              <path style={{ fill: '#3F3F3F' }} d="M446.4,416c26.4,0,49.6-19.2,49.6-46.4V304H315.2L446.4,416z" />
              <path style={{ fill: '#369933' }} d="M448,80H48l132.8,112H496v-65.6C496,99.2,474.4,80,448,80z" />
              <polygon style={{ fill: '#CFE5E2' }} points="316,304 496,304 496,192 180,192 " />
              <path style={{ fill: '#1C8417' }} d="M448,80H48l370.4,112H496v-65.6C496,99.2,474.4,80,448,80z" />
              <polygon style={{ fill: '#BAD3CF' }} points="496,214.4 496,192 414.4,192 " />
              <path style={{ fill: '#232222' }} d="M496,368.8c0,28.8-21.6,47.2-48,47.2H48c-26.4,0-48-20.8-48-48" />
              <path style={{ fill: '#E73B36' }} d="M120,80H48C21.6,80,0,99.2,0,126.4v64v0.8v114.4v0.8v64C0,396.8,21.6,416,48,416h72V80z" />
              <polygon style={{ fill: '#DB2C2C' }} points="120,192 0,192 0,191.2 0,304.8 0,304 120,304 " />
              <path style={{ fill: '#CC2525' }} d="M0,304v2.4v64C0,396.8,21.6,416,48,416h72V304H0z" />
              <path style={{ fill: '#B70808' }} d="M0,368c0,32,21.6,48,48,48h72v-48H0z" />
              <polygon style={{ fill: '#CC2525' }} points="120,80 48,80 120,140.8 " />
              <polygon style={{ fill: '#B70808' }} points="120,80 48,80 120,100 " />
            </svg>
          </span>{' '}
          | Physical & Digital Formats
        </p>


      </section>

      {/* FAQ Section */}
      <section>
        <div
          id="faq"
          className="bg-[#FFFDF9] py-12 lg:py-16 px-4 sm:px-6 text-black"
        >
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <h2 className="text-[#C89B3C] font-ibmplex text-center text-[32px] sm:text-[40px] lg:text-[50px] font-bold mb-8 lg:mb-12 leading-tight">
              Frequently Asked<span className="text-[#22D9FF]"> Questions</span>
            </h2>

            {/* FAQ Items */}
            <div className="space-y-3 lg:space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[8px] border border-[#101828] overflow-hidden transition-all duration-200 hover:shadow-md"
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base lg:text-lg font-medium text-gray-800 pr-4">
                      {faq.question}
                    </span>
                    <span className="text-[#101828] flex-shrink-0 cursor-pointer">
                      {openIndex === index ? (
                        <X size={20} className="sm:w-6 sm:h-6" />
                      ) : (
                        <Plus size={20} className="sm:w-6 sm:h-6" />
                      )}
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2">
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                </div>

              ))}
            </div>
          </div>
          <center className="px-4">
            <CTA_button />
          </center>
        </div>

      </section>

      {/* Footer */}
      <section>
        <footer className="bg-[linear-gradient(212deg,#3B7EAE_-8.53%,#101828_80.8%)] text-white pb-16 md:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">

            {/* TOP GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ">

              {/* LEFT DESCRIPTION */}
              <div>
                <img
                  src={logo}
                  alt="1XL Infra Logo"
                  className="h-12 w-auto mb-4"
                />
                <p className="text-gray-200 text-[16px] text-justify leading-relaxed max-w-sm">
                  A complete roadmap to building timeless, legacy-focused wealth
                  through real estate designed for UHNIs, entrepreneurs, and families
                  who think beyond the next decade.
                </p>
              </div>

              {/* QUICK LINKS */}
              <div className="xl:ml-28 mt-10 sm:mt-0 md:ml-10">
                <h3 className="text-[18px] font-bold text-[#C89B3C] mb-3 font-serif">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="#about-book" className="text-white text-[16px] hover:text-[#C89B3C]">About the Book</a></li>
                  <li><a href="#about-author" className="text-white text-[16px] hover:text-[#C89B3C]">About the Author</a></li>
                  <li><a href="#test" className="text-white text-[16px] hover:text-[#C89B3C]">Reader Reviews</a></li>
                  <li><a href="#faq" className="text-white text-[16px] hover:text-[#C89B3C]">FAQs</a></li>
                </ul>
              </div>

              {/* LEGAL */}
              <div className="xl:ml-10 mt-10 lg:mt-1 sm:mt-10">
                <h3 className="text-[18px] font-bold text-[#C89B3C] mb-3 ml-2 font-serif">Legal</h3>
                <ul>
          {[
            { name: "Privacy Policy", path: "/books/tws/privacy-policy" },
            { name: "Terms & Conditions", path: "/books/tws/terms" },
            { name: "Return Policy", path: "/books/tws/return-policy" },
            { name: "Shipping Policy", path: "/books/tws/shipping-policy" },
            { name: "Payment Policy", path: "/books/tws/payment-policy" },
            { name: "Cookie Policy", path: "/books/tws/cookie-policy" },
          ].map((item, idx) => (
            <li key={idx}>
              <a
                href={item.path}
                className="text-gray-200 hover:text-white text-[16px] inline-block px-2 py-1 rounded-md hover:bg-white/10"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
              </div>

              {/* CONNECT WITH US */}
              <div className="mt-10 sm:mt-10 sm:ml-10 lg:mt-0">
                <h3 className="text-[18px] font-bold text-[#C89B3C] mb-4 font-serif">Connect With Us</h3>

                 <a
  href="mailto:mamata@DrMamataJain.com"
  onClick={(e) => {
    if (window.innerWidth > 768) {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=mamata@DrMamataJain.com",
        "_blank"
      );
      e.preventDefault();
    }
  }}
  className="flex items-center gap-2  text-gray-200 hover:text-white hover:bg-white/10 text-sm mb-6 group cursor-pointer"
>
                                <svg
                                    className="w-5 h-5 flex-shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="text-[15px] lg:pr-20">mamata@DrMamataJain.com</span>
                            </a>
                <div className="flex flex-wrap sm:justify-start lg:justify-start gap-2 pb-2">
                  {/* Social media icons */}
                  <a
                    href="https://www.instagram.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-95 transition-transform"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Instagram
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* Other social icons remain the same with responsive sizing */}
                  <a
                    href="https://www.linkedin.com/company/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-[#0077b5] rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      LinkedIn
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-[#1877f2] rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Facebook
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.youtube.com/@MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-[#ff0000] rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="YouTube"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      YouTube
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  <a
                    href="https://x.com/MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-black rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="X"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      X
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.threads.com/@MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-black rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="Threads"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Threads
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fill="#fff"
                        d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                      />
                    </svg>
                  </a>

                  <a
                    href="https://www.pinterest.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-7 lg:h-7 bg-[#e60023] rounded flex items-center justify-center hover:scale-75 transition-transform"
                    aria-label="Pinterest"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Pinterest
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 my-6 lg:my-8"></div>

            {/* Copyright */}
            <p className="text-center text-gray-300 text-xs lg:text-sm pb-20 sm:pb-5">
              © 2026
              <a
                href="https://DrMamataJain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 cursor-pointer"
              >
                {" "}
                Dr. Mamata Dhiraj Jain.{" "}
              </a>
              All Rights Reserved.
            </p>
          </div>
        </footer>
      </section>

      {/* ✅ Sticky Footer - Single Line Responsive */}
     

      {/* Hide scrollbars */}
      <style>
        {`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}
      </style>
    </>
  );
}

export default Landing_page; 