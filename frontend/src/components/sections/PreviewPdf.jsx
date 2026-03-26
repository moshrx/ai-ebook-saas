import previewPdf from '../../assets/media-res/preview.pdf';

const PreviewPdf = () => {
  return (
    <section id="preview" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold tracking-wide">
              Preview
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
              Experience the
              <span className="block text-slate-500">Final Layout</span>
            </h2>
            <p className="text-lg text-slate-600 mt-6">
              Give readers a professional first impression. This sample PDF shows how
              your chapters, sections, and typography look in the final export.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-white border border-slate-200 rounded-full text-slate-600">
                Print Ready
              </span>
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-white border border-slate-200 rounded-full text-slate-600">
                Structured Chapters
              </span>
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-white border border-slate-200 rounded-full text-slate-600">
                Clean Typography
              </span>
            </div>
            <div className="mt-8">
              <a
                href={previewPdf}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                Open Full Preview
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5h5m0 0v5m0-5L10 14" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19h14a2 2 0 002-2V7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/70 overflow-hidden">
              <div className="aspect-[4/3] md:aspect-[16/10] lg:aspect-[3/2]">
                <iframe
                  title="Ebook Preview"
                  src={`${previewPdf}#view=fitH&toolbar=0&navpanes=0`}
                  className="w-full h-full"
                />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3 text-right">
              Scroll or open full preview for detailed pages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreviewPdf;
