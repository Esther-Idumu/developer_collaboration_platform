import "./Brand.css";

export default function Brand({ href = "/" }) {
    const Tag = href ? "a" : "span";

    return (
        <Tag className="dl-brand" href={href} role={href ? undefined : "img"} aria-label={href ? "DevLink home" : "DevLink"}>
            <svg width="28" height="24" viewBox="0 2 28 24" fill="currentColor" aria-hidden="true">
                <path d="M11 2H2L1 14l1 12h9L6 14z" />
                <path d="M14 2h3l11 12-11 12h-3l-2-4 7.5-8L12 6z" />
            </svg>
            <span>ev</span>Link
        </Tag>
    );
}
