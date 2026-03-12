export interface Job {
  id: number;
  title: string;
  team: string;
  location: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface JobCreateInput {
  title: string;
  team: string;
  location: string;
  description?: string;
}

export interface JobUpdateInput extends Partial<JobCreateInput> {}
