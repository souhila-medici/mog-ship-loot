import { expect, test } from 'vitest';
import {
  denormalizePartDescriptor,
  isValidPartDescriptor,
  makeSubmarine,
  makeSubmarineParts,
  shortenPartDescriptor,
  splitPartDescriptor,
  subStats,
} from './submarine';

test('make part descriptor', () => {
  expect(makeSubmarineParts('S', 'C', 'Y', 'U')).toBe('SCYU');
  expect(makeSubmarineParts('S+', 'C', 'C+', 'U')).toBe('S+CC+U');
  expect(makeSubmarineParts('S+', 'C+', 'U+', 'Y+')).toBe('SCUY++');
});

test('descriptor validation', () => {
  expect(isValidPartDescriptor('dog')).toBe(false);
  expect(isValidPartDescriptor('SSSS')).toBe(true);
  expect(isValidPartDescriptor('S+C+W+U')).toBe(true);
  expect(isValidPartDescriptor('SCWU++')).toBe(true);
});

test('shorten part descriptor', () => {
  expect(shortenPartDescriptor('SSSS')).toBe('SSSS');
  expect(shortenPartDescriptor('S+S+S+S')).toBe('S+S+S+S');
  expect(shortenPartDescriptor('S+S+S+S+')).toBe('SSSS++');
});

test('denormalize part descriptor', () => {
  expect(denormalizePartDescriptor('SSSS')).toBe('SSSS');
  expect(denormalizePartDescriptor('SSSS+')).toBe('SSSS+');
  expect(denormalizePartDescriptor('SSSS++')).toBe('S+S+S+S+');
  expect(denormalizePartDescriptor('SCUW++')).toBe('S+C+U+W+');
});

test('splitting part descriptor', () => {
  expect(splitPartDescriptor('SSSS')).toStrictEqual(['S', 'S', 'S', 'S']);
  expect(splitPartDescriptor('SWYC')).toStrictEqual(['S', 'W', 'Y', 'C']);
  expect(splitPartDescriptor('S+WYC')).toStrictEqual(['S+', 'W', 'Y', 'C']);
  expect(splitPartDescriptor('SCYW+')).toStrictEqual(['S', 'C', 'Y', 'W+']);
  expect(splitPartDescriptor('W+C+U+Y+')).toStrictEqual([
    'W+',
    'C+',
    'U+',
    'Y+',
  ]);
});

// TODO: Check these again
test('submarine stats', () => {
  expect(subStats(makeSubmarine('', '', 'SSSY++', 105))).toStrictEqual({
    favor: 210,
    range: 185,
    retrieval: 235,
    speed: 165,
    surveillance: 155,
  });
  expect(subStats(makeSubmarine('', '', 'CUUC++', 105))).toStrictEqual({
    favor: 205,
    range: 155,
    retrieval: 145,
    speed: 185,
    surveillance: 255,
  });
  expect(subStats(makeSubmarine('', '', 'SYYC++', 101))).toStrictEqual({
    surveillance: 186,
    retrieval: 242,
    speed: 137,
    range: 147,
    favor: 200,
  });
  expect(subStats(makeSubmarine('', '', 'SYYC++', 102))).toStrictEqual({
    surveillance: 187,
    retrieval: 242,
    speed: 139,
    range: 149,
    favor: 200,
  });
  expect(subStats(makeSubmarine('', '', 'SYYC++', 103))).toStrictEqual({
    surveillance: 188,
    retrieval: 244,
    speed: 141,
    range: 151,
    favor: 202,
  });
  expect(subStats(makeSubmarine('', '', 'SYYC++', 104))).toStrictEqual({
    surveillance: 188,
    retrieval: 246,
    speed: 143,
    range: 153,
    favor: 204,
  });
});
