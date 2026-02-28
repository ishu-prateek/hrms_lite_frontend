// function ErrorMessage({ message, onRetry }) {
//   return (
//     <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
//       <div className="text-red-600 mb-2">
//         <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//         </svg>
//       </div>
//       <h3 className="text-lg font-semibold text-red-800 mb-2">Error</h3>
//       <p className="text-red-600 mb-4">{message}</p>
//       {onRetry && (
//         <button
//           onClick={onRetry}
//           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
//         >
//           Try Again
//         </button>
//       )}
//     </div>
//   );
// }

// export default ErrorMessage;
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center shadow-sm">
      <div className="text-red-600 mb-4 text-4xl">⚠️</div>

      <h3 className="text-lg font-semibold text-red-800 mb-2">
        Something went wrong
      </h3>

      <p className="text-red-600 mb-6">
        {message}
      </p>

      {onRetry && (
        <Button variant="danger" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;