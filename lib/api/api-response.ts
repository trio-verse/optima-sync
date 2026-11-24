export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  status: number;
  error?: string;
  details?: unknown;
};

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
  }
}
export async function unwrap<T>(request: Promise<ApiResponse<T>>): Promise<T> {
  const r = await request;
  if (!r.success) throw new ApiRequestError(r.error, r.status, r.details);
  return r.data;
}
