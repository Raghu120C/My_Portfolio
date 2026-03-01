import React from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "../context/Theme/ThemeContext";
import {
  FaCode,
  FaGraduationCap,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const containerBg = isDark ? "bg-black" : "bg-white";
  const textPrimary = isDark ? "text-gray-300" : "text-gray-700";
  const textSecondary = isDark ? "text-purple-400" : "text-purple-600";
  const cardBg = isDark ? "bg-purple-950/40" : "bg-purple-50";
  const borderColor = isDark ? "border-purple-900/40" : "border-purple-100";
  const headingColor = isDark ? "text-white" : "text-gray-900";

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // Refs for scroll animations
  const sectionRef = React.useRef(null);
  const journeyRef = React.useRef(null);
  const skillsRef = React.useRef(null);
  const leadershipRef = React.useRef(null);

  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const isJourneyInView = useInView(journeyRef, { once: true, margin: "-100px" });
  const isSkillsInView = useInView(skillsRef, { once: true, margin: "-100px" });
  const isLeadershipInView = useInView(leadershipRef, { once: true, margin: "-100px" });

  const journey = [
    {
      icon: <FaGraduationCap className="text-2xl" />,
      title: "Academic Foundation",
      description:
        "A final-year undergraduate student in Computer Science and Engineering at Metropolitan University, building a strong foundation in core CS concepts and practical skills.",
    },
    {
      icon: <FaCode className="text-2xl" />,
      title: "Development Mastery",
      description:
        "Progressed from HTML/CSS basics through JavaScript to React frontend development.",
    },
    {
      icon: <FaArrowRight className="text-2xl" />,
      title: "Projects",
      description:
        "Deployed some projects on the basis of my courses which are shown above.",
    },
    
  ];

  const skills = [
    {
      category: "Frontend Development",
      items: ["React", "JavaScript", "HTML5", "CSS"]
    },
    {
      category: "Backend Development",
      items: ["Node.js", "MongoDB", "REST APIs"]
    },
    {
      category: "Tools & Technologies",
      items: ["Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <div
      className={`${containerBg} min-h-screen py-20 transition-colors duration-300 relative overflow-hidden`}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark
            ? "bg-gradient-to-br from-purple-950/10 via-transparent to-black/30"
            : "bg-gradient-to-br from-purple-50/50 via-transparent to-purple-100/20"
        }`}
      ></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={sectionRef}
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
        >
          <h1
            className={`text-5xl md:text-6xl font-bold mb-4 ${headingColor} pt-4`}
          >
            About{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Me
            </span>
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto ${textPrimary}`}>
            A passionate learner on a continuous journey of growth
            and innovation
          </p>
        </motion.div>

        <motion.div
          className={`rounded-2xl border ${borderColor} ${cardBg} p-8 md:p-10 mb-16 backdrop-blur-sm shadow-xl`}
          variants={sectionVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
        >
          <h2 className={`text-3xl font-bold mb-8 ${headingColor}`}>
            Welcome to My Journey
          </h2>
          <p className={`text-lg leading-relaxed ${textPrimary} mb-4`}>
            I'm{" "}
            <span className="font-semibold text-purple-500">
              Raghu Nandan Roy
            </span>
            , a final-year undergraduate student in Computer Science and Engineering at Metropolitan University. I have a strong interest in software development, data analysis, and emerging technologies, and I enjoy applying theoretical knowledge to solve real-world problems.

              Throughout my academic journey, I have developed a solid foundation in core computer science concepts, including programming, data structures, algorithms, and system design. Alongside my studies, I actively work on practical projects that help me strengthen my technical skills and gain hands-on experience with modern tools and technologies.
          </p>
          <p className={`text-lg leading-relaxed ${textPrimary}`}>
            I am highly motivated to learn, adaptable to new challenges, and passionate about building meaningful and efficient solutions through technology. My goal is to grow as a professional software engineer and contribute to impactful and innovative projects.
          </p>
        </motion.div>

        <motion.div
          ref={journeyRef}
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate={isJourneyInView ? "visible" : "hidden"}
        >
          <h2
            className={`text-3xl font-bold text-center mb-12 ${headingColor}`}
          >
            My Development{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Path
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {journey.map((item, index) => (
              <motion.div
                key={index}
                className={`rounded-xl border ${borderColor} ${cardBg} p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 backdrop-blur-sm`}
                variants={cardVariants}
                initial="hidden"
                animate={isJourneyInView ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
              >
                <div className={`text-purple-500 mb-4`}>{item.icon}</div>
                <h3 className={`text-xl font-bold mb-3 ${headingColor}`}>
                  {item.title}
                </h3>
                <p className={`${textPrimary} leading-relaxed`}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={skillsRef}
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate={isSkillsInView ? "visible" : "hidden"}
        >
          <h2
            className={`text-3xl font-bold text-center mb-12 ${headingColor}`}
          >
            Technical{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                className={`rounded-xl border ${borderColor} ${cardBg} p-6 backdrop-blur-sm`}
                variants={cardVariants}
                initial="hidden"
                animate={isSkillsInView ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
              >
                <h3 className={`text-xl font-bold mb-4 ${headingColor}`}>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                        isDark
                          ? "bg-purple-900/60 text-purple-300 border border-purple-700/50 hover:bg-purple-900"
                          : "bg-purple-100 text-purple-700 border border-purple-200 hover:bg-purple-200"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={leadershipRef}
          className={`rounded-2xl border ${borderColor} ${cardBg} p-8 md:p-10 mb-12 backdrop-blur-sm shadow-xl`}
          variants={sectionVariants}
          initial="hidden"
          animate={isLeadershipInView ? "visible" : "hidden"}
        >
          <h2 className={`text-3xl font-bold mb-8 ${headingColor}`}>
            Leadership &{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
              Achievement
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              className="flex gap-4"
              variants={cardVariants}
              initial="hidden"
              animate={isLeadershipInView ? "visible" : "hidden"}
              transition={{ delay: 0.1 }}
            >
              <div className="text-3xl font-bold text-purple-500 min-w-fit">
                ♣️
              </div>
              <div>
                <h3 className={`font-bold ${headingColor} mb-1`}>
                  MU Sports Club
                </h3>
                <p className={textPrimary}>
                  Former member of this club and participated in various sports activities, fostering teamwork and leadership skills.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex gap-4"
              variants={cardVariants}
              initial="hidden"
              animate={isLeadershipInView ? "visible" : "hidden"}
              transition={{ delay: 0.2 }}
            >
              <div className="text-3xl font-bold text-purple-500 min-w-fit">
                💰
              </div>
              <div>
                <h3 className={`font-bold ${headingColor} mb-1`}>
                  MU CSE Society
                </h3>
                <p className={textPrimary}>
                  Act as a <span className={`font-bold ${textSecondary}`}>Finance Executive</span>, managing budgets and resources for society events and initiatives, contributing to the growth and success of the organization.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex gap-4"
              variants={cardVariants}
              initial="hidden"
              animate={isLeadershipInView ? "visible" : "hidden"}
              transition={{ delay: 0.3 }}
            >
              <div className="text-3xl font-bold text-purple-500 min-w-fit">
                🌐
              </div>
              <div>
                <h3 className={`font-bold ${headingColor} mb-1`}>
                  Community Involvement
                </h3>
                <p className={textPrimary}>
                  Active in tech communities, organizing events and sharing knowledge
                </p>
              </div>
            </motion.div>
            <motion.div
              className="flex gap-4"
              variants={cardVariants}
              initial="hidden"
              animate={isLeadershipInView ? "visible" : "hidden"}
              transition={{ delay: 0.4 }}
            >
              <div className="text-3xl font-bold text-purple-500 min-w-fit">
                📈
              </div>
              <div>
                <h3 className={`font-bold ${headingColor} mb-1`}>
                  Growth
                </h3>
                <p className={textPrimary}>
                  Continuous learning and development in leadership and technical skills
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="text-center"
          variants={sectionVariants}
          initial="hidden"
          animate={isLeadershipInView ? "visible" : "hidden"}
          transition={{ delay: 0.5 }}
        >
          <p className={`text-lg mb-8 ${textPrimary}`}>
            Interested in collaborating or learning more about my work?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#work"
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 ${
                isDark
                  ? "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-600/50"
                  : "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-600/30"
              }`}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(147, 51, 234, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              View My Projects <FaArrowRight className="text-sm" />
            </motion.a>
           
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
