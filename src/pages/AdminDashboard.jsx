import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

const readStoredList = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("stats");
  const [users] = useState(() => readStoredList("studyquestUsers"));
  const [quizzes, setQuizzes] = useState(() => readStoredList("studyquestQuizzes"));
  const [now] = useState(() => Date.now());
  const { adminLogout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const stats = useMemo(() => ({
    totalUsers: users.length,
    totalQuizzes: quizzes.length,
    newUsersThisMonth: users.filter((user) => {
      if (!user.createdAt) return true;
      return now - new Date(user.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000;
    }).length,
    recentQuizzes: quizzes.slice(0, 10),
  }), [now, quizzes, users]);

  const handleLogout = () => {
    adminLogout();
    navigate("/admin-login", { replace: true });
  };

  const handleDeleteQuiz = (quizId) => {
    const next = quizzes.filter((quiz) => quiz.id !== quizId);
    setQuizzes(next);
    localStorage.setItem("studyquestQuizzes", JSON.stringify(next));
    showToast("Quiz deleted", "success");
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", padding: "20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="rowf bw mb20">
          <h1 className="pt">Admin Dashboard</h1>
          <button className="btn br2" onClick={handleLogout}>Logout</button>
        </div>

        <div className="rowf g12 mb20" style={{ borderBottom: "1px solid var(--bdr)", paddingBottom: "12px" }}>
          {[
            ["stats", "Statistics"],
            ["users", "Users"],
            ["quizzes", "Generated Quizzes"],
          ].map(([id, label]) => (
            <button key={id} className={`btn ${activeTab === id ? "bc" : "bgh"}`} onClick={() => setActiveTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === "stats" && (
          <>
            <div className="g3 mb20">
              <div className="card">
                <div className="sl">TOTAL USERS</div>
                <div className="fd fw7 fs28 cc">{stats.totalUsers}</div>
              </div>
              <div className="card">
                <div className="sl">TOTAL QUIZZES</div>
                <div className="fd fw7 fs28" style={{ color: "var(--b)" }}>{stats.totalQuizzes}</div>
              </div>
              <div className="card">
                <div className="sl">NEW THIS MONTH</div>
                <div className="fd fw7 fs28 cg">{stats.newUsersThisMonth}</div>
              </div>
            </div>

            <div className="card">
              <h3 className="fd fs14 mb12">Recent Quizzes</h3>
              {stats.recentQuizzes.length === 0 ? (
                <div className="fs13 cdm">No generated quizzes have been saved in this browser yet.</div>
              ) : stats.recentQuizzes.map((quiz) => (
                <div key={quiz.id} className="card-s mb8" style={{ background: "var(--surf)" }}>
                  <div className="rowf bw">
                    <div>
                      <div className="fd fs12 mb4">{quiz.topic}</div>
                      <div className="fs11 cdm">{quiz.userEmail || "Unknown user"} - {quiz.count} questions</div>
                    </div>
                    <div className="fs10 cdm">{new Date(quiz.createdAt).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "users" && (
          <div className="card">
            <h3 className="fd fs14 mb16">Users ({users.length})</h3>
            {users.length === 0 ? (
              <div className="fs13 cdm">No Firebase users have logged in through this browser yet.</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", fontSize: "13px", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", padding: "12px" }}>Name</th>
                      <th style={{ textAlign: "left", padding: "12px" }}>Email</th>
                      <th style={{ textAlign: "center", padding: "12px" }}>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.uid} style={{ borderTop: "1px solid var(--bdr)" }}>
                        <td style={{ padding: "12px" }}>{user.displayName || "Scholar"}</td>
                        <td style={{ padding: "12px", color: "var(--dm)" }}>{user.email}</td>
                        <td style={{ textAlign: "center", padding: "12px" }}>
                          <span className="badge bdgc">{user.role || "user"}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "quizzes" && (
          <div className="card">
            <h3 className="fd fs14 mb16">Generated Quizzes ({quizzes.length})</h3>
            {quizzes.length === 0 ? (
              <div className="fs13 cdm">Quiz history will appear here after users generate AI tests or boss battles.</div>
            ) : quizzes.map((quiz) => (
              <div key={quiz.id} className="card-s mb8 rowf bw" style={{ background: "var(--surf)" }}>
                <div>
                  <div className="fd fs12 mb4">{quiz.topic}</div>
                  <div className="fs11 cdm">{quiz.source} - {quiz.count} questions - {quiz.userEmail || "Unknown user"}</div>
                </div>
                <button className="btn br2" onClick={() => handleDeleteQuiz(quiz.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
