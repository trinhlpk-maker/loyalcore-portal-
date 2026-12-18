import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const Sprint3 = defineDC("sprint-3", Logic, view, HEADS);
export default Sprint3;

/** Default props declared by the design (data-props). */
export const defaultProps = {
  "pageStatus": "approved",
  "multiCv": false
};
