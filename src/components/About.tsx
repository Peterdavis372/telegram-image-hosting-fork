const facts = [
  ["Uploading", "Choose, drag in or paste a file. Each file can be up to 5 MB."],
  ["Storage", "Files are sent to a Telegram channel and served through Cloudflare Pages."],
  ["Links", "Anyone who has a file's link can open it. Do not upload private or sensitive files."],
  ["History", "Your upload list is saved only in this browser. Clearing site data removes it."],
  ["Usage data", "For rate limits and statistics, the site records upload details such as file name, browser, country and a hashed IP address."],
];

export function About() {
  return (
    <div className="page max-w-3xl">
      <header className="space-y-3">
        <p className="kicker">About</p>
        <h1 className="text-4xl font-bold tracking-tight">How this site works</h1>
      </header>
      <dl className="panel divide-y divide-gray-200 dark:divide-gray-700">
        {facts.map(([term, detail]) => (
          <div key={term} className="grid sm:grid-cols-4 gap-2 p-5">
            <dt className="font-bold">{term}</dt>
            <dd className="sm:col-span-3 text-gray-600 dark:text-gray-300">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
