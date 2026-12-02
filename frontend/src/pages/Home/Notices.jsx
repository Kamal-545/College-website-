

import "./Notices.css";

function Notices() {
  const notices = [
    {
      id: 1,
      category: "ACADEMIC",
      date: "01 Nov 2026",
      title: "Academic Schedule Announcement",
      description:
        "Students are requested to check the academic schedule and follow the college guidelines.",
      important: true,
    },
    {
      id: 2,
      category: "GENERAL",
      date: "25 Oct 2026",
      title: "College Activities Announcement",
      description:
        "Students can check the latest updates about upcoming college activities and programs.",
      important: false,
    },
  ];

  return (
    <section className="notices-section" id="notices">
      <div className="container">

        <div className="notices-heading">
          <span>STAY UPDATED</span>
          <h2>Latest Notices & Announcements</h2>
          <p>
            Stay informed about important college updates,
            academic information and announcements.
          </p>
        </div>

        <div className="notices-list">
          {notices.map((notice) => (
            <article className="notice-card" key={notice.id}>
              <div className="notice-date">
                <span>{notice.date}</span>
              </div>

              <div className="notice-content">
                <div className="notice-labels">
                  <span className="notice-category">
                    {notice.category}
                  </span>

                  {notice.important && (
                    <span className="important-label">
                      Important
                    </span>
                  )}
                </div>

                <h3>{notice.title}</h3>
                <p>{notice.description}</p>
              </div>

              <div className="notice-arrow">→</div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Notices;
