import { writeFileSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { createStatsSection } from './seed-stats.mjs';

const now = Date.now();

function card(question, answer) {
  return { id: randomUUID(), question, answer, createdAt: now };
}

function subsection(name, flashcards) {
  return { id: randomUUID(), name, flashcards };
}

function section(name, subsections) {
  return { id: randomUUID(), name, subsections };
}

const d1 = section('A-Level Edexcel Further Maths — Decision 1', [
  subsection('Algorithms & Flow Charts', [
    card(
      'What is an algorithm?',
      'A finite sequence of unambiguous step-by-step instructions carried out to solve a problem.'
    ),
    card(
      'What does it mean for an algorithm to be finite?',
      'It must terminate after a finite number of steps — it cannot run forever.'
    ),
    card(
      'What is a trace table used for?',
      'To record the values of variables at each step when tracing through an algorithm given as text or a flow chart.'
    ),
    card(
      'In a flow chart, what does a parallelogram represent?',
      'Input or output (data entering or leaving the algorithm).'
    ),
    card(
      'In a flow chart, what does a diamond represent?',
      'A decision — a yes/no or true/false branch.'
    ),
    card(
      'In a flow chart, what does a rectangle represent?',
      'A process or operation (e.g. assignment, calculation).'
    ),
    card(
      'What is the order (complexity) of an algorithm?',
      'A measure of how the run-time of an algorithm grows as the size of the problem increases.'
    ),
    card(
      'What is a heuristic algorithm?',
      'An algorithm that finds a good (but not necessarily optimal) solution, often used when finding the optimal solution is impractical (e.g. first-fit bin packing).'
    ),
  ]),

  subsection('Bubble Sort', [
    card(
      'Describe the bubble sort algorithm.',
      'Compare adjacent items in a list. If they are in the wrong order, swap them. Repeat passes through the list until no swaps are needed on a complete pass. Each pass moves the largest unsorted item to its correct position.'
    ),
    card(
      'When is a bubble sort complete?',
      'When a full pass produces no exchanges — even if the list appears sorted earlier, all comparisons on a pass must be made.'
    ),
    card(
      'What is a pass in bubble sort?',
      'One complete scan through the list comparing (and possibly swapping) adjacent pairs.'
    ),
    card(
      'What is the maximum number of passes needed to sort n items using bubble sort?',
      'n − 1 passes (the list is always sorted after at most n − 1 passes).'
    ),
    card(
      'What is the maximum number of comparisons in bubble sort for n items?',
      'n(n − 1) / 2 comparisons.'
    ),
    card(
      'In which direction should bubble sort be performed consistently?',
      'Always in one direction (either left-to-right or right-to-left) throughout all passes.'
    ),
  ]),

  subsection('Quick Sort', [
    card(
      'Describe the quick sort algorithm (Edexcel method).',
      '1. Choose the item at the midpoint of the list as the pivot.\n2. Write all items less than the pivot (keeping order) in a sub-list.\n3. Write the pivot.\n4. Write all items greater than the pivot (keeping order) in a sub-list.\n5. Repeat for each sub-list until all items are sorted.'
    ),
    card(
      'How do you find the midpoint position for quick sort when N is odd?',
      'Middle item position = ½(N + 1). E.g. for N = 9, the middle item is the 5th.'
    ),
    card(
      'How do you find the midpoint position for quick sort when N is even?',
      'Middle item position = ½(N + 2). E.g. for N = 6, the middle item is the 4th.'
    ),
    card(
      'What is a pivot in quick sort?',
      'The item selected from a sub-list to partition the remaining items into those less than and those greater than the pivot.'
    ),
    card(
      'How many pivots should be chosen per iteration in quick sort?',
      'One pivot per sub-list — not just one pivot for the entire list per iteration.'
    ),
    card(
      'Why is quick sort generally more efficient than bubble sort?',
      'It generally requires fewer comparisons because it partitions the list rather than comparing every adjacent pair repeatedly.'
    ),
  ]),

  subsection('Binary Search', [
    card(
      'What condition must a list satisfy before binary search can be used?',
      'The list must be ordered (sorted alphabetically or numerically).'
    ),
    card(
      'Describe the binary search algorithm.',
      '1. Find the midpoint of the current sub-list (same formula as quick sort).\n2. Compare the target with the midpoint item.\n3. If equal, the item is found.\n4. If the target is smaller, discard the upper half; if larger, discard the lower half (including the pivot).\n5. Repeat on the reduced sub-list until found or the sub-list is empty.'
    ),
    card(
      'What happens to the pivot item after each binary search comparison?',
      'It is discarded — it does not appear in the next sub-list unless it matches the target.'
    ),
    card(
      'What should you state at the end of a binary search?',
      'A clear conclusion: either the item was found and its position, or the item is not in the list.'
    ),
    card(
      'Why is binary search efficient?',
      'Each step halves the search space, so it finds items much faster than a linear search on large ordered lists.'
    ),
  ]),

  subsection('Bin Packing', [
    card(
      'What is the bin packing problem?',
      'Pack items of given sizes into the minimum number of bins, each of fixed capacity, without exceeding any bin\'s capacity.'
    ),
    card(
      'Describe the first-fit algorithm.',
      'Take items in the given order (left to right). Place each item in the first bin that has enough remaining capacity. Open a new bin if needed.'
    ),
    card(
      'Describe the first-fit decreasing (FFD) algorithm.',
      'Sort items into decreasing order of size, then apply the first-fit algorithm to the reordered list.'
    ),
    card(
      'Describe the full-bin (optimal combination) approach.',
      'Look for combinations of items that exactly fill a bin. Repeat to minimise the number of bins used. May yield an optimal solution.'
    ),
    card(
      'How do you find the lower bound on the number of bins needed?',
      'Lower bound = ⌈ (total size of all items) ÷ (bin capacity) ⌉ — round up to the nearest integer.'
    ),
    card(
      'How do you show a bin packing solution is optimal?',
      'Show that the number of bins used equals the lower bound, or demonstrate a full-bin combination that uses the minimum number of bins.'
    ),
    card(
      'What is a weakness of the first-fit algorithm?',
      'It is a heuristic — it does not guarantee an optimal solution and may leave significant wasted space in bins.'
    ),
    card(
      'What is a strength of first-fit decreasing over first-fit?',
      'Placing larger items first generally leads to fewer bins and less wasted space than first-fit on the original order.'
    ),
  ]),

  subsection('Graph Theory Definitions', [
    card('What is a vertex (node)?', 'A point in a graph representing a location, object, or event.'),
    card('What is an edge (arc)?', 'A line connecting two vertices, which may have a weight (length, cost, time, etc.).'),
    card(
      'What is the degree (order) of a vertex?',
      'The number of edges incident to that vertex. In a directed graph, split into in-degree and out-degree.'
    ),
    card(
      'What is a walk?',
      'A sequence of vertices where consecutive vertices are connected by an edge. Vertices and edges may be repeated.'
    ),
    card(
      'What is a trail?',
      'A walk in which no edge is repeated.'
    ),
    card(
      'What is a path?',
      'A walk in which no vertex is repeated.'
    ),
    card(
      'What is a cycle?',
      'A closed path — a path that starts and ends at the same vertex with no other repeated vertices.'
    ),
    card(
      'What is a tree?',
      'A connected graph with no cycles. A tree with n vertices has exactly n − 1 edges.'
    ),
    card(
      'What is a spanning tree?',
      'A subgraph that connects all vertices of a network, contains no cycles, and includes exactly n − 1 edges for n vertices.'
    ),
    card(
      'What is a minimum spanning tree (MST)?',
      'A spanning tree whose total edge weight is as small as possible.'
    ),
    card(
      'What is a connected graph?',
      'A graph in which there is a path between every pair of vertices.'
    ),
    card(
      'What is a simple graph?',
      'A graph with no loops (edges from a vertex to itself) and at most one edge between any pair of vertices.'
    ),
    card(
      'What is a complete graph Kn?',
      'A simple graph with n vertices where every pair of vertices is connected by an edge. It has n(n−1)/2 edges.'
    ),
    card(
      'What is a directed (digraph) network?',
      'A network where edges have a direction, shown by arrows. Travel is only permitted in the direction of the arrow.'
    ),
    card(
      'What is an isomorphic graph?',
      'Two graphs that have the same structure — the same number of vertices and the same connections — but may look different when drawn.'
    ),
    card(
      'What is a planar graph?',
      'A graph that can be drawn on a plane without any edges crossing.'
    ),
    card(
      'What is a Hamiltonian cycle?',
      'A cycle that visits every vertex exactly once and returns to the start.'
    ),
    card(
      'Minimum and maximum edges in a connected graph with n vertices?',
      'Minimum: n − 1 edges (a tree). Maximum: n(n − 1)/2 edges (complete graph Kn).'
    ),
  ]),

  subsection('Eulerian Graphs & Planarity', [
    card(
      'When is a graph Eulerian?',
      'When every vertex has even degree. The graph is traversable — you can travel along every edge exactly once and return to the start.'
    ),
    card(
      'When is a graph semi-Eulerian?',
      'When exactly two vertices have odd degree. You can traverse every edge exactly once but must start at one odd vertex and finish at the other.'
    ),
    card(
      'When is a graph neither Eulerian nor semi-Eulerian?',
      'When more than two vertices have odd degree — no route exists that traverses every edge exactly once.'
    ),
    card(
      'For which n is the complete graph Kn Eulerian?',
      'Kn is Eulerian when n is odd (every vertex has degree n−1, which is even when n is odd).'
    ),
    card(
      'State Euler\'s handshaking lemma.',
      'The sum of the degrees of all vertices in a graph equals twice the number of edges: Σ deg(v) = 2|E|.'
    ),
    card(
      'What is the planarity algorithm (Edexcel)?',
      '1. Identify a Hamiltonian cycle in the graph and draw it as a polygon.\n2. Try to draw all remaining edges inside (or outside) the polygon without crossings.\n3. If all remaining edges can be drawn without crossing, the graph is planar; otherwise it is non-planar.'
    ),
    card(
      'What problem is the route inspection problem linked to?',
      'Eulerian and semi-Eulerian graphs — finding a route that traverses every edge at least once.'
    ),
    card(
      'What is a traversable graph?',
      'A graph that can be drawn without lifting your pen and without retracing any edge (Eulerian or semi-Eulerian).'
    ),
  ]),

  subsection("Prim's Algorithm", [
    card(
      "State Prim's algorithm for finding a minimum spanning tree.",
      "1. Select any vertex as the starting tree.\n2. Add the cheapest edge that connects a vertex in the tree to a vertex not yet in the tree.\n3. Repeat until all vertices are in the tree.\n4. A spanning tree with n vertices has n − 1 edges."
    ),
    card(
      "How is Prim's algorithm applied from a distance matrix?",
      'Label rows/columns as vertices are added to the tree. At each step, select the minimum entry in the row/column of the most recently added vertex that connects to an unvisited vertex. Record edges in order.'
    ),
    card(
      "What must you show when using Prim's algorithm in an exam?",
      'The order in which edges are selected and the final list of edges (using edge notation like AB, not just vertex A).'
    ),
    card(
      "Does Prim's algorithm require sorting edges first?",
      'No — unlike Kruskal\'s, Prim\'s grows the tree from a starting vertex and does not need edges pre-sorted.'
    ),
    card(
      "What is a common mistake when using Prim's algorithm?",
      'Showing rejections (like Kruskal\'s) — Prim\'s only adds edges, it does not reject edges already in the tree.'
    ),
    card(
      "How many edges are in a spanning tree of n vertices?",
      'Exactly n − 1 edges.'
    ),
  ]),

  subsection("Kruskal's Algorithm", [
    card(
      "State Kruskal's algorithm for finding a minimum spanning tree.",
      "1. Sort all edges into ascending order of weight.\n2. Select the shortest edge that does not form a cycle with edges already selected.\n3. Repeat until the tree connects all vertices (n − 1 edges for n vertices)."
    ),
    card(
      "What must you show when using Kruskal's algorithm in an exam?",
      'Edges considered in order, clearly stating which are accepted or rejected (especially when rejection prevents a cycle).'
    ),
    card(
      'Do Prim\'s and Kruskal\'s algorithms always give the same MST weight?',
      'Yes — both find a minimum spanning tree with the same total weight (though the tree itself may differ if multiple MSTs exist).'
    ),
    card(
      'When is an edge rejected in Kruskal\'s algorithm?',
      'When adding it would create a cycle with edges already in the tree.'
    ),
    card(
      'Is sorting part of Kruskal\'s algorithm itself?',
      'The algorithm requires edges in order of weight, but if a question provides a pre-sorted list, you do not need to re-sort unless asked separately.'
    ),
  ]),

  subsection("Dijkstra's Algorithm", [
    card(
      "What does Dijkstra's algorithm find?",
      'The shortest path from a source vertex to every other vertex (or to a specific destination) in a network with non-negative edge weights.'
    ),
    card(
      "Describe Dijkstra's algorithm.",
      "1. Label the source vertex with final value 0.\n2. Working values = distance from source via known paths.\n3. Select the vertex with the smallest working value not yet finalised; make it final.\n4. Update working values of neighbours: if (final value of current) + (edge weight) < current working value, update it.\n5. Repeat until the destination is finalised (or all vertices are finalised)."
    ),
    card(
      'What are working values in Dijkstra\'s algorithm?',
      'Temporary labels showing the shortest distance found so far from the source to that vertex. Written in order as they are discovered.'
    ),
    card(
      'What are final values in Dijkstra\'s algorithm?',
      'Confirmed shortest distances from the source — once finalised, a vertex\'s label will not change.'
    ),
    card(
      'How do you find the actual shortest route after Dijkstra\'s algorithm?',
      'Backtrack from the destination: at each step, subtract the edge weight from the current final value and find a neighbour whose final value equals the result.'
    ),
    card(
      'Why must working values be written in order in the exam?',
      'Examiners use the order of working values to verify the algorithm was applied correctly.'
    ),
    card(
      'Can Dijkstra\'s algorithm be used on directed networks?',
      'Yes — only follow arcs in their permitted direction when updating working values.'
    ),
    card(
      'What is a common confusion with Dijkstra\'s algorithm?',
      'Treating it like a critical path forward pass — Dijkstra selects the minimum working value at each step, not the maximum.'
    ),
  ]),

  subsection("Floyd's Algorithm", [
    card(
      "What does Floyd's algorithm find?",
      'The shortest distance between every pair of vertices in a network (all-pairs shortest paths).'
    ),
    card(
      "Describe Floyd's algorithm.",
      'Start with a distance matrix (direct arc weights, ∞ if no direct arc, 0 on leading diagonal). For each intermediate vertex k in order, update: if d[i][k] + d[k][j] < d[i][j], replace d[i][j] with d[i][k] + d[k][j]. Repeat for all k.'
    ),
    card(
      'What is the initial Floyd\'s distance matrix setup?',
      'Entry (i, j) = weight of direct arc from i to j; use ∞ (or a large number) if no direct arc exists; diagonal entries = 0.'
    ),
    card(
      'What is the route matrix in Floyd\'s algorithm?',
      'A matrix recording the last intermediate vertex used on the shortest route between each pair, used to reconstruct actual paths.'
    ),
    card(
      "How does Floyd's algorithm differ from Dijkstra's?",
      "Dijkstra finds shortest paths from one source to all others. Floyd's finds shortest paths between all pairs of vertices. Floyd's handles negative weights (no negative cycles) but Edexcel networks typically use non-negative weights."
    ),
    card(
      'How many iterations does Floyd\'s algorithm need for n vertices?',
      'n iterations — one for each vertex as the allowed intermediate vertex.'
    ),
  ]),

  subsection('Route Inspection (Chinese Postman)', [
    card(
      'What is the route inspection problem (Chinese Postman Problem)?',
      'Find the shortest route that traverses every edge of a network at least once, starting and finishing at the same vertex.'
    ),
    card(
      'When can a route inspection route be found without repeating any edge?',
      'When the graph is Eulerian (all vertices have even degree) — simply traverse an Eulerian circuit.'
    ),
    card(
      'What do you do for route inspection on a semi-Eulerian graph?',
      'The route must start at one odd vertex and finish at the other. No edges need repeating, but you must identify the start and end vertices.'
    ),
    card(
      'What do you do for route inspection when a graph has 4 odd vertices?',
      '1. Identify the 4 odd vertices.\n2. Find the shortest path between each of the 3 possible pairings of odd vertices (3 distinct pairings).\n3. Add the pairing with minimum total repeat distance.\n4. Total route length = sum of all edges + repeat distance.'
    ),
    card(
      'How many distinct pairings are there for 4 odd vertices?',
      '3 distinct pairings: (A-B, C-D), (A-C, B-D), or (A-D, B-C).'
    ),
    card(
      'How do you find how many times a vertex appears in an optimal route?',
      'Degree of vertex ÷ 2, plus 1 for each time it is an endpoint of a repeated route (in semi-Eulerian cases).'
    ),
    card(
      'What is the maximum number of odd vertices in an Edexcel route inspection question?',
      'Four odd vertices.'
    ),
    card(
      'Who first studied the Chinese Postman Problem?',
      'Chinese mathematician Mei-Ko Kwan in 1962.'
    ),
  ]),

  subsection('Travelling Salesman Problem (TSP)', [
    card(
      'What is the classical travelling salesman problem?',
      'Find the shortest tour (cycle) visiting every vertex exactly once and returning to the start, on a complete network satisfying the triangle inequality.'
    ),
    card(
      'What is the practical travelling salesman problem?',
      'Find the shortest route visiting every vertex at least once and returning to the start, on a network that may not be complete.'
    ),
    card(
      'What is the triangle inequality?',
      'For any three vertices A, B, C: d(A,C) ≤ d(A,B) + d(B,C) — the direct route is never longer than going via an intermediate vertex.'
    ),
    card(
      'Describe the nearest neighbour algorithm for TSP.',
      'From the start vertex, repeatedly travel to the nearest unvisited vertex until all vertices are visited, then return to the start. Repeat with each vertex as the start and take the shortest tour found.'
    ),
    card(
      'How do you find an upper bound for TSP using the MST method?',
      'Find the minimum spanning tree (state which algorithm), double its weight, then look for shortcuts in the original network to reduce the tour length.'
    ),
    card(
      'How do you find a lower bound for TSP (residual MST method)?',
      'Delete each vertex (and its arcs) in turn. Find the MST of the remaining network. Add the two shortest arcs from the deleted vertex back to the remaining network. Repeat for all vertices; the highest value gives the best lower bound.'
    ),
    card(
      'How do you express the range containing the optimal TSP solution?',
      'Lower bound < optimal distance ≤ Upper bound, i.e. LB < d ≤ UB.'
    ),
    card(
      'When have you found an optimal TSP solution using bounds?',
      'When the lower bound equals the upper bound, or when the lower bound method produces a valid tour.'
    ),
    card(
      'What is a common mistake with the nearest neighbour algorithm?',
      'Confusing it with Prim\'s algorithm — nearest neighbour visits all vertices and returns to start; Prim\'s builds an MST without returning.'
    ),
    card(
      'How do you convert a practical TSP to a classical TSP?',
      'Convert the network to a complete network of shortest distances between all pairs of vertices (using Dijkstra\'s or inspection).'
    ),
  ]),

  subsection('Activity Networks & Precedence Tables', [
    card(
      'What is an activity in critical path analysis?',
      'A task that takes time (and possibly resources) to complete. Represented by an arc in an activity-on-arc network.'
    ),
    card(
      'What is an event in critical path analysis?',
      'The completion of one or more activities, represented by a node in the network.'
    ),
    card(
      'What is a precedence table (dependency table)?',
      'A table listing each activity and its immediate predecessors — the activities that must be completed directly before it can start.'
    ),
    card(
      'What does activity-on-arc (AoA) mean?',
      'Activities are shown on arcs (arrows) and events are shown on nodes (circles). This is the notation used by Edexcel.'
    ),
    card(
      'What is a dummy activity?',
      'An arc with zero duration (no time or cost) used to show logical dependencies that cannot otherwise be represented. Direction matters.'
    ),
    card(
      'When is a dummy needed in an activity network?',
      'When two activities share the same start and end events but one must precede another, or to preserve unique activity identification (each activity needs a unique start-end event pair).'
    ),
    card(
      'What is the source node?',
      'The start node (labelled 0) representing the beginning of the project.'
    ),
    card(
      'What is the sink node?',
      'The single end node representing project completion — there must be only one sink.'
    ),
    card(
      'What does a precedence table show — immediate or all predecessors?',
      'Only immediate (direct) predecessors, not indirect ones.'
    ),
  ]),

  subsection('Critical Path Analysis', [
    card(
      'What is the forward pass (early event times)?',
      'Work from the source node: Early event time at each node = maximum of (early time at previous node + activity duration) over all incoming activities.'
    ),
    card(
      'What is the backward pass (late event times)?',
      'Work from the sink node: Late event time at each node = minimum of (late time at next node − activity duration) over all outgoing activities.'
    ),
    card(
      'How do you find the earliest start time (EST) of an activity?',
      'EST = early event time at the activity\'s start node.'
    ),
    card(
      'How do you find the latest finish time (LFT) of an activity?',
      'LFT = late event time at the activity\'s end node.'
    ),
    card(
      'How do you find the latest start time (LST) of an activity?',
      'LST = LFT − activity duration.'
    ),
    card(
      'What is a critical activity?',
      'An activity where EST = LST (or equivalently earliest finish = latest finish). Any delay will delay the entire project.'
    ),
    card(
      'What is the critical path?',
      'The path through the network from source to sink consisting entirely of critical activities. It determines the minimum project completion time.'
    ),
    card(
      'What is the project completion time?',
      'The early event time (or late event time) at the sink node — the length of the critical path.'
    ),
    card(
      'Can there be more than one critical path?',
      'Yes — a project may have multiple critical paths of equal length.'
    ),
    card(
      'Can an activity connecting two critical events be non-critical?',
      'Yes — an activity between critical events may have float and therefore not be critical itself.'
    ),
  ]),

  subsection('Total Float, Gantt Charts & Scheduling', [
    card(
      'What is total float?',
      'The amount of time an activity can be delayed without delaying the project completion time.'
    ),
    card(
      'State the formula for total float.',
      'Total float = Latest finish time − Duration − Earliest start time\n= LFT − duration − EST\n= LST − EST'
    ),
    card(
      'What is the total float of a critical activity?',
      'Zero — critical activities have no float.'
    ),
    card(
      'What is a Gantt (cascade) chart?',
      'A bar chart showing the earliest and latest start/finish times for each activity, illustrating how much each activity can be delayed (float shown as empty space).'
    ),
    card(
      'What do Gantt charts NOT show?',
      'Dependencies between activities — read them alongside the activity network or precedence table.'
    ),
    card(
      'How do you find the lower bound on workers needed?',
      'Lower bound = ⌈ (sum of activity durations) ÷ (project completion time) ⌉ — but this may overestimate as it ignores overlap; use a scheduling diagram for accuracy.'
    ),
    card(
      'In scheduling, if a worker has a choice of activities, which is chosen?',
      'The activity with the lowest latest finish time (LFT) is usually assigned first.'
    ),
    card(
      'What must you show when calculating total float in an exam?',
      'All three values used: LFT, duration, and EST (or equivalent). Stating only the float value loses marks.'
    ),
  ]),

  subsection('Linear Programming', [
    card(
      'What is a decision variable in linear programming?',
      'A variable (usually x and y) representing a quantity to be determined, such as the number of items to produce.'
    ),
    card(
      'What is an objective function?',
      'The linear expression to be maximised or minimised (e.g. profit P = 3x + 5y).'
    ),
    card(
      'What is a constraint in linear programming?',
      'A linear inequality (or equation) limiting the values of decision variables, often representing resource limits.'
    ),
    card(
      'What is the feasible region?',
      'The region on a graph satisfying all constraints simultaneously, including non-negativity (x ≥ 0, y ≥ 0).'
    ),
    card(
      'Describe the vertex method for solving LP graphically.',
      'Find the feasible region, identify all corner points (vertices), evaluate the objective function at each vertex, and select the best value (maximum or minimum as required).'
    ),
    card(
      'Describe the objective line (ruler) method for solving LP graphically.',
      'Draw a line representing the objective function (e.g. P = 3x + 5y). Slide it in the direction of increasing (max) or decreasing (min) objective value, parallel to itself, until it last touches the feasible region. The optimal value occurs at the last vertex touched.'
    ),
    card(
      'When is an integer solution required in LP?',
      'When the context requires whole numbers only (e.g. number of items, people, or machines cannot be fractional).'
    ),
    card(
      'How do you find an integer optimal solution graphically?',
      'After finding the feasible region, test integer coordinate points within the region (especially near the LP optimum) and evaluate the objective function to find the best integer solution.'
    ),
    card(
      'What are slack variables?',
      'Non-negative variables added to convert ≤ constraints into equations (e.g. x + y ≤ 10 becomes x + y + s = 10, s ≥ 0). Slack represents unused resource.'
    ),
    card(
      'What does slack represent in context?',
      'The amount of a resource that is not used at the optimal solution.'
    ),
  ]),
]);

const stats = createStatsSection(card, subsection, section);

const data = { sections: [d1, stats] };

const outDir = path.resolve('data');
mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'flashcards.json');
writeFileSync(outFile, JSON.stringify(data, null, 2), 'utf-8');

const d1Cards = d1.subsections.reduce((a, s) => a + s.flashcards.length, 0);
const statsCards = stats.subsections.reduce((a, s) => a + s.flashcards.length, 0);
console.log(
  `Written 2 sections (${d1.subsections.length + stats.subsections.length} subsections, ${d1Cards + statsCards} flashcards) to ${outFile}`
);
