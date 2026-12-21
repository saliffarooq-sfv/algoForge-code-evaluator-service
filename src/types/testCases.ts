export type TestCase = {
  input: string;
  output: string;
  language: string;
  code: string;
  timeLimit: number;
  memoryLimit: number;
};

export type TestCases = TestCase[];
