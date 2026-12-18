import { defineDC } from '../../runtime/dc.jsx';
import Logic from './logic.js';
import view, { HEADS } from './view.jsx';

const LoginV3 = defineDC("login-v3", Logic, view, HEADS);
export default LoginV3;
