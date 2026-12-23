import { useState, type CSSProperties, type ReactNode } from 'react';
import { portalImage } from '@/data/site';

/* Line drawings for the layers under the screen. All share a 400 x 250 plane. */
const cells = (on: string) =>
  on.split('/').flatMap((row, y) =>
    [...row].map((c, x) => (
      <rect
        key={`${x}-${y}`}
        x={128 + x * 50}
        y={62 + y * 58}
        width="38"
        height="40"
        fill={c === '1' ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="3"
      />
    )),
  );

const Access = () => (
  <>
    {[0, 1, 2].map((y) => (
      <g key={y}>
        <circle cx="54" cy={74 + y * 58} r="11" fill="currentColor" />
        <path d={`M34 ${102 + y * 58}a20 16 0 0 1 40 0z`} fill="currentColor" />
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((x) => (
      <path key={x} d={`M${130 + x * 50} 40h34`} stroke="currentColor" strokeWidth="6" />
    ))}
    {cells('11111/11010/00101')}
  </>
);

const Api = () => (
  <g fill="none" stroke="currentColor" strokeWidth="4">
    {[45, 98, 152, 205].map((y) => (
      <path key={y} d={`M56 ${y}H130L170 125H230L270 ${250 - y}H344`} />
    ))}
    {[45, 98, 152, 205].map((y) => (
      <g key={y} fill="currentColor">
        <rect x="30" y={y - 12} width="26" height="24" />
        <circle cx="356" cy={y} r="12" />
      </g>
    ))}
    <rect x="168" y="91" width="64" height="68" fill="currentColor" />
  </g>
);

const Documents = () => (
  <g fill="none" stroke="currentColor" strokeWidth="4">
    {[36, 152, 268].map((x, i) => (
      <g key={x}>
        <path d={`M${x} 45h66l30 30v130h-96z`} fill={i === 2 ? 'currentColor' : 'none'} />
        <path
          d={`M${x + 18} 100h60M${x + 18} 124h60M${x + 18} 148h60M${x + 18} 172h36`}
          stroke={i === 2 ? '#fff' : 'currentColor'}
        />
      </g>
    ))}
  </g>
);

const Data = () => (
  <g fill="currentColor">
    {[0, 1, 2, 3, 4, 5].map((y) => (
      <g key={y}>
        <rect x="32" y={34 + y * 32} width="22" height="18" />
        {[70, 160, 262].map((x, i) => (
          <rect key={x} x={x} y={34 + y * 32} width={[74, 86, 106][(i + y) % 3]} height="18" opacity={y === 2 ? 1 : 0.42} />
        ))}
      </g>
    ))}
  </g>
);

const layers: { name: string; desc: string; tone: string; art: ReactNode }[] = [
  { name: 'Screens', desc: 'Next.js, with a view for each role', tone: 'slab-screen', art: null },
  { name: 'Access', desc: 'JWT sign-in, role permissions, audit log', tone: 'slab-white', art: <Access /> },
  { name: 'API and live updates', desc: 'Express and Socket.io, from bookings to payments', tone: 'slab-ink', art: <Api /> },
  { name: 'Documents', desc: 'DOCX read, edited in the browser, printed to PDF', tone: 'slab-white', art: <Documents /> },
  { name: 'Data and hosting', desc: 'MongoDB, in Docker on a VPS', tone: 'slab-ink', art: <Data /> },
];

const SystemStack = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <figure
      className="stack"
      data-active={active !== null || undefined}
      onPointerLeave={() => setActive(null)}
    >
      <div className="stack-stage" aria-hidden="true">
        <div className="stack-world">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className={`slab ${layer.tone}`}
              data-on={active === i || undefined}
              style={{ '--i': i } as CSSProperties}
              onPointerEnter={() => setActive(i)}
            >
              <div className="slab-face">
                {i === 0 ? (
                  <img src={portalImage.small} alt="" width="800" height="500" />
                ) : (
                  <svg viewBox="0 0 400 250">{layer.art}</svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="sr-only">
        The layers of the RAWC rehabilitation centre portal, from screen to server
      </figcaption>
      <ol className="stack-labels">
        {layers.map((layer, i) => (
          <li key={layer.name} style={{ '--i': i } as CSSProperties} data-on={active === i || undefined}>
            <button
              type="button"
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
            >
              <strong>{layer.name}</strong>
              <span>{layer.desc}</span>
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
};

export default SystemStack;
