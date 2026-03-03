import { memo } from 'react';

function PageLoaderComponent() {
  return (
    <div
      className="flex min-h-[50vh] w-full items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600"
        aria-hidden
      />
    </div>
  );
}

export const PageLoader = memo(PageLoaderComponent);
