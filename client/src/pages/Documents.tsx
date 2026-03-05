import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { GET_DOCUMENTS } from '../graphql/queries';
import { CREATE_DOCUMENT } from '../graphql/mutations';
import DocumentCard from '../components/DocumentCard';
import DocumentEditor from '../components/DocumentEditor';

export default function Documents() {
  const [searchParams] = useSearchParams();
  const collectionId = searchParams.get('collectionId') || undefined;
  const [creating, setCreating] = useState(false);

  const { data, loading, refetch } = useQuery(GET_DOCUMENTS, {
    variables: { collectionId },
  });

  const [createDocument, { loading: saving }] = useMutation(CREATE_DOCUMENT, {
    onCompleted: () => {
      setCreating(false);
      refetch();
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          New Document
        </button>
      </div>

      {creating && (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <DocumentEditor
            collectionId={collectionId}
            onSave={({ title, content }) =>
              createDocument({ variables: { input: { title, content, collectionId } } })
            }
            onCancel={() => setCreating(false)}
            saving={saving}
          />
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-gray-400">Loading documents...</div>
      ) : data?.documents?.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.documents.map((doc: { _id: string; title: string; content: string; summary?: string; tags: string[]; updatedAt: string }) => (
            <DocumentCard key={doc._id} doc={doc} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-gray-400">
          No documents yet. Click "New Document" to create one.
        </div>
      )}
    </div>
  );
}
