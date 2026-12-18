import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const OfferCreateV3 = defineDC("offer-create-v3", Logic, view, HEADS);
export default OfferCreateV3;
