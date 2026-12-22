// Centralized image asset registry mapping exact files from "Stoiq files/Images"
// and "Stoiq files/prompts/Stoiq Portfolio Site.md"

const encodeAsset = (filename) => encodeURI(`./images/${filename}`);

export const IMAGES = {
  // Brand Logo
  logo: encodeAsset('logo2.png'),

  // Home / Hero section ("Insert Image: stoiq home.png" + Live Request Stream "Designer (6).png")
  heroHome: encodeAsset('stoiq home.png'),
  heroLiveOperations: encodeAsset('Designer (6).png'),

  // Features: "Features Stoiq transforms AI from individual tools into a coordinated digital workforce.png"
  featuresCoordinatedWorkforce: encodeAsset(
    'Features Stoiq transforms AI from individual tools into a coordinated digital workforce.png'
  ),

  // Intelligent Workforce Orchestration Display Cards:
  // Card 1: "INSERT IMAGE: display card 1 - realtime organisational visibility .png"
  displayCard1Visibility: encodeAsset(
    'display card 1 - realtime organisational visibility .png'
  ),
  // Card 2: "INSERT IMAGE: display card 2 - structure agent collaboration .png"
  displayCard2Collaboration: encodeAsset(
    'display card 2 - structure agent collaboration .png'
  ),
  // Card 3: "INSERT IMAGE: display cards 3 - governance and control.png"
  displayCard3Governance: encodeAsset(
    'display cards 3 - governance and control.png'
  ),

  // Scale with Confidence: "insert picture: Scale with Confidence.png"
  scaleWithConfidence: encodeAsset('Scale with Confidence.png'),

  // Stoiq Agent Designer: "insert image: Stoiq Agent Designer, customize and design your own agents.png"
  agentDesigner: encodeAsset(
    'Stoiq Agent Designer, customize and design your own agents.png'
  ),

  // Stoiq AI Engineering Studio: "insert image : Stoiq AI Engineering Studio, customize and design AI flows.png"
  aiEngineeringStudio: encodeAsset(
    'Stoiq AI Engineering Studio, customize and design AI flows.png'
  ),

  // Case Study 1: "insert Image: Case Study Transforming Lead Capture into Autonomous Growth .jpg"
  caseStudyLeadCapture: encodeAsset(
    'Case Study Transforming Lead Capture into Autonomous Growth .jpg'
  ),

  // Case Study 2: "insert Image: Case Study Live Agentic chat integration.jfif"
  caseStudyLiveChat: encodeAsset(
    'Case Study Live Agentic chat integration.jfif'
  ),

  // About Section:
  // LinkedIn profile image link from Stoiq Portfolio Site.md + AI Orchestration Emblem from reference design
  founderProfileUrl:
    'https://media.licdn.com/dms/image/v2/D5603AQEXDrpoYaWCZQ/profile-displayphoto-scale_200_200/B56aGblR0ZKcAc-/0/1793611604969?e=1795046400&v=beta&t=NjbBPHEjawwbQADu7zVdlzIqyLKbUwMKiJsoY9Z2MwA',
  aboutEmblem: encodeAsset('about-emblem.png'),
};

export const CONTACT_URL = 'https://ictnetsolutions.com.au/contact';
