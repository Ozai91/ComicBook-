export async function submitToStore<T>(path: string, data: unknown): Promise<T> {
  const response = await fetch('/api/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Unable to save. Please try again.');
  return result as T;
}

export function formError(error: unknown) {
  return error instanceof Error ? error.message : 'Unable to save. Please try again.';
}
