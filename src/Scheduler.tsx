type SchedulerProps = {
    /**
     * The booking page to embed, e.g. a Google Calendar appointment
     * schedule's `?gv=true` embed URL. Which hosts are acceptable is the
     * consumer's call (216-mono's Puck field only accepts Google Calendar
     * appointment schedules), so this component takes the URL as given.
     */
    src: string;
    /**
     * The iframe's accessible name (WCAG 4.1.2). Required: an untitled frame
     * is announced as just "frame", with nothing to say what's inside.
     */
    title: string;
    heading?: string;
    /** Heading level of `heading`; h2 under a page title, h3 inside a section. */
    headingLevel?: 'h2' | 'h3';
    copy?: string;
    /**
     * The link shown under the frame, to the same page in its own tab. The
     * third-party booking UI is outside our control (its keyboard and
     * screen-reader support, its behaviour inside a frame, privacy blockers
     * that strip it), so the full-page version is always one click away.
     */
    fallbackLabel?: string;
    /** The section's id, so a button elsewhere on the page can link to `#id`. */
    id?: string;
    /** Frame height in px. Google's booking page needs ~600px to show a week without scrolling. */
    height?: number;
};

/**
 * An embedded third-party booking page (a calendar scheduler) with a heading,
 * an optional lead-in and an always-visible link to open it in a new tab.
 *
 * Loads lazily: the frame pulls in a few hundred KB of third-party script,
 * and it usually sits at the bottom of a landing page.
 */
export function Scheduler({
    src,
    title,
    heading,
    headingLevel = 'h2',
    copy,
    fallbackLabel = "Open the booking page",
    height = 640,
    id,
}: Readonly<SchedulerProps>) {
    const Heading = headingLevel;
    return (
        <section className="scheduler" id={id}>
            {heading && <Heading className="scheduler-heading">{heading}</Heading>}
            {copy && <p className="scheduler-copy">{copy}</p>}
            <iframe
                className="scheduler-frame"
                src={src}
                title={title}
                height={height}
                loading="lazy"
            />
            <p className="scheduler-fallback">
                <a href={src} target="_blank" rel="noopener noreferrer">
                    {`${fallbackLabel} (opens in a new tab)`}
                </a>
            </p>
        </section>
    );
}
