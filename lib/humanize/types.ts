export type HumanizeOptions = {
  referenceText?: string;
  toneDesc?: string;
  openingExample?: string;
};

export type HumanizeResult = {
  text: string;
  inputWords: number;
  outputWords: number;
};
