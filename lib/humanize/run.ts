import { createHumanizerSystemPrompt } from "./prompt";
import { callLLM, wordCount, DEFAULT_REFERENCE_TEXT } from "./llm";
import type { HumanizeOptions, HumanizeResult } from "./types";

export async function humanize(
  input: string,
  options?: HumanizeOptions
): Promise<HumanizeResult> {
  const inputWords = wordCount(input);
  const trimmed = input.trim();
  if (!trimmed) return { text: "", inputWords: 0, outputWords: 0 };

  const referenceText = options?.referenceText ?? DEFAULT_REFERENCE_TEXT;
  const systemPrompt = createHumanizerSystemPrompt(
    referenceText,
    options?.toneDesc,
    options?.openingExample
  );
  const text = await callLLM(systemPrompt, trimmed);
  return { text, inputWords, outputWords: wordCount(text) };
}
