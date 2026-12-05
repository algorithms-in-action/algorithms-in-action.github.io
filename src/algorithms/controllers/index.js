// Several algorithms initially had different "modes", eg insert and
// search; we are moving away from that because it didn't allow
// interleaved operations such as building a tree, performing a search
// then inserting more nodes (important for splay trees, for example).
// It also made a bunch of things more complicated, though it did have
// the advantage of reducing the pseudocode size for each mode.
// The current approach allows (eg) '?' prefixing keys to indicate
// search and there is just a single mode, but there is lots of legacy
// stuff around that might one day be cleaned up.

// Binary tree stuff is a bit more complicated than other things
export { default as binaryTreeInsertion } from './binaryTreeInsertion';
// NOTE: BST search uses AVL Tree search code, which is the simple
// iterative coding
// export { default as binaryTreeSearch } from './binaryTreeSearch';
export { default as AVLTreeSearch } from './AVLTreeSearch';
// The following all use shared code (so the recursion etc is visualised in
// the same way) and the same controller run with different flags etc.
// Control flow etc is all a bit tricky to figure out - good luck
// (I might try to document things better if/when I get a clearer picture)
export { default as AVLTreeInsertion } from './AVLTreeInsertion';
export { default as BSTrecInsertion} from './BSTrecInsertion'
export { default as BSTrecSearch} from './BSTrecSearch'
export { AVLTreeOperations, BSTOperations, BSTrecOperations } from './treeOperations';
// splay trees also use some of the same code but (currently) a separate
// controller
export { default as splaytreeInsertion } from './splaytreeInsertion.js';
export { default as splaytreeSearch } from './splaytreeSearch.js';

// Back to simpler stuff... (there is some shared code in some of these,
// often in a separate file such as msort_shared.js)

export { default as heapSort } from './heapSort';
export { default as quickSort } from './quickSort';
export { default as quickSortM3 } from './quickSortM3';
export { default as msort_arr_td } from './msort_arr_td';
export { default as MSDRadixSort } from './MSDRadixSort';
export { default as straightRadixSort } from './straightRadixSort';
export { default as msort_lista_td } from './msort_lista_td';
export { default as msort_arr_bup } from './msort_arr_bup';
export { default as msort_arr_nat } from './msort_arr_nat';
export { default as transitiveClosure } from './transitiveClosure';
export { default as bruteForceStringSearch } from './bruteForceStringSearch';
export { default as horspoolStringSearch } from './horspoolStringSearch';
export { default as unionFindUnion } from './unionFindUnion';
// unionFindUnion now supports union and find but imports content from
// unionFindFind.js separately (probably should move code and delete)
// export { default as unionFindFind } from './unionFindFind';
export { default as TTFTreeInsertion } from './TTFTreeInsertion';
export { default as TTFTreeSearch } from './TTFTreeSearch';
export { default as dijkstra } from './dijkstra';
export { default as AStar } from './AStar';
export { default as BFS } from './BFS';
export { default as DFS } from './DFS';
export { default as DFSrec } from './DFSrec';
export { default as prim_old } from './prim_old';
export { default as prim } from './prim';
export { default as kruskal } from './kruskal';
export { default as HashingInsertion } from './HashingInsertion';
export { default as HashingSearch } from './HashingSearch';
export { default as HashingDelete } from './HashingDelete';
export { default as HashingChainingInsertion} from './HashingChainingInsertion'
export { default as isort} from './isort'
export { default as msort_list_td} from './msort_list_td'
export { default as gwrap} from './gwrap'
export { default as selectionSort } from './selectionSort';
export { default as convHullDCFind } from './convHullDCFind.js';
export { default as grahamScan_find } from './grahamScan_find.js';
export { default as test_pseudocode } from './test_pseudocode.js';
export { default as floydwarsh } from './floydwarsh.js';
export { default as trie } from './trie.js';
export { default as dstInsertion } from './dstInsertion.js';
export { default as dstSearch } from './dstSearch.js';
export { default as msort_list_bup } from './msort_list_bup.js';

