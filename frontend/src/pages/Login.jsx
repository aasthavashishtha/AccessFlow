import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth(); const navigate = useNavigate();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (event) => { event.preventDefault(); setError(""); setBusy(true); try { const u = await login(email, password); navigate(u.role === "admin" ? "/admin" : u.role === "manager" ? "/manager" : "/employee"); } catch (e) { setError(e.response?.data?.message || "Could not sign in. Check your connection and try again."); } finally { setBusy(false); } };
  return <main className="auth-page"><section className="auth-aside"><Link className="brand brand-light" to="/"><span className="brand-mark">A</span><span>AccessFlow<small>ACCESS GOVERNANCE</small></span></Link><div className="aside-copy"><div className="aside-icon"><ShieldCheck size={25}/></div><p className="eyebrow">IDENTITY, ORGANIZED</p><h1>Access that moves work forward.</h1><p>One place to request, review, and govern application access across your team.</p></div><div className="aside-foot">SECURE WORKSPACE <span>•</span> BUILT FOR TEAMS</div></section><section className="auth-main"><div className="auth-card"><p className="eyebrow">WELCOME BACK</p><h2>Sign in to AccessFlow</h2><p className="muted">Use your work account to continue.</p><form onSubmit={submit} className="form-stack"><label>Email address<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" required/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/></label>{error && <div className="alert alert-error">{error}</div>}<button className="primary-button" disabled={busy}>{busy ? "Signing in…" : <>Sign in <ArrowRight size={17}/></>}</button></form><p className="auth-switch">New to AccessFlow? <Link to="/register">Create an account</Link></p></div></section></main>;
};
export default Login;
