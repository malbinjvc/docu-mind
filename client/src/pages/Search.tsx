import { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { Search as SearchIcon } from 'lucide-react';
import { SEARCH_DOCUMENTS } from '../graphql/queries';
import SearchResults from '../components/SearchResults';

export default function Search() {
  const [query, setQuery] = useState('');
  const [search, { data, loading }] = useLazyQuery(SEARCH_DOCUMENTS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    search({ variables: { query: query.trim(), limit: 20 } });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Search Documents</h1>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or content..."
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Search
        </button>
      </form>

      {data && <SearchResults results={data.search} loading={loading} />}
    </div>
  );
}
