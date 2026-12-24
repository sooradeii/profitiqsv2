import { renderToString } from "react-dom/server";
import App, { route, allPaths } from "./App.jsx";
export { route, allPaths };
export const html = (path, sheets) => { const r = route(path); return { r, body: renderToString(<App r={r} sheets={sheets} />) }; };
