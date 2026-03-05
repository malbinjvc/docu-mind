import { Link } from 'react-router-dom';
import { FolderOpen, MessageSquare } from 'lucide-react';

interface Props {
  collection: {
    _id: string;
    name: string;
    description?: string;
    color: string;
  };
  onChat: (id: string) => void;
}

export default function CollectionCard({ collection, onChat }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: collection.color + '20' }}
        >
          <FolderOpen className="h-5 w-5" style={{ color: collection.color }} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{collection.name}</h3>
          {collection.description && (
            <p className="text-sm text-gray-500 line-clamp-1">{collection.description}</p>
          )}
        </div>
      </div>
      <div className="flex gap-2">
        <Link
          to={`/documents?collectionId=${collection._id}`}
          className="flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-center text-sm text-gray-600 hover:bg-gray-50"
        >
          View Docs
        </Link>
        <button
          onClick={() => onChat(collection._id)}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-100"
        >
          <MessageSquare className="h-4 w-4" />
          Chat
        </button>
      </div>
    </div>
  );
}
