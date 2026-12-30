import { createBrowserRouter } from 'react-router-dom';
import {
  ProtectedRoute,
  PublicOnlyRoute,
  RootRedirect,
} from '../components/auth/RouteGuards';
import { RootLayout } from '../components/layout/RootLayout';
import { LABORATORIES } from '../data/siteNavigation';
import { FundamentalsLab } from '../labs/fundamentals/FundamentalsLab';
import { OsiModelLab } from '../labs/osi/OsiModelLab';
import { NetworkSimulationPage } from '../labs/simulation/NetworkSimulationPage';
import { TopologyLab } from '../labs/topology/TopologyLab';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { RouteOverviewPage } from '../pages/RouteOverviewPage';

const LAB_HIGHLIGHTS = {
  'tcp-ip': [
    'Four-layer TCP/IP model & OSI comparison',
    'Three-way handshake (SYN, SYN-ACK, ACK)',
    'Simplified packet loss demonstration',
    'TCP vs UDP comparison',
  ],
  'ip-addressing': [
    'Real JavaScript IPv4 subnet calculator',
    '/31 and /32 edge-case handling',
    'Binary representation & CIDR notation',
    'Historical classful addressing notes',
  ],
  'network-devices': [
    'Hub, switch, router, bridge, gateway & more',
    'Hub vs switch vs router visual comparison',
    'Addressing layer and real-world scenarios',
    'Advantages and limitations',
  ],
  protocols: [
    'HTTP, HTTPS, DNS, DHCP, ARP, FTP, ICMP',
    'SMTP, POP3, IMAP, TCP, UDP, IP',
    'Default ports explained accurately',
    'Request-response packet flows',
  ],
  'data-transmission': [
    'Simplex, half duplex & full duplex',
    'Analog vs digital signal concepts',
    'Guided vs unguided transmission media',
    'Circuit, packet & message switching',
  ],
};

const LIVE_LAB_ELEMENTS = {
  fundamentals: <FundamentalsLab />,
  topology: <TopologyLab />,
  'osi-model': <OsiModelLab />,
  'network-simulation': <NetworkSimulationPage />,
};

export const routeConfig = [
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: '/login',
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/home', element: <HomePage /> },
      {
        path: '/explore',
        element: (
          <RouteOverviewPage
            eyebrow="Curriculum Directory"
            title="Explore Learning Topics"
            titleKn="ವಿಷಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ"
            description="A structured index connecting every computer networking concept, laboratory, code example, and exam topic across NETVERSE."
            plannedPhase="Phase 3"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Explore' }]}
            highlights={[
              'Topic filtering by category',
              'Bilingual topic cards',
              'Local completion tracking',
              'Quick links to labs & quizzes',
            ]}
          />
        ),
      },
      {
        path: '/labs',
        element: (
          <RouteOverviewPage
            eyebrow="Interactive Laboratories"
            title="Networking Laboratories"
            titleKn="ನೆಟ್‌ವರ್ಕಿಂಗ್ ಪ್ರಯೋಗಾಲಯಗಳು"
            description="Nine focused, browser-based laboratories. Labs 01 (Fundamentals), 02 (Topologies), 03 (OSI Model), and 09 (Network Simulation) are currently live with interactive animations."
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Laboratories' }]}
            highlights={LABORATORIES.map(
              (lab) => `Lab ${lab.number}: ${lab.title}${lab.status === 'Interactive' ? ' (Live)' : ''}`
            )}
          />
        ),
      },
      ...LABORATORIES.map((lab) => ({
        path: lab.to,
        element: LIVE_LAB_ELEMENTS[lab.id] || (
          <RouteOverviewPage
            eyebrow={`Laboratory ${lab.number} · ${lab.category}`}
            title={lab.title}
            titleKn={lab.titleKn}
            description={lab.description}
            plannedPhase={lab.plannedPhase}
            breadcrumbs={[
              { label: 'Home', to: '/home' },
              { label: 'Laboratories', to: '/labs' },
              { label: lab.title },
            ]}
            highlights={LAB_HIGHLIGHTS[lab.id] || []}
          />
        ),
      })),
      {
        path: '/code-lab',
        element: (
          <RouteOverviewPage
            eyebrow="Practical Implementation"
            title="Code Lab"
            titleKn="ಕೋಡ್ ಲ್ಯಾಬ್"
            description="Learn networking concepts through syntax-highlighted code: an editable browser-based JavaScript playground for calculations, plus readable Python socket examples with expected outputs."
            plannedPhase="Phase 11"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Code Lab' }]}
            highlights={[
              'Sandboxed Web Worker JS execution',
              'IPv4, CIDR & routing graph examples',
              'Python socket examples (local run guide)',
              'Browser HTTP & JSON concepts',
            ]}
          />
        ),
      },
      {
        path: '/exam-preparation',
        element: (
          <RouteOverviewPage
            eyebrow="Academic Study"
            title="Exam Preparation"
            titleKn="ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ"
            description="Structured BCA-friendly study material featuring two-mark, five-mark, and ten-mark answers, definitions, comparisons, protocol tables, and revision summaries."
            plannedPhase="Phase 12"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Exam Preparation' }]}
            highlights={[
              '2-, 5-, and 10-mark structured answers',
              'Comparison tables & protocol references',
              'Interview questions & summaries',
              'Bookmarks stored locally',
            ]}
          />
        ),
      },
      {
        path: '/quiz',
        element: (
          <RouteOverviewPage
            eyebrow="Self Assessment"
            title="Knowledge Quiz"
            titleKn="ಜ್ಞಾನ ರಸಪ್ರಶ್ನೆ"
            description="Topic-based multiple-choice quizzes with immediate feedback, answer explanations, retry controls, and local browser progress tracking. Try the inline quiz inside Lab 03 — OSI Model today."
            plannedPhase="Phase 12"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Quiz' }]}
            highlights={[
              'Topic-filtered MCQ sets',
              'Immediate explanatory feedback',
              'Score summary & retry support',
              'localStorage progress persistence',
            ]}
          />
        ),
      },
      {
        path: '/lecturer-mode',
        element: (
          <RouteOverviewPage
            eyebrow="Classroom Experience"
            title="Lecturer Mode"
            titleKn="ಉಪನ್ಯಾಸಕರ ಮೋಡ್"
            description="A high-contrast, projector-friendly presentation layout designed for teaching computer networks live in the classroom with keyboard navigation and bilingual switching."
            plannedPhase="Phase 13"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'Lecturer Mode' }]}
            highlights={[
              'Full-width high-contrast diagrams',
              'Previous/Next & keyboard shortcuts',
              'Play/Pause and speed controls',
              'Fullscreen & bilingual switching',
            ]}
          />
        ),
      },
      {
        path: '/about',
        element: (
          <RouteOverviewPage
            eyebrow="Platform Philosophy"
            title="About NETVERSE"
            titleKn="NETVERSE ಬಗ್ಗೆ"
            description="NETVERSE is a 100% frontend, browser-based educational platform dedicated to making Computer Networks visual, technically accurate, bilingual (English & Kannada), and code-oriented."
            plannedPhase="Phase 3"
            breadcrumbs={[{ label: 'Home', to: '/home' }, { label: 'About' }]}
            highlights={[
              'Zero backend or external APIs',
              'Local browser-only storage',
              'Accessibility & reduced motion',
              'Static deployment ready',
            ]}
          />
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routeConfig);
