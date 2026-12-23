import { Fragment } from 'react';

type PhrasesProps = {
  parts: string[];
  separator?: string;
};

/**
 * Keeps each phrase on one line where it fits. Thai has no spaces inside a
 * phrase, and the browser may otherwise break one in the middle of a word.
 */
export const Phrases = ({ parts, separator = '' }: PhrasesProps) => parts.map((part, index) => (
  <Fragment key={part}>
    {index > 0 && ' '}
    <span className="inline-block">{index < parts.length - 1 ? `${part}${separator}` : part}</span>
  </Fragment>
));
