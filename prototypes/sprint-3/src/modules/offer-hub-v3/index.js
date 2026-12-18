import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const OfferHubV3 = defineDC("offer-hub-v3", Logic, view, HEADS);
export default OfferHubV3;

/** Default props declared by the design (data-props). */
export const defaultProps = {
  "createFlow": "steps"
};
