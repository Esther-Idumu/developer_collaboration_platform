import Brand from "../../components/Brand/Brand";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectPreview, MessagesPreview } from "../../components/PublicPreview";
import ApplicationStatusPill from "../../components/ui/ApplicationStatusPill/ApplicationStatusPill";
import "../css/Landing.css";

const sections = [
    ["discover", "Discover projects"],
    ["apply", "Apply for a role"],
    ["chat", "Team messages"],
    ["start", "Get started"],
];

function ApplicationPreview() {
    return (
        <article className="dl-paper dl-application">
            <div className="dl-row"><span>Campus Connect</span><ApplicationStatusPill status="accepted" /></div>
            <h3>Apply as Backend Developer</h3>
            <strong>Your message</strong>
            <p>I built a Django API for a student club. I can spend five hours a week on event search.</p>
            <div className="dl-row dl-rule">
                <span>Sent applications</span><a href="#chat">See team chat </a>
            </div>
        </article>
    );
}

function Landing() {
    const page = useRef(null);
    const [active, setActive] = useState("discover");

    useEffect(() => {
        const scenes = page.current.querySelectorAll("section");
        function updateSection() {
            const center = window.innerHeight / 2;
            for (const scene of scenes) {
                const { top, bottom } = scene.getBoundingClientRect();
                if (top <= center && bottom > center) {
                    setActive(scene.id);
                    break;
                }
            }
        }

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("dl-seen");
                    observer.unobserve(entry.target);
                }
            }
        }, { threshold: 0.25 });
        page.current.querySelectorAll(".dl-stage").forEach(stage => observer.observe(stage));
        updateSection();
        window.addEventListener("scroll", updateSection, { passive: true });
        window.addEventListener("resize", updateSection);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", updateSection);
            window.removeEventListener("resize", updateSection);
        };
    }, []);

    return (
        <main className="landing" ref={page}>
            <header className="dl-header">
                <Brand href="#discover" />
                <nav aria-label="Account">
                    <Link to="/login">Log in</Link>
                    <Link className="dl-button" to="/signup">Sign up</Link>
                </nav>
            </header>
            <nav className="dl-rail" aria-label="Page sections">
                {sections.map(([id, label]) => (
                    <a key={id} href={"#" + id} aria-label={label} aria-current={active === id ? "location" : undefined}>
                        <span>{label}</span>
                    </a>
                ))}
            </nav>

            <section id="discover" className="dl-scene">
                <div className="dl-copy">
                    <h1>Find your team.<br /><em>Build together.</em></h1>
                    <p>Discover projects that need your skills, meet other developers and build something you care about.</p>
                    <div className="dl-actions">
                        <Link className="dl-button" to="/signup">Get started <span aria-hidden="true"></span></Link>
                        <a href="#apply">How it works</a>
                    </div>
                </div>
                <div className="dl-stage" aria-label="Example project">
                    <ProjectPreview showRoleLink />
                </div>
            </section>

            <section id="apply" className="dl-scene">
                <div className="dl-copy">
                    <span className="eyebrow">Applications</span>
                    <h2>Show what <br /><em>you can bring.</em></h2>
                    <p>Pick an open role and tell the project owner what you?ve built and when you?re available. Track their response in Applications.</p>
                    <a href="#chat">Explore team messages</a>
                </div>
                <div className="dl-stage"><ApplicationPreview /></div>
            </section>

            <section id="chat" className="dl-scene">
                <div className="dl-copy">
                    <span className="eyebrow">Messages</span>
                    <h2>One project.<br /><em>One conversation.</em></h2>
                    <p>Once you join, your project has its own team chat. Ask questions, share updates and decide who?s taking the next step.</p>
                    <Link to="/signup">Join DevLink!</Link>
                </div>
                <div className="dl-stage"><MessagesPreview /></div>
            </section>

            <section id="start" className="dl-end">
                <h2>What will you <em>build?</em></h2>
                <p>Start a project of your own or join a team looking for help.</p>
                <Link className="dl-button" to="/signup">Create your account </Link>
                <a href="#discover">Back to top </a>
            </section>
        </main>
    );
}

export default Landing;
