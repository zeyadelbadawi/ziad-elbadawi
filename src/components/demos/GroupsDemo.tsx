import { useState } from 'react';

const courses = ['Digital marketing', 'Project management', 'Data analysis'];

const GroupsDemo = () => {
  const [enrolled, setEnrolled] = useState<string[]>([courses[0]]);
  const toggle = (course: string) =>
    setEnrolled((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course],
    );

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <fieldset>
        <legend className="font-bold">Enrol a student</legend>
        <div className="mt-3 flex flex-col gap-3">
          {courses.map((course) => (
            <label key={course} className="flex cursor-pointer items-center gap-3 text-lg">
              <input
                type="checkbox"
                className="check"
                checked={enrolled.includes(course)}
                onChange={() => toggle(course)}
              />
              {course}
            </label>
          ))}
        </div>
      </fieldset>
      <div role="status">
        <p className="font-bold">What the student can see</p>
        {enrolled.length === 0 ? (
          <p className="mt-3 text-mute">Nothing. Groups stay hidden until enrolment.</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {courses
              .filter((course) => enrolled.includes(course))
              .map((course) => (
                <li key={course} className="bg-gold px-4 py-3">
                  <strong className="block">{course} group</strong>
                  Joined, with its own forum
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default GroupsDemo;
