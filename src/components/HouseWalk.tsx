import { useState, type CSSProperties } from 'react';

const files = import.meta.glob<string>('../assets/rooms/*', { eager: true, query: '?url', import: 'default' });
const photo = (id: string, width: number) => files[`../assets/rooms/${id}-${width}.webp`];

const rooms = [
  { id: 'gate', name: 'Gate', sells: 'Outdoor cameras and a video intercom.', alt: 'The house at dusk, seen through its open gate' },
  { id: 'door', name: 'Door', sells: 'A smart lock that opens to a code.', alt: 'The front door opening onto a lit hallway' },
  { id: 'hall', name: 'Hall', sells: 'A wall panel, a voice assistant and an indoor camera.', alt: 'The hallway, with a control panel on the wall' },
  { id: 'power', name: 'Power', sells: 'A UPS that keeps the network and the cameras running.', alt: 'A room with an open network cabinet and a UPS beside it' },
  { id: 'cinema', name: 'Cinema', sells: 'A projection screen, speakers and a subwoofer.', alt: 'A home cinema behind a glass door' },
];

type Room = (typeof rooms)[number];

const Photo = ({ room, alt }: { room: Room; alt: string }) => (
  <img
    src={photo(room.id, 720)}
    srcSet={`${photo(room.id, 720)} 720w, ${photo(room.id, 1200)} 1200w`}
    sizes="(min-width: 1024px) 40vw, 80vw"
    width="1200"
    height="750"
    alt={alt}
  />
);

/** The rooms of the One Place home page, one behind the other. Picking a room walks up to it. */
const HouseWalk = () => {
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState<number | null>(null);

  const go = (to: number) => {
    if (to === at) return;
    setLeft(to > at ? at : null);
    setAt(to);
  };

  return (
    <figure className="walk">
      <div className="walk-stage">
        {rooms.map((room, i) => {
          const depth = (i - at + rooms.length) % rooms.length;
          const passed = i < at;
          return (
            // The key changes when a room is passed, so it fades in at the back instead of sliding there.
            <div
              key={`${room.id}-${passed}`}
              className="walk-room"
              data-passed={passed || undefined}
              style={{ '--k': depth, zIndex: rooms.length - depth } as CSSProperties}
              onClick={() => go(i)}
              aria-hidden={i !== at}
            >
              <Photo room={room} alt={room.alt} />
            </div>
          );
        })}
        {left !== null && (
          <div key={`${left}-${at}`} className="walk-room walk-leaving" style={{ '--k': 0, zIndex: 9 } as CSSProperties} aria-hidden="true">
            <Photo room={rooms[left]} alt="" />
          </div>
        )}
      </div>

      <figcaption>
        <div className="walk-tabs" role="group" aria-label="Rooms in the One Place house">
          {rooms.map((room, i) => (
            <button key={room.id} type="button" aria-pressed={i === at} onClick={() => go(i)}>
              {room.name}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-[3.1em] sm:min-h-0" aria-live="polite">
          {rooms[at].sells}
        </p>
      </figcaption>
    </figure>
  );
};

export default HouseWalk;
