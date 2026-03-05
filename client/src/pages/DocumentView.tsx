import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { ArrowLeft, Pencil, Trash2, Sparkles, Tag } from 'lucide-react';
import { GET_DOCUMENT } from '../graphql/queries';
import { UPDATE_DOCUMENT, DELETE_DOCUMENT, SUMMARIZE_DOCUMENT, AUTO_TAG } from '../graphql/mutations';
import DocumentEditor from '../components/DocumentEditor';

export default function DocumentView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const { data, loading, refetch } = useQuery(GET_DOCUMENT, { variables: { id } });
  const [updateDocument, { loading: saving }] = useMutation(UPDATE_DOCUMENT, {
    onCompleted: () => { setEditing(false); refetch(); },
  });
  const [deleteDocument] = useMutation(DELETE_DOCUMENT, {
    onCompleted: () => navigate('/documents'),
  });
  const [summarize, { loading: summarizing }] = useMutation(SUMMARIZE_DOCUMENT, {
    onCompleted: () => refetch(),
  });
  const [autoTag, { loading: tagging }] = useMutation(AUTO_TAG, {
    onCompleted: () => refetch(),
  });

  if (loading) return <div className="py-12 text-center text-gray-400">Loading...</div>;
  const doc = data?.document;
  if (!doc) return <div className="py-12 text-center text-gray-400">Document not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/documents')} className="rounded-lg p-2 hover:bg-gray-100">
          <ArrowLeft className="h-5 w-5 text-gray-500" />
        </button>
        <h1 className="flex-1 text-2xl font-bold text-gray-900">{doc.title}</h1>
        <div className="flex gap-2">
          <button
            onClick={() => summarize({ variables: { id } })}
            disabled={summarizing}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {summarizing ? 'Summarizing...' : 'Summarize'}
          </button>
          <button
            onClick={() => autoTag({ variables: { id } })}
            disabled={tagging}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <Tag className="h-4 w-4" />
            {tagging ? 'Tagging...' : 'Auto-Tag'}
          </button>
          <button
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
          <button
            onClick={() => { if (confirm('Delete this document?')) deleteDocument({ variables: { id } }); }}
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      {editing ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <DocumentEditor
            initialTitle={doc.title}
            initialContent={doc.content}
            onSave={({ title, content }) =>
              updateDocument({ variables: { id, input: { title, content } } })
            }
            onCancel={() => setEditing(false)}
            saving={saving}
          />
        </div>
      ) : (
        <div className="space-y-4">
          {doc.summary && (
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-700">
                <Sparkles className="h-4 w-4" />
                AI Summary
              </h3>
              <p className="text-sm text-indigo-900">{doc.summary}</p>
            </div>
          )}
          {doc.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {doc.tags.map((tag: string) => (
                <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="whitespace-pre-wrap text-gray-700">{doc.content}</p>
          </div>
          <p className="text-xs text-gray-400">
            Updated {new Date(doc.updatedAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
