import { useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_CHAT_HISTORY, GET_COLLECTION } from '../graphql/queries';
import { ASK_QUESTION } from '../graphql/mutations';
import ChatWidget from '../components/ChatWidget';

export default function Chat() {
  const { collectionId } = useParams<{ collectionId: string }>();

  const { data: colData } = useQuery(GET_COLLECTION, {
    variables: { id: collectionId },
  });

  const { data: chatData, refetch } = useQuery(GET_CHAT_HISTORY, {
    variables: { collectionId },
  });

  const [askQuestion, { loading }] = useMutation(ASK_QUESTION, {
    onCompleted: () => refetch(),
  });

  const handleSend = (question: string) => {
    askQuestion({ variables: { collectionId, question } });
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Chat with {colData?.collection?.name || 'Collection'}
        </h1>
        <p className="text-sm text-gray-500">
          Ask questions about the documents in this collection
        </p>
      </div>
      <ChatWidget
        messages={chatData?.chatHistory || []}
        onSend={handleSend}
        loading={loading}
      />
    </div>
  );
}
