import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const BudgetAccountsV3 = defineDC("budget-accounts-v3", Logic, view, HEADS);
export default BudgetAccountsV3;
