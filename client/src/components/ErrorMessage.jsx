import React from 'react';
export default function ErrorMessage({message,onRetry}){return <div role="alert" className="error-message">{message}{onRetry&&<button onClick={onRetry}>Retry</button>}</div>}
