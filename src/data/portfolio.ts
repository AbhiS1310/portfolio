export type ProjectKind = 'Employer project' | 'Personal project';
export interface Project {
  id: string;
  title: string;
  category: string;
  organization: string;
  kind: ProjectKind;
  status?: string;
  description: string;
  problem: string;
  contributions: string[];
  architecture: { title: string; detail: string }[];
  limitations: string;
  stack: string[];
  repository?: string;
  demo?: string;
  // When set, the still replaces the drawn diagram and the video plays in the project dialog.
  video?: { src: string; still: string; stillAlt: string; label: string; caption: string };
  visual: 'slides' | 'spatial' | 'agents' | 'prediction' | 'documents' | 'voice' | 'retrieval';
}
// Files in public/ need the GitHub Pages base path added by hand.
const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH || '') + path;
export const bio = {
  name: 'Abhishek Chaudhary',
  role: 'AI/ML Engineer',
  location: 'Gurugram / NCR, India',
  email: 'chaudhary.abhi627@gmail.com',
  github: 'https://github.com/AbhiS1310',
  linkedin: 'https://www.linkedin.com/in/abhis1310/',
  resume: 'https://drive.google.com/file/d/18MC6QcycC4HnE7uWRYMgtAIS6apGiThr/view?usp=drive_link',
};
export const projects: Project[] = [
  {
    id: 'designdeck', title: 'DesignDeck: AI\u2011generated, editable slides',
    category: 'Generative AI · Document engineering', organization: 'Square Yards',
    kind: 'Employer project', status: 'Live', visual: 'slides',
    description: 'DesignDeck turns a brief into a slide deck you can keep editing, then export to PowerPoint or PDF.',
    problem: 'AI-generated slides are hard to use if they arrive as flat images. Each slide needs a structure that can be checked, edited, and exported.',
    contributions: [
      'Contributed to the parser and recursive validation for DDML, the markup the LLM writes slides in.',
      'Developed editing features with Next.js and ProseMirror.',
      'Worked on export to editable PPTX and PDF, using layout measurements taken in the browser.',
    ],
    architecture: [
      { title: 'Compose', detail: 'An LLM writes the slide content and layout as DDML.' },
      { title: 'Validate', detail: 'The markup is parsed into a nested slide document and its structure is checked.' },
      { title: 'Edit', detail: 'The deck opens in a Next.js and ProseMirror editor.' },
      { title: 'Export', detail: 'Element positions are measured in the browser and compiled to PPTX or PDF.' },
    ],
    limitations: 'Some layout details depend on the export format, so an exported deck may not match the editor exactly.',
    stack: ['TypeScript', 'Next.js', 'ProseMirror', 'Express', 'PPTX / PDF'],
    demo: 'https://www.designesto.ai/designdeck',
    video: {
      src: asset('/media/designdeck-demo.mp4'),
      still: asset('/media/designdeck-demo.jpg'),
      stillAlt: 'The DesignDeck editor, with slide thumbnails on the left, an interior-design deck in the middle, and layout and theme options on the right.',
      label: 'DesignDeck walkthrough video',
      caption: 'Product walkthrough, 50 seconds. DesignDeck appears as “Deck AI” inside Designesto.',
    },
  },
  {
    id: 'spatial', title: 'Floor-plan analysis with vision AI and geometry',
    category: 'Multimodal AI · Spatial reasoning', organization: 'Square Yards',
    kind: 'Employer project', visual: 'spatial',
    description: 'Reads a floor-plan image with a vision model, converts it to geometry, and scores it against 16\u2011zone Vaastu rules in a report people can inspect.',
    problem: 'Spatial rules can’t be applied consistently to a picture. The rooms and their positions have to become explicit geometry first.',
    contributions: [
      'Built the analysis workflow, from reading the image through geometric analysis to 16-zone rule evaluation.',
      'Connected the results to interactive reports and PDF dossiers.',
      'Integrated Express/TypeScript services with PostgreSQL/Prisma storage and model-usage tracking.',
      'Explored multi-agent floor-plan generation under geometric constraints as a separate experiment.',
    ],
    architecture: [
      { title: 'Interpret', detail: 'A vision model reads the rooms and layout from the image.' },
      { title: 'Assemble', detail: 'Geometry and room relationships are normalized.' },
      { title: 'Evaluate', detail: 'Fixed rules produce the scores, so the model never invents them.' },
      { title: 'Explain', detail: 'Results appear in an interactive report and a PDF.' },
    ],
    limitations: 'Results are only as good as the geometry read from the image. Scores reflect Vaastu rules, not building safety. Floor-plan generation is still experimental.',
    stack: ['Vision models', 'TypeScript', 'Computational geometry', 'PostgreSQL'],
  },
  {
    id: 'travel-agents', title: 'A travel assistant with 20 specialist agents',
    category: 'Agentic AI · Tool integration', organization: 'Mondee',
    kind: 'Employer project', visual: 'agents',
    description: 'A coordinator agent passes each travel request to one of 20 specialists, which call travel APIs through MCP tools.',
    problem: 'Search, itinerary planning, cancellations, and support each need different tools and different request formats.',
    contributions: [
      'Developed the Google ADK and Gemini workflows linking the coordinator to 20 specialist agents.',
      'Built modular FastMCP tools for travel APIs, with typed requests and error handling for each service.',
      'Used itinerary and conversation context to build structured API requests and UI responses.',
    ],
    architecture: [
      { title: 'Understand', detail: 'Conversation and itinerary context are used to interpret the request.' },
      { title: 'Route', detail: 'The coordinator hands it to a search, planning, cancellation, or support agent.' },
      { title: 'Call tools', detail: 'The agent calls travel services through FastMCP.' },
      { title: 'Respond', detail: 'Structured results go back to the travel interface.' },
    ],
    limitations: 'Results depend on the travel services behind the tools.',
    stack: ['Python', 'Google ADK', 'Gemini', 'FastMCP', 'Travel APIs'],
  },
  {
    id: 'travel-ml', title: 'Travel recommendations and price prediction',
    category: 'Applied ML · Recommendations', organization: 'Mondee',
    kind: 'Employer project', visual: 'prediction',
    description: 'Recommendation scoring for flights and experiences, and LightGBM models that estimate hotel and flight prices, served through FastAPI.',
    problem: 'Recommendations and price estimates need repeatable data preparation and a simple way for applications to call the models.',
    contributions: [
      'Rebuilt four segmentation services for flights, hotels, and their customers with a PyTorch autoencoder and KMeans.',
      'Contributed to recommendation scoring for flights and experiences.',
      'Compared LightGBM, XGBoost, random forest, and neural networks for price prediction, then moved flight and hotel predictions from neural networks to LightGBM.',
      'Evaluated flight-price models on held-out data, and served predictions through FastAPI.',
    ],
    architecture: [
      { title: 'Prepare', detail: 'Source data becomes model features and recommendation inputs.' },
      { title: 'Model', detail: 'LightGBM estimates prices; recommendations use segments and interest scores.' },
      { title: 'Evaluate', detail: 'Flight-price errors are measured on held-out data.' },
      { title: 'Serve', detail: 'FastAPI endpoints run training and inference.' },
    ],
    limitations: 'Predictions depend on the quality and coverage of the source data.',
    stack: ['LightGBM', 'PyTorch', 'Pandas', 'scikit-learn', 'FastAPI', 'Python'],
  },
  {
    id: 'documents', title: 'Medical documents to structured JSON',
    category: 'Document intelligence · Multimodal AI', organization: 'DigiQuanta',
    kind: 'Employer project', visual: 'documents',
    description: 'Uses Qwen2.5-VL to extract medical-document fields as JSON, then compares two model outputs field by field to flag mismatches.',
    problem: 'Extraction errors need to be caught field by field before the data is used elsewhere.',
    contributions: [
      'Developed the extraction workflows with Qwen2.5-VL and structured JSON output.',
      'Implemented field-by-field comparison of two model outputs to flag mismatches.',
      'Explored queued GPU inference for document processing.',
    ],
    architecture: [
      { title: 'Read', detail: 'Document images go to the vision-language model.' },
      { title: 'Extract', detail: 'Qwen2.5-VL returns the fields as JSON.' },
      { title: 'Compare', detail: 'Two model outputs are compared field by field.' },
    ],
    limitations: 'Extracted data still needs validation and may need human review. No patient data is shown here.',
    stack: ['Python', 'Qwen2.5-VL', 'Hugging Face', 'Flask'],
  },
  {
    id: 'voice', title: 'Voice scheduling agent',
    category: 'Voice AI · Personal project', organization: 'Independent',
    kind: 'Personal project', visual: 'voice',
    description: 'A voice assistant that listens, keeps track of the conversation, and schedules meetings in Google Calendar.',
    problem: 'Scheduling by voice takes several turns, so the assistant has to remember what was said and turn it into calendar actions.',
    contributions: [
      'Built the streaming speech pipeline with AssemblyAI, Cartesia, and WebSockets.',
      'Used LangGraph for conversation state and Google Calendar tool calls.',
    ],
    architecture: [
      { title: 'Listen', detail: 'Speech streams to AssemblyAI for transcription.' },
      { title: 'Reason', detail: 'LangGraph tracks the conversation and calls calendar tools.' },
      { title: 'Speak', detail: 'Cartesia streams the spoken reply.' },
    ],
    limitations: 'Latency and scheduling accuracy have not been independently benchmarked.',
    stack: ['LangGraph', 'WebSockets', 'AssemblyAI', 'Cartesia', 'FastAPI'],
    repository: 'https://github.com/AbhiS1310/Voice-Assistant',
  },
  {
    id: 'retrieval', title: 'TechCorp RAG chatbot',
    category: 'RAG · Personal project', organization: 'Independent',
    kind: 'Personal project', visual: 'retrieval',
    description: 'Answers questions about a set of documents by finding and reranking relevant passages first. Served with FastAPI.',
    problem: 'A language model needs the right passages in front of it before it can answer questions about specific documents.',
    contributions: [
      'Built document question answering with embeddings and vector retrieval.',
      'Connected retrieval and reranking to a FastAPI service.',
    ],
    architecture: [
      { title: 'Index', detail: 'Documents are split into chunks and embedded.' },
      { title: 'Retrieve', detail: 'Vector search finds candidate passages.' },
      { title: 'Rerank', detail: 'The most relevant passages move to the top before the answer is generated.' },
    ],
    limitations: 'Good retrieval doesn’t guarantee a correct answer, so responses still need checking.',
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'FastAPI', 'Docker'],
    repository: 'https://github.com/AbhiS1310/TechCorp_RAG_ChatBot',
  },
];
export const featuredProjects = projects.slice(0, 3);
export const otherProjects = projects.slice(3);
export const experiences = [
  { company: 'Square Yards', role: 'AI/ML Engineer', date: 'Mar 2026 — Present', summary: 'Working on DesignDeck, an AI presentation tool, and floor-plan analysis that combines vision models with geometric rules.', skills: 'TypeScript · Next.js · Vision models · PostgreSQL' },
  { company: 'Mondee', role: 'AI Developer', date: 'Apr 2025 — Oct 2025', summary: 'Developed travel agents and MCP integrations, and contributed to recommendation and price-prediction services.', skills: 'Python · Google ADK · FastMCP · PyTorch · FastAPI' },
  { company: 'DigiQuanta', role: 'AI Developer', date: 'Dec 2024 — Apr 2025', summary: 'Developed medical-document extraction with a vision-language model and field-by-field comparison of model outputs.', skills: 'Python · Qwen2.5-VL · Hugging Face · Flask' },
  { company: 'Enthuons Technologies', role: 'Back End Developer · Internship', date: 'Jan 2024 — Jun 2024', summary: 'Backend development internship with Node.js and MongoDB.', skills: 'Node.js · MongoDB' },
];
export const skills = [
  { title: 'LLMs and agents', items: ['Google ADK', 'LangGraph', 'MCP / FastMCP', 'Gemini', 'RAG', 'OpenAI APIs'] },
  { title: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'Hugging Face', 'Pandas', 'NumPy', 'Model evaluation'] },
  { title: 'Software engineering', items: ['Python', 'TypeScript', 'FastAPI', 'Express', 'Next.js', 'ProseMirror', 'PostgreSQL', 'Docker'] },
];
