import { FiStar, FiFileText } from 'react-icons/fi';

const RecentHighlightsSidebar = ({ publications, assetsBaseUrl }) => {
  return (
    <aside className="via-sky-50 to-cyan-50 w-full self-start rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 p-4 shadow-lg lg:sticky lg:top-6 lg:w-1/4">
      <div className="mb-4 flex items-center gap-2 border-b-2 border-blue-500 pb-2">
        <FiStar className="text-xl text-blue-600" />
        <h3 className="text-lg font-semibold text-blue-800">
          Recent Highlights
        </h3>
      </div>

      {publications.length > 0 ? (
        <ul className="space-y-3">
          {publications.map((pub) => (
            <li
              key={pub.id}
              className="rounded-md border border-slate-200/70 bg-white/60 p-2.5 shadow-sm transition-all duration-200 hover:border-blue-300 hover:shadow-md"
            >
              <a
                href={pub.isExternal ? pub.link : `${assetsBaseUrl}${pub.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                title={pub.title}
              >
                <div className="flex items-start gap-2">
                  <FiFileText className="mt-1 size-3.5 flex-shrink-0 text-blue-500 group-hover:text-blue-700" />
                  <span className="text-sm font-medium text-blue-700 group-hover:text-blue-800 group-hover:underline">
                    {pub.title.length > 65
                      ? `${pub.title.substring(0, 62)}...`
                      : pub.title}
                  </span>
                </div>
              </a>
              {(pub.authors || pub.year) && (
                <p className="mt-1 pl-6 text-xs text-slate-500">
                  {pub.authors && pub.authors.slice(0, 2).join(', ')}
                  {pub.authors && pub.authors.length > 2 && ' et al.'}
                  {pub.authors && pub.year && ' '}
                  {pub.year && `(${pub.year})`}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">
          No recent highlights to display.
        </p>
      )}
    </aside>
  );
};

export default RecentHighlightsSidebar;
