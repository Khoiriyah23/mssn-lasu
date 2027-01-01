/* Temporary page that shows the design system. Replaced by the real homepage from #17. */
export default function Home() {
  return (
    <main>
      <section className="container-page py-section">
        <h1 className="max-w-[13ch]">The home of Muslim students at LASU</h1>
        <p className="mt-6 max-w-[46ch] text-lead">
          Our new website is being built. This page shows the colours, text and buttons every page
          will use.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary">
            Main button
          </button>
          <button type="button" className="btn btn-outline">
            Second button
          </button>
        </div>
      </section>

      <section className="bg-brand-dark text-white">
        <div className="container-page py-section">
          <h2 className="text-white">Prayer times</h2>
          <p className="mt-4 text-gold">Sample time, not a real one</p>
          <p className="mt-2 font-mono text-heading">13:15</p>
          <p lang="ar" dir="rtl" className="mt-6 text-left font-arabic text-title">
            السلام عليكم
          </p>
          <button type="button" className="btn btn-gold mt-8">
            Button on green
          </button>
        </div>
      </section>

      <section className="container-page grid gap-4 py-section md:grid-cols-2">
        <article className="rounded-card bg-surface p-6 md:p-8">
          <p className="text-sm text-gold-deep">Names</p>
          <h3 className="mt-3">Ọlúwaṣeun, Àṣàkẹ́, Ẹniọlá</h3>
          <p className="mt-2">Ṣalāh, Ḥadīth, Qurʾān and ₦5,000 all use the same font.</p>
        </article>
        <article className="rounded-card border border-line p-6 md:p-8">
          <p className="text-sm text-muted">Small label</p>
          <h3 className="mt-3">Card heading</h3>
          <p className="mt-2">
            Paragraph text with <a href="#top" className="link">a link</a> inside it.
          </p>
        </article>
      </section>
    </main>
  );
}