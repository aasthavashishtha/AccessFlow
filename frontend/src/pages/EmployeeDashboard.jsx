import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Plus, RefreshCw } from "lucide-react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [apps, setApps] = useState([]);
  const [entitlements, setEntitlements] = useState([]);
  const [form, setForm] = useState({
    applicationId: "",
    entitlementId: "",
    requestType: "Add",
    justification: "",
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try {
      setError("");
      const [d, a] = await Promise.all([
        api.get("/dashboard/employee"),
        api.get("/applications"),
      ]);
      setData(d.data.dashboard);
      setApps(a.data.applications);
    } catch (e) {
      setError(e.response?.data?.message || "Could not load your workspace.");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    if (!form.applicationId) {
      setEntitlements([]);
      return;
    }
    api
      .get(`/entitlements/application/${form.applicationId}`)
      .then((r) => setEntitlements(r.data.entitlements))
      .catch(() => setEntitlements([]));
  }, [form.applicationId]);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      await api.post("/access-requests", form);
      setMessage("Request submitted to your manager.");
      setForm({ ...form, entitlementId: "", justification: "" });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit request.");
    } finally {
      setBusy(false);
    }
  };
  const requests = data?.recentRequests || [];
  const assignments = data?.assignments || [];
  return (
    <DashboardLayout
      title="My access"
      subtitle="Request and keep track of the access you need to do your work."
    >
      <div className="page-actions">
        <span className="eyebrow">EMPLOYEE WORKSPACE</span>
        <button className="soft-button" onClick={load}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="stats-grid">
        <StatCard
          title="Pending requests"
          value={data?.requests.pending ?? "—"}
          description="Waiting for manager review"
        />
        <StatCard
          title="Approved requests"
          value={data?.requests.approved ?? "—"}
          description="Approved by your manager"
        />
        <StatCard
          title="Active access"
          value={data?.assignments.active ?? "—"}
          description="Current application permissions"
        />
      </div>
      <div className="content-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">NEW REQUEST</p>
              <h2>Request application access</h2>
            </div>
            <span className="heading-icon">
              <Plus size={19} />
            </span>
          </div>
          <p className="muted panel-intro">
            Choose an application permission and tell your manager why you need
            it.
          </p>
          {user?.role === "employee" && !user?.manager && (
            <div className="alert alert-error">
              Your account has no manager assigned yet. An administrator needs
              to assign one before you can submit a request.
            </div>
          )}
          <form onSubmit={submit} className="form-stack">
            <label>
              Application
              <select
                required
                value={form.applicationId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    applicationId: e.target.value,
                    entitlementId: "",
                  })
                }
              >
                <option value="">Select an application</option>
                {apps.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name} · {a.category}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Permission
              <select
                required
                value={form.entitlementId}
                onChange={(e) =>
                  setForm({ ...form, entitlementId: e.target.value })
                }
                disabled={!form.applicationId}
              >
                <option value="">Select an entitlement</option>
                {entitlements.map((x) => (
                  <option key={x._id} value={x._id}>
                    {x.name} · {x.riskLevel} risk
                  </option>
                ))}
              </select>
            </label>
            <label>
              Request type
              <select
                value={form.requestType}
                onChange={(e) =>
                  setForm({ ...form, requestType: e.target.value })
                }
              >
<option value="Add">Add access</option>
                <option value="Remove">Remove access</option>
              </select>
            </label>
            <label>
              Business justification
              <textarea
                rows="4"
                maxLength="500"
                required
                placeholder="What work requires this access?"
                value={form.justification}
                onChange={(e) =>
                  setForm({ ...form, justification: e.target.value })
                }
              />
              <small className="field-hint">
                {form.justification.length}/500 characters
              </small>
            </label>
            {message && <div className="alert alert-success">{message}</div>}
            {error && <div className="alert alert-error">{error}</div>}
            <button className="primary-button" disabled={busy || !apps.length || (user?.role === "employee" && !user?.manager)}>
              {busy ? "Submitting…" : "Submit request"}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">CURRENT ENTITLEMENTS</p>
              <h2>Your application access</h2>
            </div>
          </div>
          {assignments.length ? (
            <div className="record-list">
              {assignments.map((a) => (
                <article className="record-row" key={a._id}>
                  <span className="app-glyph">
                    {a.application?.name?.[0] || "A"}
                  </span>
                  <div className="record-main">
                    <b>{a.application?.name || "Application"}</b>
                    <span>{a.entitlement?.name || "Entitlement"}</span>
                  </div>
                  <span className={`status-pill ${a.status?.toLowerCase()}`}>
                    {a.status}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">⌁</span>
              <b>No assigned access yet</b>
              <p>Your approved and provisioned access will appear here.</p>
            </div>
          )}
        </section>
      </div>
      <section className="panel table-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">REQUEST HISTORY</p>
            <h2>Recent requests</h2>
          </div>
          <span className="subtle-count">{requests.length} shown</span>
        </div>
        {requests.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Application</th>
                  <th>Entitlement</th>
                  <th>Type</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Provisioning</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <b>{r.application?.name || "—"}</b>
                    </td>
                    <td>{r.entitlement?.name || "—"}</td>
                    <td>{r.requestType}</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span
                        className={`status-pill ${r.status?.toLowerCase()}`}
                      >
                        {r.status}
                      </span>
                      {r.reviewComments && (
                        <small className="table-note">{r.reviewComments}</small>
                      )}
                    </td>
                    <td>
                      {r.provisioningStatus || "Not Started"}
                      {r.provisioningMessage && (
                        <small className="table-note">
                          {r.provisioningMessage}
                        </small>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <b>No requests submitted yet</b>
            <p>Your requests will show up here as soon as you submit one.</p>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};
export default EmployeeDashboard;
