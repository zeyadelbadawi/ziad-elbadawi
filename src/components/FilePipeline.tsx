import { useEffect, useState } from 'react';

const files = {
  'report.pdf': 'PDF parser pulls the text out',
  'scan.png': 'OCR reads the text from the image',
};
type FileName = keyof typeof files;

const steps = (file: FileName) => [
  ['Upload', `${file} is dropped on a Next.js page`],
  ['Queue', 'NestJS puts a job on Bull, backed by Redis'],
  ['Read', files[file]],
  ['Store', 'Prisma writes the result to PostgreSQL'],
  ['Show', 'The analysis appears, no refresh needed'],
];

const STEP_MS = 900;

const FilePipeline = () => {
  const [file, setFile] = useState<FileName>('report.pdf');
  /** -1 is idle; steps().length is finished. */
  const [step, setStep] = useState(-1);
  const list = steps(file);
  const running = step >= 0 && step < list.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, step]);

  const progress = Math.max(0, step) / list.length;

  return (
    <article className="mt-24 bg-ink py-16 text-white lg:mt-32 lg:py-24">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14">
          <div>
            <h3 className="display text-3xl md:text-5xl">File Upload &amp; Analysis System</h3>
            <p className="mt-3 font-semibold">Document processing, 2024</p>
            <p className="mt-4 max-w-[56ch] text-white/75">
              Reading a long PDF takes time, so the work happens in a queue while a WebSocket keeps
              the browser up to date. The system is private; send a file through this simulation of it
              instead.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {(Object.keys(files) as FileName[]).map((name) => (
              <button
                key={name}
                type="button"
                className="btn btn-gold"
                disabled={running}
                onClick={() => {
                  setFile(name);
                  setStep(0);
                }}
              >
                Send {name}
              </button>
            ))}
          </div>
        </div>

        <ol className="pipe mt-12">
          {list.map(([name, desc], i) => (
            <li key={name} data-state={step > i ? 'done' : step === i ? 'now' : 'wait'}>
              <strong>{name}</strong>
              <span>{desc}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex items-center gap-4">
          <div className="h-2 flex-1 bg-white/15">
            <div
              className="h-full origin-left bg-gold transition-transform duration-700"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <p className="min-w-[13ch] text-right tabular-nums" role="status">
            {step < 0 ? 'Waiting for a file' : running ? `${Math.round(progress * 100)}%` : 'Done'}
          </p>
        </div>
      </div>
    </article>
  );
};

export default FilePipeline;
