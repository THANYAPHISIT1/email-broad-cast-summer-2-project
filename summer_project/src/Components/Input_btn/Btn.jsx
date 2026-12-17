import { useRef, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../utils/api';
import { validateBroadcast } from '../../utils/broadcastValidation';

function Btn({ handleNext, handlePrevious, currentIndex, totalSteps, broadcastName, email, selectedLevel, selectedTID, tag, blacklist, sqlDate, fromName, recipientEveryone }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // A ref blocks a second click that lands before React re-renders the disabled button.
  const submittingRef = useRef(false);

  const recipient = email || (selectedLevel ? selectedLevel.value : '') || recipientEveryone || '';

  const handleSubmit = async () => {
    if (submittingRef.current) return;

    const problem = validateBroadcast({ broadcastName, recipient, selectedTID, fromName });
    if (problem) {
      setErrorMessage(problem);
      return;
    }

    setErrorMessage('');
    submittingRef.current = true;
    setIsSubmitting(true);
    const authToken = localStorage.getItem('token');

    try {
      await axios.post(
        `${API_BASE_URL}/broadcasts`,
        {
          BName: broadcastName,
          BSchedule: sqlDate || '',
          BTag: tag,
          BFrom: fromName,
          BRecipient: recipient,
          TID: selectedTID,
          blacklist: blacklist || ''
        },
        {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        }
      );
      navigate('/');
    } catch (error) {
      const serverMessage = error?.response?.data?.message || error?.response?.data?.error;
      setErrorMessage(
        typeof serverMessage === 'string' && serverMessage
          ? `Could not create the broadcast: ${serverMessage}`
          : 'Could not create the broadcast. Please try again.'
      );
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-end ml-2">
      <div className="flex">
        <button
          type="button"
          className="mx-2 inline-block rounded bg-primary-100 px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-primary-700 transition duration-150 ease-in-out hover:bg-primary-accent-100 focus:bg-primary-accent-100 focus:outline-none focus:ring-0 active:bg-primary-accent-200"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          Prev
        </button>

        {currentIndex < totalSteps - 1 ? (
          <button
            type="button"
            className="inline-block rounded bg-primary px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]"
            onClick={handleNext}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="inline-block rounded bg-primary px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_#3b71ca] transition duration-150 ease-in-out hover:bg-primary-600 hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:bg-primary-600 focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] focus:outline-none focus:ring-0 active:bg-primary-700 active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.3),0_4px_18px_0_rgba(59,113,202,0.2)] dark:shadow-[0_4px_9px_-4px_rgba(59,113,202,0.5)] dark:hover:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:focus:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)] dark:active:shadow-[0_8px_9px_-4px_rgba(59,113,202,0.2),0_4px_18px_0_rgba(59,113,202,0.1)]"
            onClick={handleSubmit}
            disabled={isSubmitting}
            style={isSubmitting ? { opacity: 0.6, cursor: 'not-allowed' } : undefined}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        )}
      </div>
      {errorMessage && (
        <p role="alert" className="mt-2 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  );
}


export default Btn;