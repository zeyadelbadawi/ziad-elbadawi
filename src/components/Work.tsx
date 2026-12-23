import FilePipeline from './FilePipeline';
import { projects, type Project } from '@/data/site';

const Shot = ({ project, sizes, plain }: { project: Project; sizes: string; plain?: boolean }) => (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className={plain ? 'shot' : 'shot cut'}
    aria-label={`Open ${project.title}`}
  >
    <img
      src={project.image.small}
      srcSet={`${project.image.small} 800w, ${project.image.large} 1600w`}
      sizes={sizes}
      width="1600"
      height="1000"
      loading="lazy"
      decoding="async"
      alt={project.image.alt}
    />
  </a>
);

const Facts = ({ project }: { project: Project }) => (
  <div>
    <h3 className="display text-3xl md:text-4xl">{project.title}</h3>
    <p className="mt-3 font-semibold">
      {project.kind}, {project.year}
    </p>
    <p className="mt-4 max-w-[56ch] text-mute">{project.summary}</p>
    {project.built.length > 0 && (
      <ul className="slash-list mt-5 max-w-[56ch]">
        {project.built.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
    <p className="mt-5 text-mute">Built with {project.stack}.</p>
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6">
      Open the live site
    </a>
  </div>
);

const Work = () => (
  <section id="projects" className="section bg-white">
    <div className="wrap">
      <h2 className="display section-title max-w-[12ch]">Five systems I’ve built</h2>

      <article className="mt-14 grid items-end gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-14">
        <div className="cut bg-gold pl-5 pt-8 sm:pl-12 sm:pt-16">
          <Shot project={projects.portal} sizes="(min-width: 1024px) 58vw, 88vw" plain />
        </div>
        <Facts project={projects.portal} />
      </article>

      <div className="mt-24 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-32">
        {[projects.arabsec, projects.holding].map((project) => (
          <article key={project.id} className="flex flex-col gap-7">
            <Shot project={project} sizes="(min-width: 768px) 45vw, 92vw" />
            <Facts project={project} />
          </article>
        ))}
      </div>

      <article className="mt-24 grid items-center gap-8 lg:mt-32 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div className="order-last lg:order-first">
          <Facts project={projects.distribution} />
        </div>
        <Shot project={projects.distribution} sizes="(min-width: 1024px) 56vw, 92vw" />
      </article>
    </div>

    <FilePipeline />
  </section>
);

export default Work;
