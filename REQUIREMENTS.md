# Info'sWorld Website — Requirements Analysis

## 1. Source Documents
- `DOC-20261129-WA0012.pdf`: 11-page short-term certification brochure; primary source for company identity, course catalogue, syllabi, eligibility and registration guidance.
- `KamalBerry_Internship_Brochure.pdf`: 3-page internship brochure; primary source for internship tracks, eligibility, benefits and application process.
- Extracted text copies: `DOC-20261129-WA0012.txt` and `KamalBerry_Internship_Brochure.txt`.
- PDF visual review: the certification brochure contains 11 embedded image objects; the internship brochure contains no embedded images according to the PDF resource inventory. No separate reusable logo file was identified. A professional text mark and site branding must be created unless original assets are supplied later.

## 2. Branding Direction
- Public website company name: **Info'sWorld IT Services Pvt. Ltd.**
- User expressly directs replacing every occurrence of “KamalBerry” with “Info'sWorld” in visible website copy.
- Training identity: **Info'sWorld Technology Training Institute**.
- Location: Pune, Maharashtra, India.
- The source brochures use a structured, corporate training-brochure style. Implement a premium navy/blue and cyan/green IT palette, with strong typographic hierarchy, while preserving readable service and course information.
- Do not invent a logo. Use an accessible text-and-icon Info'sWorld mark until approved logo assets are available.

## 3. Company Information From References
- Pune-based IT services and training company.
- Provides short-term professional certification training in Cloud, AI/ML, Data Analytics, Full Stack Development, Cyber Security and related fields.
- Training format is practical and hands-on: concepts, labs, mini projects, capstone work and assessment/certification.
- Certification courses referenced in the brochure are 40 hours each.
- Source contact details:
  - Counselling/registration phone: 9284563723
  - Internship phones: 9960450884, 9881486066, 9860414499
  - Email: info@rediffmail.com
  - Website: www.kamalberry.co.in
  - City: Pune, Maharashtra
- These details are source content, not invented. The public-facing Info'sWorld version must use verified replacement contact details and domain if available before launch.

## 4. Eligibility and Audience
- Degree groups: BBA, BCA, BCS and Engineering students.
- Internship groups: BCS, BCA and B.Com (CA).
- Course recommendations in the brochure:
  - BBA: Data Analytics, Generative AI, Share Market
  - BCA/BCS: Python Full Stack, Data Science, Cloud, Generative AI
  - Engineering: AWS, Azure, Data Science, Generative AI, Full Stack

## 5. Certification Courses
All courses are 40 hours and include theory, hands-on labs and a capstone project.

### AWS Cloud Computing with AI
- Modules: cloud/AWS fundamentals; compute and scaling; storage/CDN; networking/security; databases/serverless; AI on AWS; monitoring/billing/cost; capstone.
- Tools: AWS Console, EC2, S3, VPC, Lambda, RDS, Bedrock, SageMaker, CloudWatch.
- Career paths: Cloud Support Associate; Junior Cloud Engineer; DevOps Trainee; Solutions Architect Trainee.
- Gain: practical AWS skills and foundation for AWS Certified Cloud Practitioner preparation.

### Microsoft Azure Cloud
- Modules: cloud concepts/Azure basics; virtual machines; storage; networking; identity/security; app hosting/serverless; databases/monitoring/cost; Azure AI/capstone.
- Tools: Azure Portal, Azure CLI, virtual machines, Blob Storage, Entra ID, App Service, Functions, Azure Monitor.
- Career paths: Azure Cloud Associate; Junior Cloud Administrator; Support Engineer; DevOps Trainee.
- Gain: practical Azure skills and preparation for AZ-900 fundamentals.

### Data Science with AI
- Modules: Python for data science; cleaning/visualisation; statistics/probability; machine learning; evaluation/tuning; deep-learning introduction; NLP/AI applications; capstone.
- Tools: Python, Jupyter, NumPy, Pandas, scikit-learn, TensorFlow, Streamlit, Matplotlib.
- Career paths: Data Science Trainee; ML Intern; Junior Data Analyst; AI Associate.

### Data Analytics
- Modules: analytics foundations/Excel; SQL; Power BI; Python for analytics; storytelling/capstone.
- Tools: Excel, SQL, MySQL, Power BI, DAX, Python, Pandas.
- Career paths: Junior Data Analyst; Business Analyst Trainee; MIS Executive; Reporting Analyst.

### Generative AI
- Modules: AI/GenAI fundamentals; prompt engineering; AI productivity tools; image/audio/video AI; Python/LLM APIs; RAG/chatbots; responsible AI; capstone.
- Tools: ChatGPT, Gemini, Claude, Copilot, Python, LangChain, vector databases, Streamlit.
- Career paths: Junior Prompt Engineer; AI Application Developer Trainee; AI Content Specialist; Automation Associate.

### Python Full Stack Development
- Modules: Python/OOP; HTML/CSS/Bootstrap; JavaScript; Django; databases/ORM; REST APIs/Git; deployment/capstone.
- Tools: Python, Django, HTML5, CSS3, Bootstrap, JavaScript, MySQL, Git/GitHub.
- Career paths: Python Developer Trainee; Junior Web Developer; Full Stack Intern; Backend Developer Trainee.

### Share Market: Basics to Advanced
- Modules: market basics; IPOs/orders; fundamental analysis; technical analysis; futures/options; risk/trading psychology; investing/taxation; paper trading/live demo.
- Tools: NSE/BSE, demat account, charting tools, screener tools, trading simulator.
- Career paths: Equity Research Trainee; Financial Market Associate; Investment Advisor Trainee; Smart Personal Investor.
- Mandatory note: educational training only; not investment advice; market investments are subject to risk.

## 6. Internship Programs
### BCS/BCA tracks
- Full Stack Web Development
- Python & AI/ML
- Cloud Computing
- Cyber Security
- Data Analytics
- Linux Administration

### B.Com (CA) tracks
- Advanced Excel
- Tally Prime & GST
- Income Tax & GST Practice
- MIS & Dashboards

### Benefits
- Live project experience
- Expert trainer mentoring
- Internship certificate upon successful completion
- Modern tools and technologies
- Resume and interview guidance
- Professional work culture

### Application process
1. Choose a track.
2. Contact the team.
3. Complete counselling and registration.
4. Begin the internship and complete it for a certificate.

Batch dates, duration and fees are not specified in the brochure and must not be invented.

## 7. Website Functional Requirements
- Responsive desktop, tablet and mobile layouts.
- Professional navigation and footer.
- Lazy-loaded feature routes.
- Course catalogue and full course-detail pages.
- Internship catalogue and enquiry flow.
- Student registration form with validation and clear success/error states.
- Contact form with validation and clear success/error states.
- WhatsApp integration using an approved number.
- Email and telephone links.
- Mobile menu and route-active states.
- Smooth, restrained animations.
- Loading and error states.
- Centralized configuration for contact details and website metadata.
- SEO-friendly per-page titles and descriptions.
- No fake testimonials, reviews, statistics or unverifiable achievements.

## 8. Explicitly Not Invented
The implementation must not create unverified:
- office address beyond Pune, Maharashtra,
- batch dates or course fees,
- registration API endpoint,
- backend authentication or payment flow,
- placement guarantees,
- testimonial names or fabricated success metrics,
- social media profiles,
- logos or product screenshots unless supplied,
- exam pass guarantees or investment return claims.

## 9. Implementation Preconditions
- Confirm whether source email, phone numbers and domain are approved for Info'sWorld launch.
- Add approved logo/image assets when available.
- Confirm whether form submissions require a real backend.
- Until backend confirmation, use a frontend integration-ready mock service and clearly route successful submissions to a visible confirmation state.
