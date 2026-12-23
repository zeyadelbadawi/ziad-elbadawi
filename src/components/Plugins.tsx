import { useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import ExamLockDemo from './demos/ExamLockDemo';
import OriginalityDemo from './demos/OriginalityDemo';
import GroupsDemo from './demos/GroupsDemo';
import SurveyDemo from './demos/SurveyDemo';

type Plugin = {
  id: string;
  name: string;
  does: string;
  real: string;
  stack: string;
  Demo: ComponentType;
};

const plugins: Plugin[] = [
  {
    id: 'exam-lock',
    name: 'Exam Lock',
    does: 'Keeps students inside a Tutor LMS quiz.',
    real: 'The plugin also forces fullscreen and intercepts keyboard shortcuts.',
    stack: 'PHP, JavaScript, Tutor LMS',
    Demo: ExamLockDemo,
  },
  {
    id: 'plagiarism',
    name: 'Plagiarism',
    does: 'Scores how original an assignment is while the student types.',
    real: 'The plugin also reads PDF and DOCX uploads, runs OCR on scans and searches the web through Google’s API.',
    stack: 'PHP, JavaScript, MySQL, Tesseract OCR',
    Demo: OriginalityDemo,
  },
  {
    id: 'groups',
    name: 'BuddyPress Groups',
    does: 'Gives every course its own community and lets students in when they enrol.',
    real: 'The plugin creates the BuddyPress group and bbPress forum itself, and handles WooCommerce purchases too.',
    stack: 'PHP, BuddyPress, bbPress, WooCommerce',
    Demo: GroupsDemo,
  },
  {
    id: 'survey',
    name: 'Survey Extender',
    does: 'Asks learners structured questions after they review a course.',
    real: 'The plugin stores each response twice, in comment meta and its own table, and exports to CSV.',
    stack: 'PHP, JavaScript, MySQL, shortcodes',
    Demo: SurveyDemo,
  },
];

const Plugins = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = plugins.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="plugins" className="section bg-white">
      <div className="wrap">
        <h2 className="display section-title max-w-[17ch]">Four WordPress plugins you can try here</h2>
        <p className="mt-5 max-w-[52ch] text-lg text-mute">
          I wrote these for schools running Tutor LMS. Each one below is a small working version, made
          for this page.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
          <div role="tablist" aria-label="Plugins" className="tabs" onKeyDown={onKeyDown}>
            {plugins.map((plugin, i) => (
              <button
                key={plugin.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`tab-${plugin.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${plugin.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {plugin.name}
              </button>
            ))}
          </div>

          <div>
            {plugins.map(({ Demo, ...plugin }, i) => (
              <div
                key={plugin.id}
                role="tabpanel"
                id={`panel-${plugin.id}`}
                aria-labelledby={`tab-${plugin.id}`}
                hidden={i !== active}
              >
                <p className="text-xl font-bold">{plugin.does}</p>
                <div className="demo cut mt-6">{i === active && <Demo />}</div>
                <p className="mt-6 max-w-[62ch] text-mute">
                  {plugin.real} Built with {plugin.stack}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plugins;
