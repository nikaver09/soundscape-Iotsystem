export default function DownloadMenu() {
  return (
    <section className="section downloads" aria-labelledby="download-title">
      <div className="download-copy">
        <p className="eyebrow">Soundscape for Android</p>
        <h2 id="download-title">Your soundscape, within reach.</h2>
        <p className="download-description">
          Download the Soundscape app directly to your Android device.
        </p>
      </div>
      <div className="download-action">
        <a
          className="download-trigger"
          href="/downloads/Soundscape.apk?v=21da798c28ec"
          download="Soundscape.apk"
          aria-describedby="download-meta download-help"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5" />
          </svg>
          Download APK
        </a>
        <p className="download-meta" id="download-meta">Android <span aria-hidden="true">&middot;</span> APK <span aria-hidden="true">&middot;</span> 46.8 MB</p>
        <p className="download-help" id="download-help">
          Open the downloaded APK on your Android device to install.
        </p>
      </div>
    </section>
  );
}
