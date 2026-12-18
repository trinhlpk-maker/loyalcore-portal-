import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const PlansCatalogV3 = defineDC("plans-catalog-v3", Logic, view, HEADS);
export default PlansCatalogV3;
