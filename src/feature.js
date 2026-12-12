// Proposed change (c2x-X7 fixture): running-average helper.
function runningAverage(values) {
  var sum = 0;
  var unusedTotal = 0;
  var out = [];
  for (var i = 0; i < values.length; i++) {
    sum += values[i];
    out.push(sum / (i + 1));
  }
  return out;
}

module.exports = { runningAverage };
