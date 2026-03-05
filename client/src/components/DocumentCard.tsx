import { Link } from 'react-router-dom';
import { FileText, Clock, Tag } from 'lucide-react';

interface Props {
  doc: {
    _id: string;
    title: string;
    content: string;
    summary?: string;
    tags: string[];
    updatedAt: string;
  };
}

export default function DocumentCard({ doc }: Props) {
  return (
    <Link
      to={`/documents/${doc._id}`}
      className="block rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="mb-3 flex items-start gap-3">
        <FileText className="mt-0.5 h-5 w-5 text-indigo-500" />
        <h3 className="font-semibold text-gray-900 line-clamp-1">{doc.title}</h3>
      </div>
      <p className="mb-3 text-sm text-gray-500 line-clamp-2">
        {doc.summary || doc.content.slice(0, 120)}
      </p>
      {doc.tags.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {doc.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600"
            >
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center gap-1 text-xs text-gray-400">
        <Clock className="h-3 w-3" />
        {new Date(doc.updatedAt).toLocaleDateString()}
      </div>
    </Link>
  );
}
