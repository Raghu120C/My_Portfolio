import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  GraduationCap,
  Github,
  Linkedin,
  Instagram,
  MessageCircle,
  Twitter,
  Facebook,
  Youtube,
  User,
} from "lucide-react";
import { useTheme } from "../context/Theme/ThemeContext";

const Contact = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const contacts = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "rdibyoroy@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "01642475266",
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: "Education",
      value: "BSc in Computer Science & Engineering",
    },
  ];

  const socials = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      link: "https://github.com/Raghu120C",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/raghu-nandan-roy-4b7000308?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      label: "Instagram",
      link: "https://www.instagram.com/dibyo_yoo/?hl=en",
    },
    
   
    {
      icon: <Facebook className="w-5 h-5" />,
      label: "Facebook",
      link: "https://www.facebook.com/share/1EQjiNiaHy/",
    },
    
  ];

  const handleSendEmail = () => {
    console.log("Email button clicked!");
    const email = "rdibyoroy@gmail.com";
    const subject = "Contact from Portfolio";
    const body = "Hello Raghu,\n\nI found your portfolio and would like to connect with you.";

    // Create mailto link
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    console.log("Mailto link:", mailtoLink);

    try {
      // Try to open mailto link in a new window/tab
      const newWindow = window.open(mailtoLink, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // If popup blocked or mailto not supported, copy to clipboard
        throw new Error('Mailto not supported');
      }
    } catch (error) {
      console.log("Mailto failed, copying to clipboard:", error);
      // Fallback: copy email to clipboard and show message
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(() => {
          alert(`Email client not available. Email address copied to clipboard: ${email}`);
        }).catch(() => {
          alert(`Please email me at: ${email}`);
        });
      } else {
        alert(`Please email me at: ${email}`);
      }
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 py-12 pt-24 transition-colors duration-500 ${
        isDark
          ? "bg-black text-gray-300"
          : "bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-100 text-gray-700"
      }`}
    >
      <div
        className={`max-w-4xl w-full rounded-3xl p-8 backdrop-blur-sm shadow-2xl border transition-all duration-500 ${
          isDark
            ? "bg-purple-950/40 border-purple-900/40"
            : "bg-white/90 border-purple-100"
        }`}
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 p-1">
              <div
                className={`w-full h-full rounded-2xl flex items-center justify-center overflow-hidden ${
                  isDark ? "bg-black" : "bg-white"
                }`}
              >
                <User className="w-16 h-16 text-purple-600" />
                {/* Replace with actual image */}
                <motion.img
                  src="myphoto.jpg"
                  alt="Raghu Nandan Roy"
                  className="absolute inset-0 object-cover w-full h-full rounded-2xl opacity-90"
                  initial={{ y: 0 }}
                  animate={{ y: [ -6, 6, -6 ] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.03, rotate: 1 }}
                  whileTap={{ scale: 0.98 }}
                />
              </div>
            </div>
          </div>

          <h1
            className={`text-4xl font-bold mb-3 text-center leading-tight ${
              isDark ? "text-gray-200" : "text-gray-800"
            }`}
          >
            Contact with{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Raghu Nandan Roy
            </span>
          </h1>

          <p
            className={`text-lg font-medium ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Age: 23 Years
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid gap-4 mb-8">
          {contacts.map((item, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-500 cursor-pointer border ${
                isDark
                  ? "bg-purple-950/40 border-purple-900/40 hover:bg-purple-950"
                  : "bg-white/80 border-purple-100 hover:bg-purple-50"
              } hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-purple-600">{item.icon}</div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </p>
                <p
                  className={`font-semibold text-lg ${
                    isDark ? "text-gray-200" : "text-gray-800"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <h2
          className={`text-2xl font-semibold mb-6 text-center ${
            isDark ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Find Me On
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 rounded-xl px-5 py-4 border transition-all duration-500 group hover:-translate-y-1 ${
                isDark
                  ? "bg-purple-950/40 border-purple-900/40 hover:bg-purple-950 hover:text-purple-400"
                  : "bg-white/80 border-purple-100 hover:bg-purple-50 hover:text-purple-700"
              }`}
            >
              <div className="group-hover:scale-125 transition-transform duration-300">
                {social.icon}
              </div>
              <span className="font-medium">{social.label}</span>
            </a>
          ))}
        </div>

        {}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <button
            onClick={handleSendEmail}
            className={`px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-500 text-center ${
              isDark
                ? "bg-purple-900 text-white hover:scale-110"
                : "bg-purple-100 text-purple-600 hover:bg-purple-200 hover:scale-110"
            }`}
          >
            <Mail className="inline w-5 h-5 mr-2" />
            Send Email
          </button>

          <a
            href="https://wa.me/qr/HSUK2DWZLOJDP1"
            className={`px-8 py-4 rounded-xl border-2 font-semibold transition-all duration-500 text-center ${
              isDark
                ? "border-purple-900 text-purple-400 hover:bg-green-600 hover:text-white hover:border-green-600"
                : "border-purple-600 text-purple-600 hover:bg-green-500 hover:text-white hover:border-green-500"
            }`}
          >
            <MessageCircle className="inline w-5 h-5 mr-2" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
