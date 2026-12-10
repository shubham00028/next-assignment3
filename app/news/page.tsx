import Image from "next/image";
export const revalidate = 10;


interface NewsItem {
  objectID: string;
  title: string;
  url: string | null;
  author: string;
  points: number;
}

export default async function NewsPage() {
  const res = await fetch(
    "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=6",
    { next: { revalidate: 10 } },
  );
  const data = await res.json();
  const articles: NewsItem[] = data.hits || [];
  const lastUpdated = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Texh News (ISR)</h1>
          <p className="text-sm text-slate-600">
            Revalidates automatically every 10 second.
          </p>
        </div>
        <div className="text-sm font-medium bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-200">
          Last Updated: {lastUpdated}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map((article) => (
          <article
            key={article.objectID}
            className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between"
          >
            <h2 className="font-semibold text-slate-900 mb-3">
              {article.title}
            </h2>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                By {article.author} | {article.points} points
              </span>
              {article.url && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Read O-O
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
