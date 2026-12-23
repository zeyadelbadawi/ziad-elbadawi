import { useState, type FormEvent } from 'react';

const initial = ['The lessons were clear', 'The pace suited me'];
const scale = [1, 2, 3, 4, 5];

const SurveyDemo = () => {
  const [questions, setQuestions] = useState(initial);
  const [draft, setDraft] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string | null>(null);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const question = draft.trim();
    if (!question || questions.includes(question)) return;
    setQuestions([...questions, question]);
    setDraft('');
    setResult(null);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const missing = questions.filter((q) => !answers[q]).length;
    if (missing) {
      setResult(`${missing} required ${missing === 1 ? 'question needs' : 'questions need'} an answer.`);
      return;
    }
    const average = questions.reduce((sum, q) => sum + answers[q], 0) / questions.length;
    setResult(`Saved. This learner scored the course ${average.toFixed(1)} out of 5.`);
  };

  return (
    <div>
      <form onSubmit={add} className="flex flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1 basis-56 font-bold">
          Add a question, as the admin
          <input
            className="field mt-2 font-normal"
            value={draft}
            maxLength={60}
            placeholder="I would recommend this course"
            onChange={(e) => setDraft(e.target.value)}
          />
        </label>
        <button type="submit" className="btn btn-line" disabled={questions.length >= 4}>
          Add
        </button>
      </form>

      <form onSubmit={submit} className="mt-7">
        <p className="font-bold">Answer it, as the learner (1 is disagree, 5 is agree)</p>
        {questions.map((question) => (
          <fieldset key={question} className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <legend className="float-left min-w-0 break-words">{question}</legend>
            <div className="flex gap-1.5">
              {scale.map((n) => (
                <label key={n} className="rate">
                  <input
                    type="radio"
                    name={question}
                    value={n}
                    checked={answers[question] === n}
                    onChange={() => {
                      setAnswers({ ...answers, [question]: n });
                      setResult(null);
                    }}
                  />
                  <span>{n}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-ink">
            Send survey
          </button>
          <p role="status">{result}</p>
        </div>
      </form>
    </div>
  );
};

export default SurveyDemo;
