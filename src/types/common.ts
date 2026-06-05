export interface FormBase {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: any;
  name: string;
  label?: string;
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export type PaginatedResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta: {
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
