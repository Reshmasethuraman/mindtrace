import axios from 'axios';

export const submitJournal = (content) => async (dispatch) => {
  try {
    // Step 1: Analyze sentiment from Flask
    const sentimentRes = await axios.post('http://127.0.0.1:5001/analyze', { text: content });
    const { sentiment, polarity } = sentimentRes.data;

    // Step 2: Save to MongoDB via Node API
    const res = await axios.post('http://localhost:5000/api/journal', {
      content,
      sentiment,
      polarity,
    });

    dispatch({ type: 'journal/ADD_ENTRY', payload: res.data });
  } catch (err) {
    console.error('Error submitting journal:', err);
  }
};
