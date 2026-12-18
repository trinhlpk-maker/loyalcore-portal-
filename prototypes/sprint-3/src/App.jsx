import Sprint3, { defaultProps } from './modules/sprint-3/index.js';
import { Toaster } from './components/ui/sonner';

// Sprint 3 hub: login → glass shell with the 12 Sprint 3 modules (see src/modules/*).
export default function App() {
  return (
    <>
      <Sprint3 {...defaultProps} />
      <Toaster position="top-right" />
    </>
  );
}
