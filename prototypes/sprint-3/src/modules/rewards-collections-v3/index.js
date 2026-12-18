import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const RewardsCollectionsV3 = defineDC("rewards-collections-v3", Logic, view, HEADS);
export default RewardsCollectionsV3;

/** Default props declared by the design (data-props). */
export const defaultProps = {
  "metricStyle": "bento",
  "s3": false,
  "multiCv": false
};
