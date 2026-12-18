import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const IntegrationHubV3 = defineDC("integration-hub-v3", Logic, view, HEADS);
export default IntegrationHubV3;
