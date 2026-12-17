// API pública da feature. Outras partes do app importam somente daqui.
export type { GetWords } from './application';
export { createGetWords } from './application';
export type { Word } from './domain';
export { createHttpWordRepository } from './infrastructure';
export {
  ClearHistoryButton,
  LoadMoreBar,
  WordCard,
  WordCardSkeleton,
  WordList,
} from './presentation/components';
export type { VocabularyDependencies } from './presentation/dependencies';
export { VocabularyDependenciesProvider } from './presentation/dependencies';
export type { UseWordsResult } from './presentation/hooks/useWords';
export { isWordHistoryKey, useWords, wordKeys } from './presentation/hooks/useWords';
