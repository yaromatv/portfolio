import type { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import BackToTop from '@/components/BackToTop';
import SmoothWheelArea from '@/components/SmoothWheelArea';
import projects from '@/data/projects.json';

export const metadata: Metadata = {
  title: 'Yaroslav Matvieiev / About',
  description: 'Yaroslav Matvieiev, multidisciplinary architect and designer based in Poland',
};

const DETAIL_STYLE = 'text-gray-600 landscape:dark:text-gray-400';
const SCROLL_CONTAINER_ID = 'about-scroll';
const LINK_STYLE =
  'transition-colors hover:text-gray-600 landscape:dark:hover:text-gray-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4';

const services = [
  [
    'Architecture',
    'concept design, architectural competitions, feasibility and capacity studies, construction documentation',
  ],
  [
    'Interior design',
    'comprehensive design of residential, commercial and cultural interiors, from initial concept to on-site supervision and completion',
  ],
  [
    'Architectural visualization',
    'high-end imagery and video content for competitions, investors and marketing, combining traditional and AI-assisted workflows',
  ],
  [
    '3D modeling',
    'architectural modeling, including modeling existing buildings from point cloud data',
  ],
  [
    'Design technology & workflow optimization',
    'custom plugin development, BIM and design workflow standardization, process automation and integration of emerging technologies into architectural practice',
  ],
];

const tools = [
  ['BIM & CAD', 'Archicad, Revit, AutoCAD, Bentley MicroStation'],
  ['3D Modeling', 'SketchUp + LayOut, Rhino + Grasshopper, 3ds Max'],
  ['Rendering', 'Corona, V-Ray, D5 Render, Twinmotion, Lumion'],
  ['AI-Assisted Visual Production', 'ComfyUI, AI-assisted image and video workflows'],
  ['AI-Assisted Development', 'OpenAI Codex, Claude Code'],
  [
    'Programming & Web Technologies',
    'HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Git, GitHub',
  ],
  ['Digital Fabrication & Prototyping', '3D printing, physical prototyping'],
  ['Post-Production & Video Editing', 'Adobe Photoshop, Lightroom, Premiere Pro'],
];

const languages = [
  ['Polish', 'C2'],
  ['English', 'C1'],
  ['Ukrainian', 'C2'],
  ['Russian', 'C2'],
];

const sarpAwards = [
  {
    projectId: 'koszalin',
    competition: '#1093',
    title: 'Jamno Multimodal Transfer Hub',
    city: 'Koszalin',
  },
  {
    projectId: 'inowroclaw',
    competition: '#398',
    title: 'Energia Inowrocławia Culture & Education Center',
    city: 'Inowrocław',
  },
];

function AboutSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold">{heading}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function DatedTitle({ date, title }: { date: string; title: string }) {
  return (
    <>
      <strong>{date}</strong> / <strong>{title}</strong>
    </>
  );
}

function Entry({
  date,
  title,
  context,
  children,
}: {
  date: string;
  title: string;
  context?: string;
  children?: ReactNode;
}) {
  return (
    <div>
      <p>
        <DatedTitle date={date} title={title} />
        {context && ` / ${context}`}
      </p>
      {children && <div className={`mt-1 space-y-1.5 ${DETAIL_STYLE}`}>{children}</div>}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main lang="en" className="relative h-[calc(100dvh-2rem)] overflow-hidden">
      <div className="absolute inset-0 landscape:left-[40%]">
        <Image
          src="/images/me.jpg"
          alt="Yaroslav Matvieiev"
          fill
          preload
          sizes="(orientation: landscape) 60vw, 100vw"
          className="object-cover object-right portrait:object-[right_-43vw_top_50%]"
        />
      </div>

      <SmoothWheelArea
        id={SCROLL_CONTAINER_ID}
        className="no-scrollbar landscape:bg-background absolute inset-y-0 left-0 w-full overflow-y-auto overscroll-contain bg-white/75 text-left portrait:text-neutral-900 landscape:w-[40%]"
      >
        <div className="flex min-h-full flex-col justify-center gap-3 px-[clamp(1.25rem,4vw,4rem)] pt-16">
          <div className="space-y-10 wrap-break-word landscape:-mt-8">
            <section>
              <h1 className="text-xl font-bold">ABOUT</h1>
              <div className="mt-4 space-y-2.5">
                <p>
                  I’m Yaroslav Matvieiev, a{' '}
                  <strong>multidisciplinary architect and designer</strong> based in Poland, working
                  at the intersection of architecture, design and technology.
                </p>
                <p>
                  Educated in Kraków, Amsterdam and the Basque Country, I have contributed to
                  architectural and interior projects across Poland, Italy and the Netherlands.
                </p>
                <p>
                  For four years, I led architectural visualization at MWM Architekci, where I twice
                  rebuilt the studio’s visualization workflow and introduced AI-assisted production
                  methods.
                </p>
                <p>
                  With a background in computer science, I’m particularly interested in emerging
                  technologies, process optimization and developing custom tools that make design
                  and creative workflows more efficient.
                </p>
                <p>
                  Beyond architecture, my interests extend to industrial design, furniture and
                  lighting design, with a hands-on approach to prototyping and digital fabrication.
                </p>
              </div>
            </section>

            <AboutSection heading="WHAT I DO">
              <ul className="space-y-2.5" role="list">
                {services.map(([name, description]) => (
                  <li key={name}>
                    <strong>{name}</strong> / {description}
                  </li>
                ))}
              </ul>
            </AboutSection>

            <AboutSection heading="EXPERIENCE">
              <div className="space-y-4">
                <Entry
                  date="2019 – present"
                  title="Architect & Interior Designer"
                  context="Independent practice"
                >
                  <p>
                    Architecture, interior design, custom furniture and lighting design, including
                    product development, physical prototyping and digital fabrication.
                  </p>
                  <p>
                    Development of custom digital tools for architectural workflows, including a
                    SketchUp plugin.
                  </p>
                </Entry>

                <Entry
                  date="2022 – 2026"
                  title="Architect, 3D Generalist & Lead Visualizer"
                  context="MWM Architekci, Rzeszów"
                >
                  <p>
                    Led architectural visualization across residential, commercial, public and
                    cultural projects.
                  </p>
                  <p>
                    Rebuilt the studio’s visualization workflow twice, first by transitioning
                    between rendering engines and later by introducing AI-driven production methods.
                  </p>
                  <p>
                    Standardized 3D modeling and documentation workflows in SketchUp and LayOut
                    within the interior design department, improving collaboration with the
                    architectural design department.
                  </p>
                  <p>
                    Trained team members in efficient 3D modeling techniques and plugin-assisted
                    workflows.
                  </p>
                  <p>
                    Contributed to architectural concepts, interior design and architectural
                    competitions.
                  </p>
                </Entry>

                <Entry
                  date="2022"
                  title="Architect, Project & Construction Manager"
                  context="Private client, Rotterdam"
                >
                  <p>
                    Developed a bespoke apartment design from initial concept through detailed
                    construction documentation, incorporating custom mechanical solutions,
                    including a ceiling-retractable bed and a floor-integrated retractable table.
                  </p>
                  <p>
                    Managed on-site construction works, coordinated contractors, oversaw material
                    procurement and project finances.
                  </p>
                </Entry>

                <Entry date="2021" title="Junior Architect" context="OP Architekten, Kraków" />
                <Entry
                  date="2020"
                  title="3D Visualization Artist & Junior Architect"
                  context="ATELIER9, Ciabaudo, Italy"
                />
              </div>
            </AboutSection>

            <AboutSection heading="AWARDS & RECOGNITION">
              <div className="space-y-4">
                <div>
                  <ul className="space-y-2.5" role="list">
                    {sarpAwards.map(({ projectId, competition, title, city }) => {
                      const url = projects
                        .find((project) => project.id === projectId)
                        ?.awards.find((award) =>
                          award.label.includes(`Competition ${competition} `)
                        )?.url;
                      const label = (
                        <span>
                          <DatedTitle date="2026" title="Honorable Mention" />, SARP Competition{' '}
                          {competition}, <em>{title}</em>,{' '}
                          <span className="whitespace-nowrap">
                            {city}
                            {url && (
                              <span
                                aria-hidden="true"
                                className={`ms-1.5 inline-block text-sm ${DETAIL_STYLE}`}
                              >
                                ↗
                              </span>
                            )}
                          </span>
                        </span>
                      );

                      return (
                        <li key={projectId}>
                          {url ? (
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-describedby="sarp-team-credit"
                              className={`block hover:underline focus-visible:underline ${LINK_STYLE}`}
                            >
                              {label}
                            </a>
                          ) : (
                            label
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <p id="sarp-team-credit" className={`mt-1 ${DETAIL_STYLE}`}>
                    Both entries were developed with the MWM Architekci team
                  </p>
                </div>

                <div>
                  <p>
                    <DatedTitle date="2024" title="2nd Place" />, NASA International Space Apps
                    Challenge, Stalowa Wola, Poland
                  </p>
                  <p className={`mt-1 ${DETAIL_STYLE}`}>
                    Originated the project concept, collaborated with the team on its development
                    and produced the final video presentation
                  </p>
                </div>
              </div>
            </AboutSection>

            <AboutSection heading="EDUCATION">
              <div className="space-y-4">
                <div>
                  <Entry date="2016 – 2021" title="Cracow University of Technology">
                    <p>MSc Eng. / Architecture and Urban Planning</p>
                  </Entry>
                  <div className="mt-2.5 space-y-2.5 ps-4">
                    <Entry date="2020 – 2021" title="University of the Basque Country">
                      <p>Higher Technical School of Architecture / Erasmus+</p>
                    </Entry>
                    <Entry date="2019" title="Amsterdam University of Applied Sciences">
                      <p>Academy of Architecture / Erasmus+</p>
                    </Entry>
                  </div>
                </div>

                <Entry date="2013 – 2016" title="Cracow University of Technology">
                  <p>Computer Science studies</p>
                  <p>Faculty of Electrical and Computer Engineering</p>
                  <p>Faculty of Physics, Mathematics and Computer Science</p>
                </Entry>

                <Entry date="2012 – 2013" title="Taras Shevchenko National University of Kyiv">
                  <p>Applied Mathematics and Computer Science studies</p>
                  <p>Faculty of Cybernetics</p>
                </Entry>

                <Entry date="2023 – 2024" title="GoIT">
                  <p>Full-Stack Developer Program (MERN)</p>
                </Entry>
              </div>
            </AboutSection>

            <AboutSection heading="TOOLS & TECHNOLOGIES">
              <ul className="space-y-2.5" role="list">
                {tools.map(([name, description]) => (
                  <li key={name}>
                    <strong>{name}:</strong> {description}
                  </li>
                ))}
              </ul>
            </AboutSection>

            <AboutSection heading="LANGUAGES">
              <ul className="space-y-2.5" role="list">
                {languages.map(([language, level]) => (
                  <li key={language}>
                    <strong>{language}</strong> / {level}
                  </li>
                ))}
              </ul>
            </AboutSection>

            <AboutSection heading="CONTACT">
              <div className="space-y-2.5">
                <p>
                  Open to new professional opportunities, freelance projects and international
                  collaborations — on-site or remote.
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:yaromatv@gmail.com" className={LINK_STYLE}>
                    yaromatv@gmail.com
                  </a>
                </p>
                <p>
                  <strong>LinkedIn:</strong>{' '}
                  <a
                    href="https://www.linkedin.com/in/yaroslavmatvieiev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_STYLE}
                  >
                    linkedin.com/in/yaroslavmatvieiev
                  </a>
                </p>
              </div>
            </AboutSection>
          </div>
          <BackToTop scrollContainerId={SCROLL_CONTAINER_ID} />
        </div>
      </SmoothWheelArea>
    </main>
  );
}
