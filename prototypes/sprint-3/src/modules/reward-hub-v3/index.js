import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const RewardHubV3 = defineDC("reward-hub-v3", Logic, view, HEADS);
export default RewardHubV3;

/** Default props declared by the design (data-props). */
export const defaultProps = {
  "startTab": "pool",
  "mode": "business",
  "dark": false
};
