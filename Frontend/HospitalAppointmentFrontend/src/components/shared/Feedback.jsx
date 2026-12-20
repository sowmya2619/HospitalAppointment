export function Loading() {
  return <div className="text-center py-5"><div className="spinner-border text-primary" role="status" /><p className="mt-2 text-muted">Loading...</p></div>;
}

export function ErrorMessage({ message }) {
  return message ? <div className="alert alert-danger" role="alert">{message}</div> : null;
}

export function SuccessMessage({ message }) {
  return message ? <div className="alert alert-success" role="alert">{message}</div> : null;
}

export function getErrorMessage(error) {
  return error?.response?.data?.message || error?.response?.data || error?.message || "Something went wrong. Please try again.";
}
