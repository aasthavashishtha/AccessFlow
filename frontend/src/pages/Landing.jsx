import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Fingerprint,
  Layers3,
  LockKeyhole,
  Shield,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./landing.css";

const Landing = () => {
  const { user, ready } = useAuth();
  if (!ready) return <div className="page-loading">Loading AccessFlow…</div>;
  if (user)
    return (
      <Navigate
        to={
          user.role === "admin"
            ? "/admin"
            : user.role === "manager"
              ? "/manager"
              : "/employee"
        }
        replace
      />
    );

  return (
    <main className="landing-page">
      <header className="landing-nav">
        <Link className="landing-brand" to="/">
          <span className="landing-brand-mark">
            <Fingerprint size={21} />
          </span>
          <span>
            AccessFlow<small>IDENTITY & ACCESS</small>
          </span>
        </Link>
        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#workflow">How it works</a>
          <a href="#governance">Governance</a>
        </nav>
        <div className="landing-actions">
          <Link className="landing-login" to="/login">
            Log in
          </Link>
          <Link className="landing-signup" to="/register">
            Create account <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-copy">
          <div className="landing-kicker">
            <span className="kicker-dot" /> ACCESS GOVERNANCE, MADE CLEAR
          </div>
          <h1>
            Give the right people
            <br />
            <em>the right access.</em>
          </h1>
          <p className="landing-lede">
            A thoughtful workspace for requesting, reviewing, and managing
            application access across your organization.
          </p>
          <div className="landing-hero-actions">
            <Link className="hero-primary" to="/register">
              Get started <ArrowUpRight size={17} />
            </Link>
            <a className="hero-secondary" href="#workflow">
              Explore the workflow <ArrowRight size={16} />
            </a>
          </div>
          <div className="landing-proof">
            <div className="proof-icon">
              <ShieldCheck size={16} />
            </div>
            <span>
              <b>One clear process.</b> Every request has an owner and a
              decision trail.
            </span>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="Preview of the AccessFlow access review workspace"
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-window">
            <div className="visual-topbar">
              <div className="mini-brand">
                <span className="mini-brand-mark">A</span>
                <b>AccessFlow</b>
              </div>
              <div className="visual-user">
                <span className="visual-avatar">JD</span>
                <span>
                  <b>Jordan Davis</b>
                  <small>Team manager</small>
                </span>
                <span className="chevron-down">⌄</span>
              </div>
            </div>
            <div className="visual-body">
              <div className="visual-sidebar">
                <span className="sidebar-selected">
                  <Layers3 size={15} /> Overview
                </span>
                <span>
                  <ClipboardCheck size={15} /> Requests <i>4</i>
                </span>
                <span>
                  <UsersRound size={15} /> Team
                </span>
                <span>
                  <Shield size={15} /> Policies
                </span>
                <div className="sidebar-bottom">
                  <span className="sidebar-help">
                    <Sparkles size={14} />
                  </span>
                  <small>
                    ACCESS
                    <br />
                    GOVERNANCE
                  </small>
                </div>
              </div>
              <div className="visual-main">
                <div className="visual-heading">
                  <div>
                    <small>MONDAY, OCTOBER 21</small>
                    <h3>Good morning, Jordan</h3>
                    <p>Here’s what needs your attention today.</p>
                  </div>
                  <span className="visual-bell">
                    ◌<i />
                  </span>
                </div>
                <div className="visual-metrics">
                  <div>
                    <span>Pending reviews</span>
                    <b>
                      04 <small>requests</small>
                    </b>
                    <div className="metric-line">
                      <i />
                    </div>
                  </div>
                  <div>
                    <span>Reviewed this month</span>
                    <b>
                      28 <small>requests</small>
                    </b>
                    <div className="metric-line metric-line-green">
                      <i />
                    </div>
                  </div>
                </div>
                <div className="visual-queue-title">
                  <b>Needs your review</b>
                  <span>
                    View all <ArrowRight size={12} />
                  </span>
                </div>
                <div className="visual-request">
                  <span className="request-person">AM</span>
                  <span className="request-info">
                    <b>Analytics workspace</b>
                    <small>Alex Morgan · Data team</small>
                  </span>
                  <span className="request-tag">STANDARD</span>
                  <span className="request-arrow">
                    <ArrowRight size={15} />
                  </span>
                </div>
                <div className="visual-request visual-request-muted">
                  <span className="request-person request-person-purple">
                    SK
                  </span>
                  <span className="request-info">
                    <b>Customer platform</b>
                    <small>Sam Kim · Sales</small>
                  </span>
                  <span className="request-tag tag-review">REVIEW</span>
                  <span className="request-arrow">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-approval">
            <span>
              <Check size={14} />
            </span>
            <div>
              <b>Request approved</b>
              <small>Decision recorded securely</small>
            </div>
            <CheckCircle2 size={18} />
          </div>
          <div className="visual-caption">
            <LockKeyhole size={13} /> Private by design <span /> Clear by
            default
          </div>
        </div>
        <div className="hero-grid-lines" />
      </section>

      <section className="landing-strip">
        <p>ACCESS MANAGEMENT FOR THE WAY TEAMS WORK</p>
        <div>
          <span>
            <ShieldCheck size={17} /> Governed
          </span>
          <span>
            <UsersRound size={17} /> People-first
          </span>
          <span>
            <ClipboardCheck size={17} /> Traceable
          </span>
          <span>
            <LockKeyhole size={17} /> Controlled
          </span>
        </div>
      </section>

      <section className="landing-section" id="platform">
        <div className="section-intro">
          <p className="landing-kicker">THE ACCESSFLOW WORKSPACE</p>
          <h2>
            Access work, without
            <br />
            the guesswork.
          </h2>
          <p>
            Bring the everyday steps of access governance into one calm,
            consistent workflow.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon feature-blue">
              <ClipboardCheck size={20} />
            </span>
            <p className="feature-label">FOR EMPLOYEES</p>
            <h3>Request with context</h3>
            <p>
              Find the right application permission, explain the business need,
              and follow the request from submission to outcome.
            </p>
            <Link to="/register">
              Explore employee access <ArrowRight size={14} />
            </Link>
          </article>
          <article className="feature-card">
            <span className="feature-icon feature-sand">
              <UsersRound size={20} />
            </span>
            <p className="feature-label">FOR MANAGERS</p>
            <h3>Review with confidence</h3>
            <p>
              See who is requesting access, what they need, and why. Record an
              approval or rejection with a clear comment.
            </p>
            <a href="#workflow">
              See the review flow <ArrowRight size={14} />
            </a>
          </article>
          <article className="feature-card">
            <span className="feature-icon feature-green">
              <Layers3 size={20} />
            </span>
            <p className="feature-label">FOR ADMINISTRATORS</p>
            <h3>Govern in one place</h3>
            <p>
              Manage people, reporting lines, application permissions,
              provisioning actions, and the audit trail.
            </p>
            <Link to="/login">
              Open admin workspace <ArrowRight size={14} />
            </Link>
          </article>
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="workflow-inner">
          <div className="workflow-copy">
            <p className="landing-kicker">A CLEAR PATH FROM NEED TO ACCESS</p>
            <h2>
              Every request has
              <br />a next step.
            </h2>
            <p>
              AccessFlow keeps the handoffs visible, so employees know where a
              request stands and reviewers know what to do next.
            </p>
            <Link to="/register" className="workflow-link">
              Start a request <ArrowRight size={16} />
            </Link>
          </div>
          <div className="workflow-steps">
            <article className="workflow-step">
              <span className="step-number">01</span>
              <span className="step-icon">
                <ClipboardCheck size={19} />
              </span>
              <div>
                <b>Request</b>
                <p>
                  Choose an application and entitlement. Add the context your
                  manager needs.
                </p>
              </div>
              <span className="step-status">SUBMITTED</span>
            </article>
            <article className="workflow-step">
              <span className="step-number">02</span>
              <span className="step-icon step-icon-amber">
                <UsersRound size={19} />
              </span>
              <div>
                <b>Review</b>
                <p>
                  The assigned manager approves or rejects and can leave a
                  decision note.
                </p>
              </div>
              <span className="step-status status-waiting">MANAGER</span>
            </article>
            <article className="workflow-step">
              <span className="step-number">03</span>
              <span className="step-icon step-icon-green">
                <CheckCircle2 size={19} />
              </span>
              <div>
                <b>Provision</b>
                <p>
                  An administrator completes the approved access change and
                  records the result.
                </p>
              </div>
              <span className="step-status status-done">RECORDED</span>
            </article>
          </div>
        </div>
      </section>

      <section className="governance-section" id="governance">
        <div className="governance-mark">
          <ShieldCheck size={23} />
        </div>
        <div>
          <p className="landing-kicker">BUILT AROUND ACCOUNTABILITY</p>
          <h2>
            Clear ownership.
            <br />A record of every decision.
          </h2>
        </div>
        <p className="governance-description">
          Role-based workspaces keep actions in the right hands. Request
          reviews, provisioning outcomes, and administration changes are
          captured in a central audit trail.
        </p>
        <div className="governance-points">
          <span>
            <Check size={15} /> Role-aware access
          </span>
          <span>
            <Check size={15} /> Manager-linked reviews
          </span>
          <span>
            <Check size={15} /> Searchable audit history
          </span>
        </div>
      </section>

      <section className="landing-cta">
        <div>
          <p className="landing-kicker">MAKE ACCESS WORK CLEARER</p>
          <h2>
            Start with a better
            <br />
            access workflow.
          </h2>
        </div>
        <div>
          <p>
            Set up your account and bring your first access request into one
            organized process.
          </p>
          <Link to="/register" className="hero-primary">
            Create your account <ArrowUpRight size={17} />
          </Link>
          <Link to="/login" className="cta-login">
            Already have an account? Log in <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand footer-brand" to="/">
          <span className="landing-brand-mark">
            <Fingerprint size={19} />
          </span>
          <span>
            AccessFlow<small>IDENTITY & ACCESS</small>
          </span>
        </Link>
        <span>Access governance, made clear.</span>
        <div>
          <Link to="/login">Log in</Link>
          <Link to="/register">Sign up</Link>
        </div>
        <small>© 2026 AccessFlow</small>
      </footer>
    </main>
  );
};
export default Landing;
