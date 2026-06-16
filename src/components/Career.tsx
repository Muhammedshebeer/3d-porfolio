import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Fullstack Developer</h4>
                <h5>Talentshare Private Companies Management LLC | Dubai, UAE</h5>
              </div>
              <h3>2025 - PRESENT</h3>
            </div>
            <p>
              Engineered full-stack features using Django and JavaScript, improving delivery speed by 40%. Designed a B2B talent-sharing platform with a scalable architecture, optimized workflows with reusable components reducing development time by 25%, and delivered features in agile sprints.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer</h4>
                <h5>Doctosmart Enterprises Pvt Ltd | Calicut, India</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Architected 10+ REST APIs improving system performance by 30%. Designed IVF and CRM systems supporting 1000+ concurrent users, structuring modules for Doctor, Inventory, HR, Pharmacy, and Finance. Enhanced database performance via ORM optimization and indexing.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Django Full Stack Training</h4>
                <h5>Doctosmart CyberPark | Calicut, India</h5>
              </div>
              <h3>2023 - 2024</h3>
            </div>
            <p>
              Completed comprehensive training in Python, Django, REST APIs, databases (PostgreSQL, MySQL), authentication, and frontend integration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Application (BCA)</h4>
                <h5>Sambhram Institute of Technology | Bangalore, India</h5>
              </div>
              <h3>2021 - 2023</h3>
            </div>
            <p>
              Acquired foundational knowledge in database systems, programming languages, software engineering, and web technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
