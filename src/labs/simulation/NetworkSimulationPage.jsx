import { useEffect } from 'react';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { useProgressStore } from '../../store/useProgressStore';
import { MiniSimulator } from './MiniSimulator';

export function NetworkSimulationPage() {
  const recordLabVisit = useProgressStore((state) => state.recordLabVisit);

  useEffect(() => {
    recordLabVisit('network-simulation', 'Exploring Packet Journey Simulator');
  }, [recordLabVisit]);

  return (
    <Container size="wide" className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/home' },
          { label: 'Laboratories', to: '/labs' },
          { label: 'Network Simulation' },
        ]}
        className="mb-7"
      />

      <SectionHeader
        eyebrow="Laboratory 09 · Simulation Center"
        title="Interactive Packet Journey Simulator"
        description="Trace simplified computer-to-computer communication across a switch, router, and server. Choose a scenario, step through each hop, and observe how forwarding and failures behave."
      />

      <div className="mt-8">
        <MiniSimulator />
      </div>
    </Container>
  );
}
