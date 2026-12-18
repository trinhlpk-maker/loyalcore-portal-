import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const MerchantsV3 = defineDC("merchants-v3", Logic, view, HEADS);
export default MerchantsV3;

/** Default props declared by the design (data-props). */
export const defaultProps = {
  "metricStyle": "card",
  "merchantHeader": "notch"
};
