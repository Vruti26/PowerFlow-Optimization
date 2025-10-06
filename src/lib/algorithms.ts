export type Edge = {
  u: number;
  v: number;
  weight: number;
};

// Disjoint Set Union (DSU) helper class
class DSU {
  parent: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }

  find(i: number): number {
    if (this.parent[i] === i) return i;
    return (this.parent[i] = this.find(this.parent[i]));
  }

  union(i: number, j: number): void {
    const rootI = this.find(i);
    const rootJ = this.find(j);
    if (rootI !== rootJ) {
      this.parent[rootI] = rootJ;
    }
  }
}

export function kruskalMST(
  grid: number[][]
): { mst: Edge[]; totalCost: number } {
  const numVertices = grid.length;
  const edges: Edge[] = [];

  for (let i = 0; i < numVertices; i++) {
    for (let j = i + 1; j < numVertices; j++) {
      if (grid[i][j] !== Infinity && grid[i][j] > 0) {
        edges.push({ u: i, v: j, weight: grid[i][j] });
      }
    }
  }

  edges.sort((a, b) => a.weight - b.weight);

  const dsu = new DSU(numVertices);
  const mst: Edge[] = [];
  let totalCost = 0;

  for (const edge of edges) {
    if (dsu.find(edge.u) !== dsu.find(edge.v)) {
      dsu.union(edge.u, edge.v);
      mst.push(edge);
      totalCost += edge.weight;
    }
  }

  return { mst, totalCost };
}
