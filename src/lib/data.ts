export const PORTFOLIO_DATA = {
  personal: {
    name: "Manuranjan Kutum",
    role: "Software Engineer",
    taglines: ["Full Stack Builder", "AI Engineer", "IoT Developer", "Product Creator"],
    email: "mk0308787@gmail.com",
    phone: "+91-8753976385",
    github: "https://github.com/monu612",
    linkedin: "https://linkedin.com/in/monudev",
  },
  stats: [
    { label: "Projects", value: 5, suffix: "+" },
    { label: "Internships", value: 2, suffix: "+" },
    { label: "Technologies", value: 10, suffix: "+" },
    { label: "Passion", value: 100, suffix: "%" },
  ],
  about: {
    bio: "Builder. Engineer. Problem Solver. I turn ideas into products—fast. Whether it's an AI-powered application, a full-stack platform, an IoT system, or a hardware-software integration, I focus on creating solutions that are beautiful, scalable, and production-ready.",
    philosophy: "My work combines engineering precision with creative thinking, allowing me to move seamlessly between software, AI, embedded systems, and product design. I enjoy tackling ambitious challenges, learning rapidly, and shipping products that make a real impact. For me, technology isn't just about writing code—it's about building things that matter.",
    location: "Assam, India",
    education: "B.E. Electronics & Telecommunication Engineering"
  },
  skills: {
    programming: ["Python", "C/C++", "HTML/CSS", "JavaScript", "Arduino"],
    ai: ["LLMs", "RAG", "AI Agents", "Responsible AI", "Data Analysis", "scikit-learn"],
    hardware: ["VLSI Design", "HDL Coding", "FPGA", "IoT", "Arduino Nano", "ESP8266", "DSP", "CMOS Logic"],
    vibe: ["Websites", "Web Apps", "Full-Stack", "UI/UX Design", "Rapid Prototyping", "Production Deploys"],
    tools: ["NetworkX", "Matplotlib", "Tkinter", "NumPy", "Canva"]
  },
  experience: [
    {
      id: 1,
      type: "Education",
      title: "B.E. Electronics & Telecommunication Engineering",
      org: "Barak Valley Engineering College (ASTU)",
      date: "",
      desc: "Relevant Coursework: Machine Learning, Artificial Intelligence, Digital Signal Processing, VLSI Design, Microcontrollers, Web Development."
    },
    {
      id: 2,
      type: "Internship",
      title: "VLSI Design Trainee",
      org: "IITM Pravartak & Internshala",
      date: "Jun 2024 – Jul 2024",
      desc: "Completed a 6-week intensive program on VLSI Design. Gained hands-on experience in HDL Coding, Combinational & Sequential Circuit Design, Finite State Machines, and FPGA-based System Design."
    },
    {
      id: 3,
      type: "Internship",
      title: "Industrial Intern",
      org: "Assam Power Distribution Company Limited (APDCL)",
      date: "2024",
      desc: "Gained practical industry exposure to power distribution frameworks, electrical systems operations, and regional grid maintenance."
    }
  ],
  projects: [
    {
      id: 1,
      title: "Next-Gen Vehicle Platooning",
      subtitle: "Robust V2V Communication System",
      desc: "Built a Python simulation for resilient Vehicle-to-Vehicle communication using Ant Colony Optimization and Spider-Web network topology. Achieved 97.5% PDR vs 64.5% baseline — with real-time Tkinter dashboard and Matplotlib visualizations.",
      tags: ["Python", "NetworkX", "ACO"],
      metrics: [
        { label: "PDR", value: "97.5%" },
        { label: "Over Baseline", value: "+33%" }
      ],
      category: "Software"
    },
    {
      id: 2,
      title: "IoT Health Monitor",
      subtitle: "Real-Time Health Monitoring System",
      desc: "Developed a hardware-software integrated health monitoring system using IoT technologies. Interfaced Arduino Nano and ESP8266 modules to collect, process, and wirelessly transmit live health parameters in real-time.",
      tags: ["IoT", "Arduino", "ESP8266"],
      metrics: [
        { label: "Data Stream", value: "Live" },
        { label: "Transmission", value: "Wireless" }
      ],
      category: "Hardware"
    }
  ]
};
