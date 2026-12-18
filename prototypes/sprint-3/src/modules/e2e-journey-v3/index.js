import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const E2eJourneyV3 = defineDC("e2e-journey-v3", Logic, view, HEADS);
export default E2eJourneyV3;
