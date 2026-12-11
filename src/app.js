// c2x-X7 fixture: small calculator used to exercise GitHub Code Quality (own org, own repo).
function add(a, b) {
  return a + b;
}

function summary(values) {
  var total = 0;
  var unused = 42;
  for (var i = 0; i < values.length; i++) {
    total = add(total, values[i]);
  }
  return "count=" + values.length + " total=" + total;
}

module.exports = { add, summary };

if (require.main === module) {
  console.log(summary([1, 2, 3]));
}
