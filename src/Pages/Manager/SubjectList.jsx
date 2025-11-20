import React, { useState } from "react";
import "../../Style/style.css";

const SubjectList = () => {
  const [search, setSearch] = useState("");

  // subjects and where they are taught
  const subjects = [
    { subject: "Mathematics", classes: "1 — 10 (All Groups)" },
    { subject: "English", classes: "1 — 10 (All Groups)" },
    { subject: "Urdu", classes: "1 — 10 (All Groups)" },
    { subject: "Islamiat", classes: "1 — 10 (All Groups)" },

    // Middle classes
    { subject: "Science", classes: "4 — 8" },
    { subject: "Computer", classes: "6 — 10 (Computer Group)" },
    { subject: "History", classes: "6 — 10 (Arts Group)" },
    { subject: "Civics", classes: "9 — 10 (Arts Group)" },

    // 9th and 10th groups
    { subject: "Biology", classes: "9 — 10 (Bio Group)" },
    { subject: "Chemistry", classes: "9 — 10 (Bio Group)" },
    { subject: "Physics", classes: "9 — 10 (Bio & Computer Groups)" },
    { subject: "Commerce", classes: "9 — 10 (Commerce Group)" },
    { subject: "Accounting", classes: "10 (Commerce Group)" },
  ];

  const filtered = subjects.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.subject.toLowerCase().includes(q) ||
      s.classes.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-8 flex flex-col items-center syriac">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">
        Subject List
      </h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by subject or class..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-4xl mb-6 p-3 border border-grayish rounded-lg bg-light text-primary"
      />

      <div className="w-full max-w-4xl bg-light p-6 rounded-lg border border-grayish">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary text-light">
              <th className="border border-grayish p-3 text-left">Subject</th>
              <th className="border border-grayish p-3 text-left">Classes</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-soft" : "bg-light"}
              >
                <td className="border border-grayish p-3 text-primary font-semibold">
                  {s.subject}
                </td>
                <td className="border border-grayish p-3 text-grayish">
                  {s.classes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-center text-grayish mt-4">
            No matching subjects found.
          </p>
        )}
      </div>
    </div>
  );
};

export default SubjectList;
