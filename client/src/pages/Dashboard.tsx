import { useQuery } from '@apollo/client';
import { FileText, FolderOpen, Brain, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GET_DOCUMENTS, GET_COLLECTIONS, ME } from '../graphql/queries';

export default function Dashboard() {
  const { data: userData } = useQuery(ME);
  const { data: docsData } = useQuery(GET_DOCUMENTS);
  const { data: colsData } = useQuery(GET_COLLECTIONS);

  const docCount = docsData?.documents?.length || 0;
  const colCount = colsData?.collections?.length || 0;

  const stats = [
    { label: 'Documents', value: docCount, icon: FileText, color: 'bg-blue-50 text-blue-600', link: '/documents' },
    { label: 'Collections', value: colCount, icon: FolderOpen, color: 'bg-purple-50 text-purple-600', link: '/collections' },
    { label: 'AI Powered', value: 'Claude', icon: Brain, color: 'bg-indigo-50 text-indigo-600', link: '/search' },
    { label: 'Search', value: 'Full-text', icon: Search, color: 'bg-emerald-50 text-emerald-600', link: '/search' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {userData?.me?.name || 'User'}
        </h1>
        <p className="mt-1 text-gray-500">Here's an overview of your document workspace</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.link}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2.5 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Documents</h2>
        {docsData?.documents?.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {docsData.documents.slice(0, 6).map((doc: { _id: string; title: string; content: string; summary?: string; tags: string[]; updatedAt: string }) => (
              <Link
                key={doc._id}
                to={`/documents/${doc._id}`}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md"
              >
                <h3 className="font-medium text-gray-900 line-clamp-1">{doc.title}</h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                  {doc.summary || doc.content.slice(0, 100)}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No documents yet. Create your first one!</p>
        )}
      </div>
    </div>
  );
}
