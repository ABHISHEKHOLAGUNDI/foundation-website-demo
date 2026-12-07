import { createContext, useContext, useState, type ReactNode } from 'react';

interface ReviewModeContextValue {
  reviewMode: boolean;
  toggleReviewMode: () => void;
}

const ReviewModeContext = createContext<ReviewModeContextValue>({
  reviewMode: false,
  toggleReviewMode: () => {},
});

export function ReviewModeProvider({ children }: { children: ReactNode }) {
  const [reviewMode, setReviewMode] = useState(false);

  return (
    <ReviewModeContext.Provider
      value={{
        reviewMode,
        toggleReviewMode: () => setReviewMode((prev) => !prev),
      }}
    >
      {children}
    </ReviewModeContext.Provider>
  );
}

export function useReviewMode() {
  return useContext(ReviewModeContext);
}
