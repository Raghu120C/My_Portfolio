import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/Theme/ThemeContext";
import {
  FaCode,
  FaDatabase,
  FaPython,
  FaGraduationCap,
  FaShieldAlt,
} from "react-icons/fa";

// Typing Animation Component
const TypingAnimation = ({ texts, className, speed = 50, pauseTime = 500 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (textIndex < texts.length) {
      const currentText = texts[textIndex];
      
      if (charIndex < currentText.length) {
        // Type characters
        const timer = setTimeout(() => {
          setDisplayedText(prev => prev + currentText[charIndex]);
          setCharIndex(prev => prev + 1);
        }, speed);
        return () => clearTimeout(timer);
      } else if (textIndex < texts.length - 1) {
        // Pause before next text
        const timer = setTimeout(() => {
          setDisplayedText(prev => prev + " ");
          setTextIndex(prev => prev + 1);
          setCharIndex(0);
        }, pauseTime);
        return () => clearTimeout(timer);
      } else {
        // Pause after last text, then restart from beginning
        const timer = setTimeout(() => {
          setDisplayedText("");
          setTextIndex(0);
          setCharIndex(0);
        }, pauseTime);
        return () => clearTimeout(timer);
      }
    }
  }, [charIndex, textIndex, texts, speed, pauseTime]);

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {displayedText}
      {textIndex < texts.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity }}
          className="ml-1"
        >
          |
        </motion.span>
      )}
    </motion.p>
  );
};

const Home = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-purple-400" : "text-purple-600";

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const roles = [
    
  ];

  return (
    <div
      className={`${containerBg} min-h-screen transition-colors duration-300 font-poppins`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start pt-14">
          <motion.div
            className="flex flex-col justify-center text-center md:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
                Raghu Nandan Roy
              </span>
            </motion.h1>

            <TypingAnimation
              texts={["Artificial Intelligence &", "Machine Learning Enthusiast"]}
              className={`text-lg sm:text-xl font-semibold mb-6 ${textSecondary}`}
              speed={60}
              pauseTime={400}
            />

            <motion.p
              variants={itemVariants}
              className={`text-base sm:text-lg leading-relaxed mb-8 ${textPrimary}`}
            >
              I'm passionate{" "}
              <span className="font-semibold">AI & ML learner</span>{" "}
              specializing in the{" "}
              <span className="font-semibold">Machine learning</span>, an ML and AI learning enthusiast. I love to learn various algorithms and
              apply them to solve different challenges and problems.
              
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Raghu_Nandan_Roy_Resume.pdf"
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base inline-flex items-center justify-center ${
                  isDark
                    ? "bg-purple-600 hover:bg-purple-700 text-white"
                    : "bg-purple-600 hover:bg-purple-700 text-white"
                }`}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(147, 51, 234, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                My Resume
              </motion.a>

              <motion.button
                onClick={() => document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-8 py-3 rounded-lg font-semibold border-2 transition-all duration-300 text-sm sm:text-base cursor-pointer ${
                  isDark
                    ? "border-purple-400 text-purple-400 hover:bg-purple-950"
                    : "border-purple-600 text-purple-600 hover:bg-purple-50"
                }`}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(147, 51, 234, 0.15)" }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.button>
            </motion.div>
          </motion.div>

          <div className="flex flex-col items-center gap-8">
            <motion.div
              className={`relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border-8 ${
                isDark ? "border-purple-900/60 bg-purple-950/20" : "border-purple-300/80 bg-purple-100/30"
              } shadow-2xl cursor-grab active:cursor-grabbing before:absolute before:inset-2 before:rounded-xl before:border-2 ${
                isDark ? "before:border-purple-700/40" : "before:border-purple-400/60"
              } before:pointer-events-none`}
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                transition: { 
                  duration: 0.3, 
                  ease: "easeInOut" 
                } 
              }}
              drag
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
              dragElastic={0.1}
            >
              <img
                src="myphoto.jpg"
                alt="Raghu Nandan Roy"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((role, idx) => {
                const Icon = role.icon;
                return (
                  <motion.div
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                      isDark
                        ? "bg-purple-950 hover:bg-purple-900/80"
                        : "bg-purple-100 hover:bg-purple-200"
                    }`}
                    whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(147, 51, 234, 0.15)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className={`text-xl sm:text-2xl ${textSecondary}`} />
                    <div>
                      <h4
                        className={`font-bold text-base sm:text-lg ${
                          isDark ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {role.title}
                      </h4>
                      <p
                        className={`text-sm sm:text-base ${textPrimary} leading-snug`}
                      >
                        {role.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
