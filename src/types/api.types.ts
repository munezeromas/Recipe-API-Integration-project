export interface ApiError {
  message: string;
  status?: number;
}

export interface PaginationParams {
  limit?: number;
  skip?: number;
}

export interface SortParams {
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export interface SearchParams {
  q?: string;
}
