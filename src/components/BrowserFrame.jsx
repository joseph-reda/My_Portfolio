import { Lock } from "./icons.jsx";

// A quiet browser window around a real capture of the project.
export function BrowserFrame({ url, children, className = "" }) {
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-bar">
        <span className="frame-url">
          <Lock />
          <span className="mono">{url}</span>
        </span>
      </div>
      <div className="frame-view">{children}</div>
    </figure>
  );
}
