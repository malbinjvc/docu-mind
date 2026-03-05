import { useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { LogOut, User } from 'lucide-react';
import { ME } from '../graphql/queries';
import { removeToken } from '../lib/auth';
import { client } from '../lib/apollo';

export default function Header() {
  const navigate = useNavigate();
  const { data } = useQuery(ME);

  const handleLogout = () => {
    removeToken();
    client.resetStore();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
      <div />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <User className="h-4 w-4" />
          <span>{data?.me?.name}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  );
}
