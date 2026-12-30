import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { BilingualText } from '../../components/ui/BilingualText';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Surface } from '../../components/ui/Surface';
import { useProgressStore } from '../../store/useProgressStore';
import { cn } from '../../utils/cn';

const MODES = [
  {
    id: 'standalone',
    label: 'Standalone vs Connected',
    title: 'Standalone Computers vs Connected Network',
    titleKn: 'ಸ್ವತಂತ್ರ ಕಂಪ್ಯೂಟರ್ vs ಸಂಪರ್ಕಿತ ನೆಟ್‌ವರ್ಕ್',
    steps: [
      {
        en: 'A standalone computer stores files locally and cannot directly share data or printers with nearby systems.',
        kn: 'ಸ್ವತಂತ್ರ (Standalone) ಕಂಪ್ಯೂಟರ್‌ಗಳು ಫೈಲ್‌ಗಳನ್ನು ತಮ್ಮಲ್ಲೇ ಇರಿಸಿಕೊಳ್ಳುತ್ತವೆ; ಇತರ ಸಾಧನಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ.',
        activeEdges: [],
      },
      {
        en: 'Connecting computers through a switch or wireless link forms a network capable of instant resource sharing.',
        kn: 'Switch ಅಥವಾ Wireless ಮೂಲಕ ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸಿದಾಗ ಡೇಟಾ ಮತ್ತು ಸಂಪನ್ಮೂಲ ಹಂಚಿಕೆಗೆ ನೆಟ್‌ವರ್ಕ್ ರೂಪುಗೊಳ್ಳುತ್ತದೆ.',
        activeEdges: [0, 1],
      },
      {
        en: 'Any connected node can now send documents to a shared printer or exchange messages in milliseconds.',
        kn: 'ಈಗ ಯಾವುದೇ ಸಂಪರ್ಕಿತ ಸಾಧನವು ಹಂಚಿಕೆಯ Printer ಗೆ ದಾಖಲೆ ಕಳುಹಿಸಬಹುದು ಅಥವಾ ಸಂದೇಶಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಬಹುದು.',
        activeEdges: [0, 1, 2],
      },
    ],
    devices: [
      { id: 'pc-a', x: 110, y: 120, label: 'PC A (Standalone)', role: 'Host Computer', roleKn: 'ಹೋಸ್ಟ್ ಕಂಪ್ಯೂಟರ್', descEn: 'Without a network link, data must be moved manually using USB drives.', descKn: 'ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲದಿದ್ದರೆ ಡೇಟಾವನ್ನು USB ಡ್ರೈವ್ ಮೂಲಕ ಹಸ್ತಚಾಲಿತವಾಗಿ ಸಾಗಿಸಬೇಕು.' },
      { id: 'sw', x: 340, y: 120, label: 'LAN Switch', role: 'Central Connector', roleKn: 'ಕೇಂದ್ರ ಸಂಪರ್ಕ ಸಾಧನ', descEn: 'Forwards Ethernet frames between connected computers and shared peripherals.', descKn: 'ಸಂಪರ್ಕಿತ ಕಂಪ್ಯೂಟರ್‌ಗಳು ಮತ್ತು ಸಾಧನಗಳ ನಡುವೆ Frame‌ಗಳನ್ನು ರವಾನಿಸುತ್ತದೆ.' },
      { id: 'pc-b', x: 540, y: 65, label: 'PC B', role: 'Connected Host', roleKn: 'ಸಂಪರ್ಕಿತ ಕಂಪ್ಯೂಟರ್', descEn: 'Shares files and collaborates directly over the local network.', descKn: 'ಸ್ಥಳೀಯ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಫೈಲ್‌ಗಳನ್ನು ನೇರವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ.' },
      { id: 'printer', x: 540, y: 175, label: 'Shared Printer', role: 'Network Resource', roleKn: 'ನೆಟ್‌ವರ್ಕ್ ಸಂಪನ್ಮೂಲ', descEn: 'One printer serves an entire lab or office over the network.', descKn: 'ಒಂದು Printer ಸಂಪೂರ್ಣ ಪ್ರಯೋಗಾಲಯ ಅಥವಾ ಕಚೇರಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ.' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
    ],
  },
  {
    id: 'lan-man-wan',
    label: 'LAN, MAN & WAN',
    title: 'Geographic Network Scope: LAN, MAN, and WAN',
    titleKn: 'ನೆಟ್‌ವರ್ಕ್ ವ್ಯಾಪ್ತಿ: LAN, MAN ಮತ್ತು WAN',
    steps: [
      {
        en: 'LAN (Local Area Network) covers a room, building, or college campus with high speed and low latency.',
        kn: 'LAN (Local Area Network) ಒಂದು ಕೊಠಡಿ, ಕಟ್ಟಡ ಅಥವಾ ಕಾಲೇಜು ಕ್ಯಾಂಪಸ್ ಅನ್ನು ವೇಗವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
        activeEdges: [0],
      },
      {
        en: 'MAN (Metropolitan Area Network) interconnects multiple LANs across a city or town.',
        kn: 'MAN (Metropolitan Area Network) ಒಂದು ನಗರದಾದ್ಯಂತ ಹಲವು LAN‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
        activeEdges: [0, 1],
      },
      {
        en: 'WAN (Wide Area Network) spans countries and continents — the global Internet is the largest example.',
        kn: 'WAN (Wide Area Network) ದೇಶಗಳು ಮತ್ತು ಖಂಡಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ. ಇಂಟರ್‌ನೆಟ್ ಇದರ ದೊಡ್ಡ ಉದಾಹರಣೆಯಾಗಿದೆ.',
        activeEdges: [0, 1, 2],
      },
    ],
    devices: [
      { id: 'lan', x: 105, y: 120, label: 'LAN', role: 'Campus / Office', roleKn: 'ಕ್ಯಾಂಪಸ್ / ಕಚೇರಿ', descEn: 'Typical span: a few meters to ~1–2 km. Example: college computer lab.', descKn: 'ವ್ಯಾಪ್ತಿ: ಒಂದು ಕಟ್ಟಡ ಅಥವಾ ಕ್ಯಾಂಪಸ್. ಉದಾ: ಕಾಲೇಜು ಕಂಪ್ಯೂಟರ್ ಲ್ಯಾಬ್.' },
      { id: 'man', x: 270, y: 120, label: 'MAN', role: 'City Network', roleKn: 'ನಗರ ನೆಟ್‌ವರ್ಕ್', descEn: 'Connects branches across a metropolitan area using fiber links.', descKn: 'ನಗರದ ವಿವಿಧ ಶಾಖೆಗಳನ್ನು Fiber Link ಮೂಲಕ ಸಂಪರ್ಕಿಸುತ್ತದೆ.' },
      { id: 'wan', x: 455, y: 120, label: 'WAN', role: 'Country / Global', roleKn: 'ದೇಶ / ಜಾಗತಿಕ', descEn: 'Connects distant networks via ISPs, undersea cables, and satellites.', descKn: 'ದೂರದ ನೆಟ್‌ವರ್ಕ್‌ಗಳನ್ನು ISP ಮತ್ತು ಉಪಗ್ರಹಗಳ ಮೂಲಕ ಸಂಪರ್ಕಿಸುತ್ತದೆ.' },
      { id: 'remote', x: 615, y: 120, label: 'Remote DC', role: 'Global Server', roleKn: 'ದೂರದ ಸರ್ವರ್', descEn: 'A server hosted on another continent reachable via WAN routing.', descKn: 'WAN Routing ಮೂಲಕ ತಲುಪಬಹುದಾದ ದೂರದ ಡೇಟಾ ಸೆಂಟರ್.' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    id: 'p2p',
    label: 'Peer-to-Peer',
    title: 'Peer-to-Peer (P2P) Architecture',
    titleKn: 'ಪೀರ್-ಟು-ಪೀರ್ (P2P) ವಾಸ್ತುಶಿಲ್ಪ',
    steps: [
      {
        en: 'In a Peer-to-Peer network, every computer has equal status and can act as both client and server.',
        kn: 'P2P ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಕಂಪ್ಯೂಟರ್ ಸಮಾನವಾಗಿದ್ದು, Client ಮತ್ತು Server ಎರಡೂ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
        activeEdges: [0, 1, 2, 3],
      },
      {
        en: 'No central server is required — peers share files directly with each other.',
        kn: 'ಕೇಂದ್ರ ಸರ್ವರ್ ಅಗತ್ಯವಿಲ್ಲ; ಸಾಧನಗಳು ನೇರವಾಗಿ ಫೈಲ್‌ಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.',
        activeEdges: [0, 2],
      },
      {
        en: 'Best suited for small groups; security and central backup become harder as the network grows.',
        kn: 'ಸಣ್ಣ ಗುಂಪುಗಳಿಗೆ ಸೂಕ್ತ; ನೆಟ್‌ವರ್ಕ್ ದೊಡ್ಡದಾದಂತೆ ಭದ್ರತೆ ಮತ್ತು ನಿರ್ವಹಣೆ ಕಷ್ಟವಾಗುತ್ತದೆ.',
        activeEdges: [1, 3],
      },
    ],
    devices: [
      { id: 'p1', x: 200, y: 65, label: 'Peer 1', role: 'Equal Node', roleKn: 'ಸಮಾನ ನೋಡ್', descEn: 'Both requests resources and serves its shared folder to peers.', descKn: 'ಸಂಪನ್ಮೂಲಗಳನ್ನು ಕೇಳುತ್ತದೆ ಮತ್ತು ತನ್ನ ಫೈಲ್‌ಗಳನ್ನೂ ಹಂಚುತ್ತದೆ.' },
      { id: 'p2', x: 480, y: 65, label: 'Peer 2', role: 'Equal Node', roleKn: 'ಸಮಾನ ನೋಡ್', descEn: 'Stores its own files and connects directly with Peer 1, 3, and 4.', descKn: 'ತನ್ನ ಫೈಲ್‌ಗಳನ್ನು ಉಳಿಸಿ ಇತರ Peer ಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.' },
      { id: 'p3', x: 200, y: 175, label: 'Peer 3', role: 'Equal Node', roleKn: 'ಸಮಾನ ನೋಡ್', descEn: 'If Peer 3 goes offline, other peers can continue communicating.', descKn: 'Peer 3 ಆಫ್‌ಲೈನ್ ಆದರೂ ಉಳಿದವು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.' },
      { id: 'p4', x: 480, y: 175, label: 'Peer 4', role: 'Equal Node', roleKn: 'ಸಮಾನ ನೋಡ್', descEn: 'Simple setup with zero dedicated server cost.', descKn: 'ಪ್ರತ್ಯೇಕ ಸರ್ವರ್ ವೆಚ್ಚವಿಲ್ಲದ ಸರಳ ವ್ಯವಸ್ಥೆ.' },
    ],
    edges: [
      [0, 1],
      [1, 3],
      [3, 2],
      [2, 0],
    ],
  },
  {
    id: 'client-server',
    label: 'Client-Server',
    title: 'Client-Server Architecture',
    titleKn: 'ಕ್ಲೈಂಟ್-ಸರ್ವರ್ ವಾಸ್ತುಶಿಲ್ಪ',
    steps: [
      {
        en: 'Clients (laptops, phones, browsers) send service requests to a dedicated central server.',
        kn: 'Client ಸಾಧನಗಳು (ಲ್ಯಾಪ್‌ಟಾಪ್, ಫೋನ್) ಕೇಂದ್ರ Server ಗೆ ಸೇವಾ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸುತ್ತವೆ.',
        activeEdges: [0],
      },
      {
        en: 'The server validates, processes data, enforces access rules, and queries centralized storage.',
        kn: 'Server ವಿನಂತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಡೇಟಾ ಸಂಸ್ಕರಿಸಿ, ಭದ್ರತಾ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ.',
        activeEdges: [1],
      },
      {
        en: 'The server replies to each requesting client, enabling scalable backups and administration.',
        kn: 'Server ಪ್ರತಿಯೊಂದು Client ಗೂ ಉತ್ತರಿಸುತ್ತದೆ; ಇದರಿಂದ ಕೇಂದ್ರ ನಿರ್ವಹಣೆ ಮತ್ತು ಬ್ಯಾಕಪ್ ಸುಲಭವಾಗುತ್ತದೆ.',
        activeEdges: [0, 1, 2],
      },
    ],
    devices: [
      { id: 'c1', x: 140, y: 65, label: 'Student Laptop', role: 'Client', roleKn: 'ಕ್ಲೈಂಟ್', descEn: 'Requests web pages, grades, or files from the server.', descKn: 'Server ನಿಂದ ವೆಬ್ ಪುಟಗಳು ಅಥವಾ ಫೈಲ್‌ಗಳನ್ನು ವಿನಂತಿಸುತ್ತದೆ.' },
      { id: 'c2', x: 140, y: 175, label: 'Mobile Client', role: 'Client', roleKn: 'ಕ್ಲೈಂಟ್', descEn: 'Multiple heterogeneous clients can access the same server.', descKn: 'ವಿವಿಧ ಸಾಧನಗಳು ಒಂದೇ Server ಅನ್ನು ಬಳಸಬಹುದು.' },
      { id: 'srv', x: 380, y: 120, label: 'Central Server', role: 'Service Provider', roleKn: 'ಸೇವಾ ಪೂರೈಕೆದಾರ', descEn: 'Powerful system providing centralized authentication, APIs, and storage.', descKn: 'ಕೇಂದ್ರ ಸಂಗ್ರಹಣೆ, ಭದ್ರತೆ ಮತ್ತು ಸೇವೆಗಳನ್ನು ನೀಡುವ ಶಕ್ತಿಶಾಲಿ ಕಂಪ್ಯೂಟರ್.' },
      { id: 'db', x: 580, y: 120, label: 'Storage / DB', role: 'Backend Store', roleKn: 'ಡೇಟಾ ಸಂಗ್ರಹಣೆ', descEn: 'Stores structured data centrally for easy backup and consistency.', descKn: 'ಬ್ಯಾಕಪ್ ಮತ್ತು ನಿಖರತೆಗಾಗಿ ಡೇಟಾವನ್ನು ಕೇಂದ್ರದಲ್ಲಿ ಉಳಿಸುತ್ತದೆ.' },
    ],
    edges: [
      [0, 2],
      [1, 2],
      [2, 3],
    ],
  },
  {
    id: 'internet',
    label: 'Internet Communication',
    title: 'How a Request Crosses the Internet',
    titleKn: 'ಇಂಟರ್‌ನೆಟ್ ಮೂಲಕ ಸಂವಹನ ಹೇಗೆ ನಡೆಯುತ್ತದೆ',
    steps: [
      {
        en: 'Your device sends a packet to your local Wi-Fi/home router inside the private LAN.',
        kn: 'ನಿಮ್ಮ ಸಾಧನವು Packet ಅನ್ನು ಮೊದಲು ಸ್ಥಳೀಯ Wi-Fi / Home Router ಗೆ ಕಳುಹಿಸುತ್ತದೆ.',
        activeEdges: [0],
      },
      {
        en: 'The home router forwards traffic via your ISP (Internet Service Provider) onto the wider internet.',
        kn: 'Home Router ಅದನ್ನು ನಿಮ್ಮ ISP (ಇಂಟರ್‌ನೆಟ್ ಸೇವಾ ಪೂರೈಕೆದಾರ) ಮೂಲಕ ಮುಂದಕ್ಕೆ ಕಳುಹಿಸುತ್ತದೆ.',
        activeEdges: [0, 1],
      },
      {
        en: 'Core backbone routers forward the packet across multiple hops toward the destination network.',
        kn: 'Backbone Router‌ಗಳು Packet ಅನ್ನು ಅನೇಕ Hop‌ಗಳ ಮೂಲಕ ಗಮ್ಯಸ್ಥಾನದ ನೆಟ್‌ವರ್ಕ್‌ಗೆ ತಲುಪಿಸುತ್ತವೆ.',
        activeEdges: [0, 1, 2],
      },
      {
        en: 'The remote web server processes the request and returns a response along a valid return route.',
        kn: 'ದೂರದ Web Server ವಿನಂತಿಯನ್ನು ಸಂಸ್ಕರಿಸಿ ಉತ್ತರವನ್ನು ಮರಳಿ ಕಳುಹಿಸುತ್ತದೆ.',
        activeEdges: [0, 1, 2, 3],
      },
    ],
    devices: [
      { id: 'usr', x: 80, y: 120, label: 'Your Device', role: 'Client Host', roleKn: 'ಬಳಕೆದಾರರ ಸಾಧನ', descEn: 'Initiates an HTTPS request using the browser.', descKn: 'ಬ್ರೌಸರ್ ಮೂಲಕ HTTPS ವಿನಂತಿಯನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ.' },
      { id: 'rtr', x: 225, y: 120, label: 'Home Router', role: 'Default Gateway', roleKn: 'ಡಿಫಾಲ್ಟ್ ಗೇಟ್‌ವೇ', descEn: 'Translates local private IP traffic to public WAN traffic (NAT).', descKn: 'ಖಾಸಗಿ IP ಟ್ರಾಫಿಕ್ ಅನ್ನು ಸಾರ್ವಜನಿಕ WAN ಟ್ರಾಫಿಕ್‌ಗೆ ಮಾರ್ಗದರ್ಶಿಸುತ್ತದೆ.' },
      { id: 'isp', x: 375, y: 120, label: 'ISP Network', role: 'Access Provider', roleKn: 'ISP ನೆಟ್‌ವರ್ಕ್', descEn: 'Connects homes and campuses to the global internet backbone.', descKn: 'ಮನೆ ಮತ್ತು ಕಾಲೇಜುಗಳನ್ನು ಜಾಗತಿಕ ಇಂಟರ್‌ನೆಟ್‌ಗೆ ಜೋಡಿಸುತ್ತದೆ.' },
      { id: 'core', x: 515, y: 120, label: 'Backbone', role: 'Core Routers', roleKn: 'ಬ್ಯಾಕ್‌ಬೋನ್ ರೂಟರ್‌ಗಳು', descEn: 'High-speed optical fiber routers directing inter-network traffic.', descKn: 'ಅತಿ ವೇಗದ Fiber Router‌ಗಳು ಡೇಟಾವನ್ನು ಸಾಗಿಸುತ್ತವೆ.' },
      { id: 'web', x: 635, y: 120, label: 'Web Server', role: 'Destination', roleKn: 'ವೆಬ್ ಸರ್ವರ್', descEn: 'Hosts the requested website and sends back HTML/CSS/JS responses.', descKn: 'ವಿನಂತಿಸಿದ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಹೋಸ್ಟ್ ಮಾಡಿ ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸುತ್ತದೆ.' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
];

export function FundamentalsLab() {
  const [modeIndex, setModeIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1700);
  const [selectedDeviceId, setSelectedDeviceId] = useState(MODES[0].devices[0].id);

  const recordLabVisit = useProgressStore((state) => state.recordLabVisit);
  const recordLabExploration = useProgressStore((state) => state.recordLabExploration);

  const mode = MODES[modeIndex];
  const currentStep = mode.steps[step] || mode.steps[0];
  const selectedDevice =
    mode.devices.find((d) => d.id === selectedDeviceId) || mode.devices[0];

  useEffect(() => {
    recordLabVisit('fundamentals', `Viewing ${MODES[0].label}`);
  }, [recordLabVisit]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= mode.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [playing, mode.steps.length, speedMs]);

  function handleSelectMode(idx) {
    setModeIndex(idx);
    setStep(0);
    setPlaying(false);
    setSelectedDeviceId(MODES[idx].devices[0].id);
    recordLabExploration('fundamentals', `mode:${MODES[idx].id}`, MODES.length, `Explored ${MODES[idx].label}`);
  }

  function handleDeviceClick(device) {
    setSelectedDeviceId(device.id);
    recordLabExploration(
      'fundamentals',
      `device:${mode.id}:${device.id}`,
      MODES.length + 4,
      `Inspected ${device.label}`
    );
  }

  return (
    <Container size="wide" className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/home' },
          { label: 'Laboratories', to: '/labs' },
          { label: 'Network Fundamentals' },
        ]}
        className="mb-7"
      />

      <SectionHeader
        eyebrow="Laboratory 01 · Foundations"
        title={
          <BilingualText
            en="Computer Network Fundamentals"
            kn="ಕಂಪ್ಯೂಟರ್ ನೆಟ್‌ವರ್ಕ್ ಮೂಲಭೂತ ಅಂಶಗಳು"
          />
        }
        description="Explore why computers connect, how LAN, MAN, and WAN scale, and how peer-to-peer, client-server, and internet architectures exchange data. Click any device in the diagram to inspect its role."
      />

      {/* Mode Tabs */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Fundamentals animations">
        {MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={modeIndex === idx}
            onClick={() => handleSelectMode(idx)}
            className={cn(
              'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
              modeIndex === idx
                ? 'border-accent bg-accent-soft text-fg'
                : 'border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg'
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Main Animation Canvas */}
        <Surface className="p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl text-fg">
              <BilingualText en={mode.title} kn={mode.titleKn} />
            </h2>
            <Badge tone="accent">
              Step {step + 1} / {mode.steps.length}
            </Badge>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface-subtle p-4 nv-dot-pattern">
            <svg
              viewBox="0 0 710 240"
              className="h-auto w-full min-w-[540px]"
              role="img"
              aria-label={`${mode.title} interactive network diagram`}
            >
              {mode.edges.map(([aIdx, bIdx], idx) => {
                const a = mode.devices[aIdx];
                const b = mode.devices[bIdx];
                const active = currentStep.activeEdges.includes(idx);
                return (
                  <g key={`${mode.id}-edge-${idx}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={active ? 'stroke-accent' : 'stroke-border-strong'}
                      strokeWidth={active ? 2.6 : 1.5}
                      strokeDasharray={active ? '6 5' : undefined}
                      style={active ? { animation: 'nv-dash-flow 1.4s linear infinite' } : undefined}
                    />
                    {active && (
                      <motion.circle
                        r="4.5"
                        className="fill-sci-cyan"
                        initial={{ cx: a.x, cy: a.y }}
                        animate={{ cx: [a.x, b.x], cy: [a.y, b.y] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {mode.devices.map((device) => {
                const isSelected = selectedDevice.id === device.id;
                return (
                  <g
                    key={device.id}
                    transform={`translate(${device.x}, ${device.y})`}
                    onClick={() => handleDeviceClick(device)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${device.label}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleDeviceClick(device);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle r="38" className="fill-accent-soft stroke-accent" strokeWidth="1.2" />
                    )}
                    <rect
                      x="-36"
                      y="-24"
                      width="72"
                      height="48"
                      rx="12"
                      className={isSelected ? 'fill-fg stroke-accent' : 'fill-surface stroke-border-strong'}
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="6"
                      className={isSelected ? 'fill-accent' : 'fill-sci-blue/70'}
                    />
                    <text
                      y="42"
                      textAnchor="middle"
                      className="fill-fg"
                      style={{ fontSize: '11px', fontWeight: 600 }}
                    >
                      {device.label}
                    </text>
                    <text
                      y="56"
                      textAnchor="middle"
                      className="fill-fg-muted"
                      style={{ fontSize: '9.5px' }}
                    >
                      {device.role}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Step Explanation */}
          <div className="mt-5 rounded-xl border border-border bg-bg p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              Current Step Explanation
            </p>
            <div className="mt-2 text-sm leading-relaxed text-fg">
              <BilingualText en={currentStep.en} kn={currentStep.kn} />
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.max(0, s - 1));
                }}
                disabled={step === 0}
                aria-label="Previous step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (step >= mode.steps.length - 1) setStep(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-4 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
              >
                {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(mode.steps.length - 1, s + 1));
                }}
                disabled={step === mode.steps.length - 1}
                aria-label="Next step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                aria-label="Restart animation"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg-secondary hover:text-fg hover:border-border-strong cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-fg-muted">
              <span>Speed</span>
              {[
                { label: '0.75×', ms: 2400 },
                { label: '1×', ms: 1700 },
                { label: '1.5×', ms: 1000 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSpeedMs(opt.ms)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 font-mono text-[11px] cursor-pointer',
                    speedMs === opt.ms
                      ? 'border-accent bg-accent-soft text-fg'
                      : 'border-border bg-bg text-fg-muted hover:text-fg'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </Surface>

        {/* Device Inspector Panel */}
        <Surface className="flex flex-col justify-between p-6 lg:col-span-4">
          <div>
            <Badge tone="blue">Clickable Device Inspector</Badge>
            <h3 className="mt-4 font-display text-2xl text-fg">{selectedDevice.label}</h3>
            <p className="mt-1 text-xs font-medium text-accent-strong">
              <BilingualText en={selectedDevice.role} kn={selectedDevice.roleKn} />
            </p>
            <div className="mt-4 text-sm leading-relaxed text-fg-secondary">
              <BilingualText en={selectedDevice.descEn} kn={selectedDevice.descKn} />
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Devices in this diagram
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {mode.devices.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleDeviceClick(d)}
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      selectedDevice.id === d.id
                        ? 'border-accent bg-accent-soft text-fg'
                        : 'border-border bg-surface-subtle text-fg-secondary hover:text-fg'
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 rounded-xl border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-fg-muted">
            Tip: Switch the global language toggle in the navigation bar to view English, Kannada,
            or both side by side.
          </p>
        </Surface>
      </div>
    </Container>
  );
}
