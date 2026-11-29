
import { Link } from "react-router-dom";
import {
    ArrowRight,
    FolderKanban,
    ListChecks,
    ChartNoAxesCombined,
    Kanban,
    CheckCircle2,
} from "lucide-react";

const features = [
    {
        icon: FolderKanban,
        title: "Project Management",
        description:
            "Create projects, organize your work and keep track of important deadlines.",
    },
    {
        icon: ListChecks,
        title: "Task Management",
        description:
            "Break projects into manageable tasks, set priorities and monitor due dates.",
    },
    {
        icon: Kanban,
        title: "Kanban Board",
        description:
            "Visualize your workflow and move tasks through Todo, In Progress and Completed.",
    },
    {
        icon: ChartNoAxesCombined,
        title: "Progress Tracking",
        description:
            "Understand your productivity with project progress and dashboard statistics.",
    },
];

function Landing() {
    return (
        <div className="landing-page">

            {/* Navigation */}
            <nav className="landing-navbar">
                <Link to="/" className="landing-logo">
                    <span className="landing-logo-icon">
                        <FolderKanban size={22} />
                    </span>
                    DevTrack
                </Link>

                <div className="landing-nav-links">
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How it works</a>
                </div>

                <div className="landing-nav-actions">
                    <Link to="/login" className="landing-login">
                        Login
                    </Link>

                    <Link to="/register" className="landing-nav-button">
                        Get Started <ArrowRight size={16} />
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="landing-hero">
                <div className="landing-hero-content">
                    <span className="landing-eyebrow">
                        <span className="eyebrow-dot" />
                        PROJECT MANAGEMENT MADE SIMPLE
                    </span>

                    <h1>
                        Plan better.
                        <br />
                        Work smarter.
                        <br />
                        <span>Get things done.</span>
                    </h1>

                    <p>
                        Bring your projects and tasks together in one place.
                        Organize your workflow, track progress and stay focused
                        on what matters.
                    </p>

                    <div className="landing-hero-actions">
                        <Link to="/register" className="landing-primary-button">
                            Get Started Free <ArrowRight size={18} />
                        </Link>

                        <a href="#features" className="landing-secondary-button">
                            Explore Features
                        </a>
                    </div>

                    <div className="landing-hero-points">
                        <span><CheckCircle2 size={16} /> Organize projects</span>
                        <span><CheckCircle2 size={16} /> Track your progress</span>
                    </div>
                </div>

                <div className="landing-hero-visual">
                    <div className="preview-window">
                        <div className="preview-topbar">
                            <div className="preview-dots">
                                <span />
                                <span />
                                <span />
                            </div>
                            <span>DevTrack Dashboard</span>
                        </div>

                        <div className="preview-content">
                            <div className="preview-heading">
                                <div>
                                    <span>OVERVIEW</span>
                                    <h3>Dashboard</h3>
                                </div>
                                <div className="preview-avatar">U</div>
                            </div>

                            <div className="preview-stats">
                                <div>
                                    <span>Total Projects</span>
                                    <strong>08</strong>
                                    <small>Organized projects</small>
                                </div>
                                <div>
                                    <span>Total Tasks</span>
                                    <strong>32</strong>
                                    <small>Across all projects</small>
                                </div>
                            </div>

                            <div className="preview-project">
                                <div className="preview-project-heading">
                                    <strong>Project Progress</strong>
                                    <span>View all</span>
                                </div>

                                <div className="preview-project-item">
                                    <div>
                                        <span>Website Development</span>
                                        <strong>75%</strong>
                                    </div>
                                    <div className="preview-progress">
                                        <span style={{ width: "75%" }} />
                                    </div>
                                </div>

                                <div className="preview-project-item">
                                    <div>
                                        <span>Personal Goals</span>
                                        <strong>45%</strong>
                                    </div>
                                    <div className="preview-progress">
                                        <span style={{ width: "45%" }} />
                                    </div>
                                </div>

                                <div className="preview-project-item">
                                    <div>
                                        <span>Portfolio Website</span>
                                        <strong>90%</strong>
                                    </div>
                                    <div className="preview-progress">
                                        <span style={{ width: "90%" }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="preview-floating-card">
                        <CheckCircle2 size={19} />
                        <div>
                            <strong>Task completed!</strong>
                            <span>Keep up the good work</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="landing-features" id="features">
                <div className="landing-section-heading">
                    <span>FEATURES</span>
                    <h2>Everything you need to stay organized</h2>
                    <p>
                        Simple tools to help you manage your projects,
                        organize tasks and keep moving forward.
                    </p>
                </div>

                <div className="landing-feature-grid">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div className="landing-feature-card" key={feature.title}>
                                <div className="landing-feature-icon">
                                    <Icon size={24} />
                                </div>

                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* How it works */}
            <section className="landing-how" id="how-it-works">
                <div className="landing-section-heading">
                    <span>HOW IT WORKS</span>
                    <h2>From planning to progress</h2>
                    <p>Get started with three simple steps.</p>
                </div>

                <div className="landing-steps">
                    <div className="landing-step">
                        <span>01</span>
                        <h3>Create a project</h3>
                        <p>Set up your project and define its deadlines.</p>
                    </div>

                    <div className="landing-step">
                        <span>02</span>
                        <h3>Organize your tasks</h3>
                        <p>Add tasks, assign priorities and set due dates.</p>
                    </div>

                    <div className="landing-step">
                        <span>03</span>
                        <h3>Track your progress</h3>
                        <p>Use your dashboard and Kanban board to stay on track.</p>
                    </div>
                </div>
            </section>

            {/* Call to action */}
            <section className="landing-cta">
                <h2>Ready to organize your work?</h2>
                <p>Start managing your projects with DevTrack today.</p>

                <Link to="/register" className="landing-primary-button">
                    Create Your Account <ArrowRight size={18} />
                </Link>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <Link to="/" className="landing-logo">
                    <span className="landing-logo-icon">
                        <FolderKanban size={20} />
                    </span>
                    DevTrack
                </Link>

                <span>Organize better. Achieve more.</span>
                <span>© {new Date().getFullYear()} DevTrack</span>
            </footer>

        </div>
    );
}

export default Landing;
