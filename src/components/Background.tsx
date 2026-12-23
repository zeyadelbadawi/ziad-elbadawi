import { degrees, roles, skills } from '@/data/site';

const Background = () => (
  <section id="experience" className="section bg-ink text-white">
    <div className="wrap">
      <h2 className="display section-title">Experience</h2>

      <ol className="mt-12">
        {roles.map((job) => (
          <li key={job.company} className="grid gap-x-14 gap-y-4 border-t border-white/25 py-9 lg:grid-cols-[1fr_1.7fr]">
            <div>
              <h3 className="text-2xl font-bold leading-tight">{job.company}</h3>
              <p className="mt-2 text-white/75">
                {job.role}
                <br />
                {job.period}, {job.place}
              </p>
            </div>
            <ul className="slash-list text-lg">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <div>
          <h2 className="display text-3xl md:text-4xl">Two degrees</h2>
          {degrees.map((d) => (
            <div key={d.school} className="mt-7">
              <h3 className="text-xl font-bold">{d.school}</h3>
              <p className="mt-1">{d.degree}</p>
              <p className="mt-1 text-white/75">{d.detail}</p>
              {d.verify && (
                <a
                  href={d.verify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block py-1 font-semibold text-gold underline underline-offset-4 hover:no-underline"
                >
                  Verify this degree
                </a>
              )}
            </div>
          ))}
        </div>

        <div>
          <h2 className="display text-3xl md:text-4xl">What I work with</h2>
          <dl className="mt-7">
            {skills.map(([area, items]) => (
              <div key={area} className="grid gap-x-6 border-t border-white/25 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">{area}</dt>
                <dd className="text-white/75">{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default Background;
