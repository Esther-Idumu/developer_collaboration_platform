import Avatar from "./ui/Avatar/Avatar";
import SkillTag from "./ui/SkillTag/SkillTag";
import StatusPill from "./ui/StatusPill/StatusPill";

export function ProjectPreview({ showRoleLink = false }) {
    return (
        <div className="dl-stack">
            <article className="dl-paper dl-project">
                <div className="dl-row"><span>Featured Projects</span><StatusPill status="open" /></div>
                <h3>Campus Connect</h3>
                <p>Help students find clubs, events and communities on campus.</p>
                <div className="dl-skills">
                    {["React", "Django", "PostgreSQL"].map(skill => <SkillTag key={skill} title={skill} />)}
                </div>
                <div className="dl-row dl-rule">
                    <div className="dl-members">
                        <Avatar name="Amaka M." size={30} /><Avatar name="Tobi K." size={30} />
                        2 / 4 members
                    </div>
                    {showRoleLink ? <a href="#apply">View role</a> : <span>2 roles open</span>}
                </div>
            </article>
            <div className="dl-note"><Avatar name="Amaka M." size={36} />
                <div><strong>Amaka M.</strong><p>Looking for a backend developer</p></div>
            </div>
        </div>
    );
}

export function MessagesPreview() {
    return (
        <article className="dl-paper dl-chat">
            <div className="dl-row"><span>Messages</span><span>3 members</span></div>
            <h3>Campus Connect</h3>
            <div className="dl-reply">
                <Avatar name="Amaka M." size={32} />
                <div><strong>Amaka M.</strong><p>Welcome! Can we filter events by date?</p></div>
            </div>
            <p className="dl-mine">Yes, I'll add a date filter to the API.</p>
            <div className="dl-reply">
                <Avatar name="Tobi K." size={32} />
                <div><strong>Tobi K.</strong><p>I'll connect it to the calendar.</p></div>
            </div>
        </article>
    );
}
