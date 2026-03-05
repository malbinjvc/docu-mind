import DocumentCard from './DocumentCard';

interface Doc {
  _id: string;
  title: string;
  content: string;
  summary?: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
}

interface Props {
  results: Doc[];
  loading: boolean;
}

export default function SearchResults({ results, loading }: Props) {
  if (loading) {
    return (
      <div className="py-12 text-center text-gray-400">Searching...</div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">No documents found</div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((doc) => (
        <DocumentCard
          key={doc._id}
          doc={{ ...doc, updatedAt: doc.updatedAt || doc.createdAt }}
        />
      ))}
    </div>
  );
}
