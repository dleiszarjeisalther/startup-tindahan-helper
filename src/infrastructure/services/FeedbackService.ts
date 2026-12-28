import { supabaseFetch } from './LicensingService';

export interface SubmitFeedbackInput {
  category: string;
  rating: number;
  title: string;
  message: string;
}

export class FeedbackSubmissionError extends Error {
  constructor() {
    super('Feedback submission was rejected.');
    this.name = 'FeedbackSubmissionError';
  }
}

export async function submitFeedback(input: SubmitFeedbackInput): Promise<void> {
  const response = await supabaseFetch('feedback_submissions', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({
      name: 'Anonymous Suki',
      category: input.category,
      rating: input.rating,
      title: input.title,
      message: input.message,
    }),
  });

  if (!response.ok) {
    throw new FeedbackSubmissionError();
  }
}
