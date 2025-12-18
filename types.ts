
export interface TaskAction {
  task: string;
  priority: string;
  time: string;
  technique: string;
}

export interface KMSResponse {
  diagnosis: string;
  solution: string;
  worksheet: TaskAction[];
  mindsetTip: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  data?: KMSResponse;
}
