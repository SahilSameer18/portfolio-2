import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";
import { Education } from "./Education";
export function About() {
  const { personal } = portfolioData;
  return (
    <section
      id="about"
      className="signature chapter about-chapter"
      data-theme="light"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <span className="eyebrow">About</span>
      <div className="about-spread">
        <h2 id="about-title" data-motion="heading">
          Thoughtful systems.
          <br />
          <em>Human purpose.</em>
        </h2>
        <figure data-motion="media" data-reveal="portrait-wipe">
          <div className="portrait-depth-frame">
          <div className="media-depth" data-media-depth="about">
          <Image
            src={personal.aboutPhoto}
            alt="Sahil Sameer, outdoors"
            sizes="(max-width: 899px) 100vw, 48vw"
            placeholder="blur"
          />
          </div>
          </div>
          <figcaption>Sahil Sameer · Software engineer</figcaption>
        </figure>
        <div className="about-narrative">
          {personal.aboutParagraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a
            className="editorial-link"
            href={personal.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read my résumé ↗<span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
      <Education />
    </section>
  );
}
