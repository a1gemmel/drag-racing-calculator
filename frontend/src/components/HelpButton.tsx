import { useMemo, useRef } from "react";
import { HELP } from "../buildInfo";
import { renderHelp } from "../markdown";

/** The (?) button in the top bar and its modal: HELP.md rendered, FAQ answers collapsed. */
export function HelpButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useMemo(() => renderHelp(HELP), []);
  return (
    <>
      <button type="button" className="help-button" aria-label="Help" title="Help" onClick={() => dialog.current?.showModal()}>
        ?
      </button>
      <dialog
        ref={dialog}
        className="changelog-dialog"
        aria-label="Help"
        // Clicking the backdrop (the dialog element itself, outside its content) closes it.
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="changelog-content">
          <header className="changelog-header">
            <h2>Help</h2>
            <button type="button" className="icon-button" aria-label="Close help" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </header>
          <div className="changelog-body help-body">{body}</div>
        </div>
      </dialog>
    </>
  );
}
