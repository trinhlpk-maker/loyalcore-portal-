import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const CustomerValueV3 = defineDC("customer-value-v3", Logic, view, HEADS);
export default CustomerValueV3;
