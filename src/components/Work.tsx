import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "IVF / CMS / CRM System",
    category: "Clinic Management SaaS",
    tools: "Python, Django, PostgreSQL, REST APIs, Role-Based Access Control",
    description: "Designed a secure clinic management system supporting 1000+ concurrent users, structuring modules for Doctor, Inventory, HR, Pharmacy, and Finance. Automated billing workflows reducing errors by 25% and improved operational efficiency by 30%. Enforced role-based authentication.",
    image: "/images/ivf_crm.png"
  },
  {
    title: "TalentXchange – B2B Platform",
    category: "Workforce & Talent Discovery",
    tools: "Django, React.js, Stripe, Escrow, Docker, DigitalOcean",
    description: "Designed a B2B platform for talent discovery and workforce management. Integrated Stripe for subscription and escrow-based payments. Orchestrated developer verification workflows and deployed scalable infrastructure.",
    image: "/images/talent_xchange.png"
  },
  {
    title: "Mughal Library – E-Book Platform",
    category: "Digital Library System",
    tools: "Python, Django, SQLite, Bootstrap, Search & Filtering",
    description: "Designed a digital library system for managing books and research papers. Engineered search, filtering, and categorization features. Developed an admin panel for content management. Optimized UI/UX and application performance.",
    image: "/images/mughal_library.png"
  }
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    if (box.length === 0) return;
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p style={{ marginTop: '15px', fontSize: '14px', lineHeight: '1.4' }}>{project.description}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
