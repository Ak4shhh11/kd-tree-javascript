// Node K-D Tree
class KDNode {
  constructor(point, axis, left = null, right = null) {
    this.point = point; // [x, y]
    this.axis = axis;   // 0 untuk x, 1 untuk y
    this.left = left;
    this.right = right;
  }
}

// Fungsi membangun K-D Tree
function buildKDTree(points, depth = 0) {
  if (points.length === 0) return null;

  let axis = depth % 2; // 2 dimensi (x,y)

  // sort berdasarkan axis
  points.sort((a, b) => a[axis] - b[axis]);

  let medianIndex = Math.floor(points.length / 2);

  return new KDNode(
    points[medianIndex],
    axis,
    buildKDTree(points.slice(0, medianIndex), depth + 1),
    buildKDTree(points.slice(medianIndex + 1), depth + 1)
  );
}

// Hitung jarak Euclidean
function distance(p1, p2) {
  let dx = p1[0] - p2[0];
  let dy = p1[1] - p2[1];
  return Math.sqrt(dx * dx + dy * dy);
}

// Nearest Neighbor Search
function nearestNeighbor(node, target, best = null) {
  if (node === null) return best;

  let d = distance(target, node.point);
  let bestDistance = best ? distance(target, best) : Infinity;

  if (d < bestDistance) {
    best = node.point;
  }

  let axis = node.axis;
  let nextBranch = null;
  let otherBranch = null;

  if (target[axis] < node.point[axis]) {
    nextBranch = node.left;
    otherBranch = node.right;
  } else {
    nextBranch = node.right;
    otherBranch = node.left;
  }

  best = nearestNeighbor(nextBranch, target, best);

  if (Math.abs(target[axis] - node.point[axis]) < distance(target, best)) {
    best = nearestNeighbor(otherBranch, target, best);
  }

  return best;
}

// CARA PEMAKAIAN

let points = [
  [2, 3],
  [5, 4],
  [9, 6],
  [4, 7],
  [8, 1],
  [7, 2]
];

let kdTree = buildKDTree(points);

let target = [9, 2];
let nearest = nearestNeighbor(kdTree, target);

console.log("Titik target:", target);
console.log("Titik terdekat:", nearest);
