/**
 * Merge overlapping or close time ranges based on a threshold
 * @param {Array<[number, number]>} ranges - array of [start, end] timestamps
 * @param {number} threshold - max gap (ms) to consider as continuous
 * @returns {Array<[number, number]>} merged, sorted time ranges
 */

function mergeTimeRanges(ranges, threshold) {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // sort ranges by start time
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [start, end] = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];

    // merge if overlap or small gap within threshold
    if (nextStart <= end + threshold) {
      end = Math.max(end, nextEnd);
    } else {
      merged.push([start, end]);
      start = nextStart;
      end = nextEnd;
    }
  }

  merged.push([start, end]);
  return merged;
}

module.exports = { mergeTimeRanges };
