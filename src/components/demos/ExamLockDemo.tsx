import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from 'react';

const LIMIT = 3;

/** Small working version of the exam lock: real browser events, no fullscreen. */
const ExamLockDemo = () => {
  const [state, setState] = useState<'idle' | 'running' | 'submitted'>('idle');
  const [log, setLog] = useState<string[]>([]);
  const lastAway = useRef(0);

  const flag = useCallback((what: string) => setLog((prev) => [...prev, what].slice(0, LIMIT)), []);

  useEffect(() => {
    if (state !== 'running') return;
    // Switching tabs fires both events; count it once.
    const away = () => {
      if (Date.now() - lastAway.current < 1000) return;
      lastAway.current = Date.now();
      flag('Left the exam window');
    };
    const onVisibility = () => document.hidden && away();
    window.addEventListener('blur', away);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('blur', away);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [state, flag]);

  useEffect(() => {
    if (log.length >= LIMIT) setState('submitted');
  }, [log]);

  const running = state === 'running';
  const block = (what: string) => (e: SyntheticEvent) => {
    if (!running) return;
    e.preventDefault();
    flag(what);
  };

  if (state === 'idle') {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-5">
        <p className="max-w-[40ch] text-lg">
          Start the exam, then try to cheat. Copy the question, paste an answer, right-click, or
          switch to another tab. The third attempt submits it for you.
        </p>
        <button type="button" className="btn btn-ink" onClick={() => setState('running')}>
          Start the exam
        </button>
      </div>
    );
  }

  return (
    <div
      onCopy={block('Tried to copy')}
      onCut={block('Tried to cut')}
      onPaste={block('Tried to paste')}
      onContextMenu={block('Opened the right-click menu')}
    >
      <label htmlFor="exam-answer" className="text-lg font-bold">
        Explain why passwords should be hashed and not encrypted.
      </label>
      <textarea
        id="exam-answer"
        rows={4}
        className="field mt-3"
        placeholder="Type your answer"
        readOnly={!running}
      />
      <div role="status" className="mt-4">
        <p className="font-bold">
          {state === 'submitted'
            ? 'Exam submitted automatically'
            : `${log.length} of ${LIMIT} violations`}
        </p>
        <ol className="mt-2 list-decimal pl-5 text-alarm">
          {log.map((entry, i) => (
            <li key={i}>{entry}</li>
          ))}
        </ol>
      </div>
      {state === 'submitted' && (
        <button
          type="button"
          className="btn btn-line mt-5"
          onClick={() => {
            setLog([]);
            setState('running');
          }}
        >
          Take it again
        </button>
      )}
    </div>
  );
};

export default ExamLockDemo;
