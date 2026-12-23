import { useState } from 'react';
import { checkOriginality } from '@/lib/originality';

const source =
  'A database index is a data structure that improves the speed of data retrieval at the cost of extra writes and storage space.';

const OriginalityDemo = () => {
  const [text, setText] = useState(
    'An index makes lookups faster. It improves the speed of data retrieval at the cost of slower inserts.',
  );
  const { words, original } = checkOriginality(text, source);

  return (
    <div>
      <p className="font-bold">Source</p>
      <p className="mt-1 text-mute">{source}</p>
      <label htmlFor="assignment" className="mt-5 block font-bold">
        Student’s answer (edit it)
      </label>
      <textarea
        id="assignment"
        rows={3}
        maxLength={600}
        className="field mt-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-5 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-7">
        <p>
          <span className="display block text-5xl tabular-nums">
            {original === null ? '0' : original}%
          </span>
          original
        </p>
        <p className="self-center">
          {original === null
            ? 'Type an answer to check it.'
            : words.map((word, i) => (
                <span key={i}>
                  {word.copied ? (
                    <mark className="bg-gold text-ink">
                      {word.text}
                      {words[i + 1]?.copied && ' '}
                    </mark>
                  ) : (
                    word.text
                  )}
                  {!(word.copied && words[i + 1]?.copied) && ' '}
                </span>
              ))}
        </p>
      </div>
    </div>
  );
};

export default OriginalityDemo;
