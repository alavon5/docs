export const LearnDevice = () => {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);
  return (
    <div className="al-device not-prose" role="group" aria-label="Choose your browser">
      <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M12 17v4m-4 0h8" /></svg>
        Desktop
      </button>
      <button type="button" className="al-phone" aria-pressed={mobile} onClick={() => setMobile(true)}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M11.5 18h1" /></svg>
        Mobile
      </button>
    </div>
  );
};

export const LearnTask = () => {
  const [choice, choose] = useState("launch");
  return (
    <div className="al-tasks not-prose" role="group" aria-label="Choose an example">
      {[
        ["launch", "Plan a launch"],
        ["email", "Write an email"],
        ["decision", "Compare options"],
      ].map(([id, label]) => (
        <button key={id} type="button" data-task={id} aria-pressed={choice === id} onClick={() => choose(id)}>
          {label}
        </button>
      ))}
    </div>
  );
};

export const LearnExample = ({ task, followUp, children }) => {
  const text = useRef(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text.current.innerText.trim());
      setMessage("Copied");
    } catch {
      setMessage("Select the text and copy it manually.");
    }
  };
  return (
    <div className="al-example not-prose" data-example={task}>
      <div ref={text}>{children}</div>
      <div className="al-actions">
        <button type="button" onClick={copy}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2" /></svg>
          {message === "Copied" ? "Copied" : "Copy"}
        </button>
        {!followUp && (
          <a href={`https://aiden.intel.bosscart.io/?example=${task}`} onClick={copy} target="_blank" rel="noopener noreferrer">
            Copy &amp; open AiDen
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13" /></svg>
          </a>
        )}
      </div>
      <span className={message === "Copied" ? "sr-only" : "al-error"} role="status">{message}</span>
    </div>
  );
};
