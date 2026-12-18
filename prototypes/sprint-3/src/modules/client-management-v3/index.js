import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const ClientManagementV3 = defineDC("client-management-v3", Logic, view, HEADS);
export default ClientManagementV3;
