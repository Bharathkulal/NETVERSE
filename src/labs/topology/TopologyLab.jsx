import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Plus, RotateCcw, Send, Trash2, ZapOff } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { BilingualText } from '../../components/ui/BilingualText';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Surface } from '../../components/ui/Surface';
import { useProgressStore } from '../../store/useProgressStore';
import { cn } from '../../utils/cn';

const TOPOLOGY_META = {
  bus: {
    id: 'bus',
    name: 'Bus',
    nameKn: 'ಬಸ್ ಟೋಪಾಲಜಿ',
    minNodes: 3,
    maxNodes: 6,
    cabling: 'Low (single backbone)',
    faultTolerance: 'Low (backbone SPOF)',
    cost: 'Low',
    scalability: 'Limited',
    spof: 'Yes — main backbone cable',
    applications: 'Legacy Ethernet (10BASE2), industrial fieldbuses.',
    pros: ['Simple layout and low cable cost', 'Easy to connect a new node temporarily'],
    cons: ['Backbone break stops the entire network', 'Collisions degrade performance as nodes grow'],
    descEn: 'All nodes share one central backbone cable terminated at both ends.',
    descKn: 'ಎಲ್ಲಾ ನೋಡ್‌ಗಳು ಒಂದೇ ಕೇಂದ್ರ Backbone Cable ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.',
  },
  star: {
    id: 'star',
    name: 'Star',
    nameKn: 'ಸ್ಟಾರ್ ಟೋಪಾಲಜಿ',
    minNodes: 3,
    maxNodes: 8,
    cabling: 'Moderate',
    faultTolerance: 'High for single links, Low for hub/switch',
    cost: 'Moderate',
    scalability: 'High',
    spof: 'Yes — central switch/hub',
    applications: 'Modern college labs, office LANs, home Wi-Fi networks.',
    pros: ['One cable fault affects only one host', 'Easy troubleshooting and expansion'],
    cons: ['If the central switch fails, the whole star goes down', 'Requires more cable than Bus'],
    descEn: 'Each device connects independently to a central switch or hub.',
    descKn: 'ಪ್ರತಿಯೊಂದು ಸಾಧನವೂ ಪ್ರತ್ಯೇಕವಾಗಿ ಕೇಂದ್ರ Switch ಅಥವಾ Hub ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
  },
  ring: {
    id: 'ring',
    name: 'Ring',
    nameKn: 'ರಿಂಗ್ ಟೋಪಾಲಜಿ',
    minNodes: 3,
    maxNodes: 8,
    cabling: 'Low–Moderate',
    faultTolerance: 'Moderate (bidirectional can reroute)',
    cost: 'Moderate',
    scalability: 'Moderate',
    spof: 'Single-ring break disrupts loop (dual ring mitigates)',
    applications: 'SONET/SDH metro fiber rings, legacy Token Ring.',
    pros: ['Orderly predictable data flow', 'Dual rings tolerate a single cable cut'],
    cons: ['Unidirectional break interrupts communication', 'Adding/removing nodes disrupts loop'],
    descEn: 'Nodes form a closed loop where frames pass hop by hop around the ring.',
    descKn: 'ನೋಡ್‌ಗಳು ಒಂದು ಮುಚ್ಚಿದ ವೃತ್ತವನ್ನು ರಚಿಸುತ್ತವೆ; ಡೇಟಾ ಒಂದೊಂದಾಗಿ ಹಾದುಹೋಗುತ್ತದೆ.',
  },
  mesh: {
    id: 'mesh',
    name: 'Mesh',
    nameKn: 'ಮೆಶ್ ಟೋಪಾಲಜಿ',
    minNodes: 3,
    maxNodes: 6,
    cabling: 'Very High — n(n−1)/2 links',
    faultTolerance: 'Very High (redundant paths)',
    cost: 'High',
    scalability: 'Complex',
    spof: 'No single point of failure',
    applications: 'Internet core backbones, banking WANs, military networks.',
    pros: ['Multiple alternate paths if a link fails', 'Dedicated links reduce contention'],
    cons: ['Expensive cabling and switch ports', 'Complex installation as node count grows'],
    descEn: 'Full mesh interconnects every pair of nodes for maximum fault tolerance.',
    descKn: 'ಪ್ರತಿಯೊಂದು ನೋಡ್ ಇತರ ಎಲ್ಲಾ ನೋಡ್‌ಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
  },
  tree: {
    id: 'tree',
    name: 'Tree',
    nameKn: 'ಟ್ರೀ ಟೋಪಾಲಜಿ',
    minNodes: 5,
    maxNodes: 7,
    cabling: 'Moderate–High',
    faultTolerance: 'Moderate (depends on root)',
    cost: 'Moderate',
    scalability: 'High (hierarchical)',
    spof: 'Yes — root/core switch',
    applications: 'University campus networks, multi-floor corporate hierarchies.',
    pros: ['Mirrors organizational hierarchies', 'Easy to isolate and manage departments'],
    cons: ['Root failure disconnects sub-branches', 'Heavier cabling for core backbone'],
    descEn: 'A hierarchical arrangement combining a core root switch with branching sub-stars.',
    descKn: 'ಮೇಲಿನ Root Switch ನಿಂದ ಕೆಳಗೆ ಶಾಖೆಗಳಾಗಿ ಹರಡಿರುವ ಶ್ರೇಣೀಕೃತ ನೆಟ್‌ವರ್ಕ್.',
  },
  hybrid: {
    id: 'hybrid',
    name: 'Hybrid',
    nameKn: 'ಹೈಬ್ರಿಡ್ ಟೋಪಾಲಜಿ',
    minNodes: 6,
    maxNodes: 6,
    cabling: 'Custom',
    faultTolerance: 'High (design-dependent)',
    cost: 'High',
    scalability: 'Very High',
    spof: 'Depends on redundant core links',
    applications: 'Large enterprise networks, cloud data centers, ISPs.',
    pros: ['Combines strengths of Star, Ring, and Mesh', 'Tailored to real building layouts'],
    cons: ['Requires skilled network design', 'Higher overall hardware and setup cost'],
    descEn: 'Combines two or more topologies — shown here as a Star connected to a Ring backbone.',
    descKn: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಟೋಪಾಲಜಿಗಳನ್ನು (ಇಲ್ಲಿ Star + Ring) ಸಂಯೋಜಿಸುತ್ತದೆ.',
  },
};

function buildGeometry(type, count) {
  const cx = 330;
  const cy = 145;
  const nodes = [];
  const edges = [];

  if (type === 'bus') {
    const startX = 95;
    const endX = 565;
    const step = count > 1 ? (endX - startX) / (count - 1) : 0;
    for (let i = 0; i < count; i++) {
      const x = Math.round(startX + i * step);
      const y = i % 2 === 0 ? 78 : 212;
      nodes.push({ id: i, label: `PC ${i + 1}`, x, y, tapY: 145 });
    }
    for (let i = 0; i < count - 1; i++) {
      edges.push({ id: `e-${i}`, from: i, to: i + 1, isBackbone: true });
    }
    return { nodes, edges, backbone: { x1: 65, x2: 595, y: 145 } };
  }

  if (type === 'star') {
    nodes.push({ id: 0, label: 'Switch', x: cx, y: cy, isHub: true });
    const leafCount = count;
    const rx = 200;
    const ry = 102;
    for (let i = 0; i < leafCount; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / leafCount;
      nodes.push({
        id: i + 1,
        label: `PC ${i + 1}`,
        x: Math.round(cx + Math.cos(angle) * rx),
        y: Math.round(cy + Math.sin(angle) * ry),
      });
      edges.push({ id: `e-${i}`, from: 0, to: i + 1 });
    }
    return { nodes, edges };
  }

  if (type === 'ring' || type === 'mesh') {
    const rx = type === 'ring' ? 190 : 185;
    const ry = 102;
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / count;
      nodes.push({
        id: i,
        label: `N${i + 1}`,
        x: Math.round(cx + Math.cos(angle) * rx),
        y: Math.round(cy + Math.sin(angle) * ry),
      });
    }
    if (type === 'ring') {
      for (let i = 0; i < count; i++) {
        edges.push({ id: `e-${i}`, from: i, to: (i + 1) % count });
      }
    } else {
      let edgeIdx = 0;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          edges.push({ id: `e-${edgeIdx++}`, from: i, to: j });
        }
      }
    }
    return { nodes, edges };
  }

  if (type === 'tree') {
    nodes.push({ id: 0, label: 'Root', x: cx, y: 45, isHub: true });
    nodes.push({ id: 1, label: 'Dept A', x: 185, y: 128, isHub: true });
    nodes.push({ id: 2, label: 'Dept B', x: 475, y: 128, isHub: true });
    edges.push({ id: 'e-0', from: 0, to: 1 });
    edges.push({ id: 'e-1', from: 0, to: 2 });

    const leafDefs = [
      { label: 'PC 1', x: 115, y: 230, parent: 1 },
      { label: 'PC 2', x: 255, y: 230, parent: 1 },
      { label: 'PC 3', x: 405, y: 230, parent: 2 },
      { label: 'PC 4', x: 545, y: 230, parent: 2 },
    ];
    const shownLeaves = leafDefs.slice(0, Math.max(2, count - 3));
    shownLeaves.forEach((leaf, idx) => {
      const id = 3 + idx;
      nodes.push({ id, label: leaf.label, x: leaf.x, y: leaf.y });
      edges.push({ id: `e-${2 + idx}`, from: leaf.parent, to: id });
    });
    return { nodes, edges };
  }

  // Hybrid: Star cluster linked to a 3-node Ring backbone
  nodes.push({ id: 0, label: 'Core R1', x: 250, y: 80, isHub: true });
  nodes.push({ id: 1, label: 'Core R2', x: 420, y: 80, isHub: true });
  nodes.push({ id: 2, label: 'Core R3', x: 335, y: 215, isHub: true });
  nodes.push({ id: 3, label: 'Lab PC1', x: 95, y: 60 });
  nodes.push({ id: 4, label: 'Lab PC2', x: 95, y: 155 });
  nodes.push({ id: 5, label: 'Server', x: 560, y: 145 });

  edges.push({ id: 'e-0', from: 0, to: 1 });
  edges.push({ id: 'e-1', from: 1, to: 2 });
  edges.push({ id: 'e-2', from: 2, to: 0 });
  edges.push({ id: 'e-3', from: 0, to: 3 });
  edges.push({ id: 'e-4', from: 0, to: 4 });
  edges.push({ id: 'e-5', from: 1, to: 5 });
  return { nodes, edges };
}

function findShortestPath(nodes, edges, failedIds, startId, endId) {
  const adj = new Map();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    if (failedIds.includes(e.id)) return;
    adj.get(e.from)?.push({ to: e.to, edgeId: e.id });
    adj.get(e.to)?.push({ to: e.from, edgeId: e.id });
  });

  const queue = [{ node: startId, path: [startId], edgePath: [] }];
  const visited = new Set([startId]);

  while (queue.length > 0) {
    const current = queue.shift();
    if (current.node === endId) return current;
    for (const neighbor of adj.get(current.node) || []) {
      if (!visited.has(neighbor.to)) {
        visited.add(neighbor.to);
        queue.push({
          node: neighbor.to,
          path: [...current.path, neighbor.to],
          edgePath: [...current.edgePath, neighbor.edgeId],
        });
      }
    }
  }
  return null;
}

export function TopologyLab() {
  const [topology, setTopology] = useState('star');
  const [nodeCount, setNodeCount] = useState(5);
  const [failedEdges, setFailedEdges] = useState([]);
  const [packetPulseKey, setPacketPulseKey] = useState(0);
  const [packetResult, setPacketResult] = useState(null);
  const [showCompare, setShowCompare] = useState(false);

  const recordLabVisit = useProgressStore((state) => state.recordLabVisit);
  const recordLabExploration = useProgressStore((state) => state.recordLabExploration);

  const meta = TOPOLOGY_META[topology];
  const geom = useMemo(() => buildGeometry(topology, nodeCount), [topology, nodeCount]);

  useEffect(() => {
    recordLabVisit('topology', 'Exploring Star Topology');
  }, [recordLabVisit]);

  function handleSwitchTopology(nextType) {
    const nextMeta = TOPOLOGY_META[nextType];
    setTopology(nextType);
    setNodeCount(Math.min(nextMeta.maxNodes, Math.max(nextMeta.minNodes, nextType === 'tree' ? 7 : 5)));
    setFailedEdges([]);
    setPacketResult(null);
    recordLabExploration('topology', `topo:${nextType}`, 6, `Explored ${nextMeta.name} Topology`);
  }

  function handleToggleEdgeFailure(edgeId) {
    setFailedEdges((prev) =>
      prev.includes(edgeId) ? prev.filter((id) => id !== edgeId) : [...prev, edgeId]
    );
    setPacketResult(null);
    recordLabExploration('topology', 'action:link-failure', 6, 'Simulated link failure');
  }

  function handleSendPacket() {
    const hosts = geom.nodes.filter((n) => !n.isHub);
    const start = hosts[0] || geom.nodes[0];
    const end = hosts[hosts.length - 1] || geom.nodes[geom.nodes.length - 1];
    if (!start || !end) return;

    const route = findShortestPath(geom.nodes, geom.edges, failedEdges, start.id, end.id);
    setPacketPulseKey((k) => k + 1);
    if (route) {
      setPacketResult({
        ok: true,
        from: start.label,
        to: end.label,
        pathLabels: route.path.map((id) => geom.nodes.find((n) => n.id === id)?.label || id),
        edgeIds: route.edgePath,
      });
    } else {
      setPacketResult({
        ok: false,
        from: start.label,
        to: end.label,
      });
    }
  }

  function handleFailRandomLink() {
    const healthy = geom.edges.filter((e) => !failedEdges.includes(e.id));
    if (healthy.length === 0) return;
    const target = healthy[0];
    handleToggleEdgeFailure(target.id);
  }

  return (
    <Container size="wide" className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/home' },
          { label: 'Laboratories', to: '/labs' },
          { label: 'Network Topologies' },
        ]}
        className="mb-7"
      />

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Laboratory 02 · Architecture"
          title={<BilingualText en="Network Topology Visualizer" kn="ನೆಟ್‌ವರ್ಕ್ ಟೋಪಾಲಜಿ ದೃಶ್ಯೀಕರಣ" />}
          description="Compare Bus, Star, Ring, Mesh, Tree, and Hybrid layouts. Add or remove nodes, click any link to break it, and send a simulated packet to see how routing responds."
        />
        <button
          type="button"
          onClick={() => setShowCompare((prev) => !prev)}
          className={cn(
            'rounded-xl border px-4 py-2 text-xs font-medium transition-colors cursor-pointer shrink-0',
            showCompare
              ? 'border-accent bg-accent-soft text-fg'
              : 'border-border bg-surface text-fg hover:border-border-strong'
          )}
        >
          {showCompare ? 'Back to Visualizer' : 'Compare Topologies'}
        </button>
      </div>

      {/* Topology Tabs */}
      <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Network topologies">
        {Object.values(TOPOLOGY_META).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={topology === item.id}
            onClick={() => {
              handleSwitchTopology(item.id);
              setShowCompare(false);
            }}
            className={cn(
              'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
              topology === item.id
                ? 'border-accent bg-accent-soft text-fg'
                : 'border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg'
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      {showCompare ? (
        <Surface className="mt-6 overflow-x-auto p-5 sm:p-6">
          <h2 className="font-display text-2xl text-fg">Topology Comparison Matrix</h2>
          <table className="mt-5 w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                <th className="py-3 pr-4">Topology</th>
                <th className="py-3 px-4">Cabling</th>
                <th className="py-3 px-4">Fault Tolerance</th>
                <th className="py-3 px-4">Cost</th>
                <th className="py-3 px-4">Scalability</th>
                <th className="py-3 pl-4">Single Point of Failure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {Object.values(TOPOLOGY_META).map((t) => (
                <tr key={t.id} className={topology === t.id ? 'bg-accent-soft/45' : ''}>
                  <td className="py-3.5 pr-4 font-semibold text-fg">{t.name}</td>
                  <td className="py-3.5 px-4 text-fg-secondary">{t.cabling}</td>
                  <td className="py-3.5 px-4 text-fg-secondary">{t.faultTolerance}</td>
                  <td className="py-3.5 px-4 text-fg-secondary">{t.cost}</td>
                  <td className="py-3.5 px-4 text-fg-secondary">{t.scalability}</td>
                  <td className="py-3.5 pl-4 text-fg-secondary">{t.spof}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Surface>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Interactive Topology Diagram */}
          <Surface className="p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl text-fg">
                  <BilingualText en={`${meta.name} Topology`} kn={meta.nameKn} />
                </h2>
                <p className="mt-1 text-xs text-fg-muted">
                  Click any link line to simulate a cable failure or restore it.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="neutral">{geom.nodes.length} nodes</Badge>
                <Badge tone={failedEdges.length > 0 ? 'red' : 'green'}>
                  {failedEdges.length > 0 ? `${failedEdges.length} link down` : 'All links up'}
                </Badge>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface-subtle p-3 nv-dot-pattern">
              <svg
                viewBox="0 0 660 290"
                className="h-auto w-full min-w-[520px]"
                role="img"
                aria-label={`${meta.name} network topology diagram`}
              >
                {/* Bus Backbone */}
                {geom.backbone && (
                  <>
                    <line
                      x1={geom.backbone.x1}
                      y1={geom.backbone.y}
                      x2={geom.backbone.x2}
                      y2={geom.backbone.y}
                      className="stroke-fg/55"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect x={geom.backbone.x1 - 8} y={geom.backbone.y - 8} width="8" height="16" rx="2" className="fill-accent" />
                    <rect x={geom.backbone.x2} y={geom.backbone.y - 8} width="8" height="16" rx="2" className="fill-accent" />
                    {geom.nodes.map((node) => (
                      <line
                        key={`tap-${node.id}`}
                        x1={node.x}
                        y1={node.y}
                        x2={node.x}
                        y2={geom.backbone.y}
                        className="stroke-border-strong"
                        strokeWidth="1.8"
                      />
                    ))}
                  </>
                )}

                {/* Edges (clickable for failure toggle) */}
                {geom.edges.map((edge) => {
                  const a = geom.nodes.find((n) => n.id === edge.from);
                  const b = geom.nodes.find((n) => n.id === edge.to);
                  if (!a || !b) return null;
                  const x1 = edge.isBackbone ? a.x : a.x;
                  const y1 = edge.isBackbone ? geom.backbone.y : a.y;
                  const x2 = edge.isBackbone ? b.x : b.x;
                  const y2 = edge.isBackbone ? geom.backbone.y : b.y;
                  const isFailed = failedEdges.includes(edge.id);
                  const isOnPacketPath = packetResult?.ok && packetResult.edgeIds.includes(edge.id);

                  return (
                    <g
                      key={edge.id}
                      onClick={() => handleToggleEdgeFailure(edge.id)}
                      className="cursor-pointer"
                    >
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="14" />
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        className={cn(
                          isFailed
                            ? 'stroke-sci-red'
                            : isOnPacketPath
                              ? 'stroke-accent'
                              : 'stroke-border-strong hover:stroke-accent/70'
                        )}
                        strokeWidth={isFailed || isOnPacketPath ? 3 : 2}
                        strokeDasharray={isFailed ? '6 5' : undefined}
                      />
                      {isOnPacketPath && (
                        <motion.circle
                          key={`${packetPulseKey}-${edge.id}`}
                          r="4.5"
                          className="fill-sci-cyan"
                          initial={{ cx: x1, cy: y1 }}
                          animate={{ cx: [x1, x2], cy: [y1, y2] }}
                          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                      {isFailed && (
                        <g transform={`translate(${(x1 + x2) / 2}, ${(y1 + y2) / 2})`}>
                          <circle r="9" className="fill-sci-red-soft stroke-sci-red" strokeWidth="1.5" />
                          <path d="M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" className="stroke-sci-red" strokeWidth="1.8" strokeLinecap="round" />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Nodes */}
                {geom.nodes.map((node) => (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    <circle
                      r={node.isHub ? 24 : 18}
                      className={
                        node.isHub
                          ? 'fill-fg stroke-accent'
                          : 'fill-surface stroke-border-strong'
                      }
                      strokeWidth={node.isHub ? 2 : 1.5}
                    />
                    <circle r="4.5" className={node.isHub ? 'fill-accent' : 'fill-sci-blue/75'} />
                    <text
                      y={node.isHub ? 38 : 32}
                      textAnchor="middle"
                      className="fill-fg"
                      style={{ fontSize: '10.5px', fontWeight: 600 }}
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive Controls */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSendPacket}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-3.5 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Send Test Packet
              </button>
              <button
                type="button"
                onClick={() => setNodeCount((c) => Math.min(meta.maxNodes, c + 1))}
                disabled={nodeCount >= meta.maxNodes}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-bg px-3 text-xs font-medium text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Node
              </button>
              <button
                type="button"
                onClick={() => setNodeCount((c) => Math.max(meta.minNodes, c - 1))}
                disabled={nodeCount <= meta.minNodes}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-bg px-3 text-xs font-medium text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove Node
              </button>
              <button
                type="button"
                onClick={handleFailRandomLink}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sci-amber/40 bg-sci-amber-soft px-3 text-xs font-medium text-sci-amber hover:opacity-90 cursor-pointer"
              >
                <ZapOff className="h-3.5 w-3.5" aria-hidden="true" />
                Simulate Link Failure
              </button>
              <button
                type="button"
                onClick={() => {
                  setFailedEdges([]);
                  setPacketResult(null);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-bg px-3 text-xs font-medium text-fg-secondary hover:text-fg hover:border-border-strong cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restore Links
              </button>
            </div>

            {packetResult && (
              <div
                className={cn(
                  'mt-4 rounded-xl border px-4 py-3 text-xs',
                  packetResult.ok
                    ? 'border-sci-green/35 bg-sci-green-soft text-sci-green'
                    : 'border-sci-red/35 bg-sci-red-soft text-sci-red'
                )}
              >
                {packetResult.ok ? (
                  <span>
                    Packet delivered from <strong>{packetResult.from}</strong> to{' '}
                    <strong>{packetResult.to}</strong> via path:{' '}
                    <code className="font-mono">{packetResult.pathLabels.join(' → ')}</code>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    No reachable path from <strong>{packetResult.from}</strong> to{' '}
                    <strong>{packetResult.to}</strong> due to failed link(s). Restore links to
                    resume delivery.
                  </span>
                )}
              </div>
            )}
          </Surface>

          {/* Details Sidebar */}
          <Surface className="space-y-5 p-6 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Overview
              </p>
              <div className="mt-2 text-sm leading-relaxed text-fg-secondary">
                <BilingualText en={meta.descEn} kn={meta.descKn} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-border bg-surface-subtle p-3">
                <p className="text-fg-muted">Cost</p>
                <p className="mt-1 font-medium text-fg">{meta.cost}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface-subtle p-3">
                <p className="text-fg-muted">Scalability</p>
                <p className="mt-1 font-medium text-fg">{meta.scalability}</p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sci-green">
                Advantages
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-fg-secondary">
                {meta.pros.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sci-red">
                Disadvantages
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-fg-secondary">
                {meta.cons.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Real-World Applications
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary">
                {meta.applications}
              </p>
            </div>
          </Surface>
        </div>
      )}
    </Container>
  );
}
