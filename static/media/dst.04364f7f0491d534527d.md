# Digital Search Tree

A **digital search tree (DST)** is very similar to a binary search tree,
but the ordering of nodes differs.  Rather than comparing the value
of keys to determine if we go left or right as we traverse down the
tree, individual bits (in the search/insert key) are examined instead.
In AIA, the number of bits is assumed to be the number of bits required
to represent the largest input value, and this limits the maximum depth
of the tree.

## Insertion

DST insertion traverses down the tree starting from the root. It
goes to the left or right at each stage, depending on a bit in the
key being inserted. When the edge of the tree is reached we add a new
leaf containing the inserted key.  At the root the most significant bit
is used, at the next level the next most significant bit is used, and
so on.  For a zero bit the left branch is taken and for a one bit the
right branch is taken.  In the iterative coding here we keep track of
the current subtree, c, and also its parent, p (which is highlighted in
the animation). The traversal terminates when c becomes an Empty subtree
and the new node is then inserted as a child of p.

## Search

DST search traverses down the tree starting from the root. At each stage
it compares the key we are searching for with the key in the node.  If
they are equal the search stops sucessfully.  Otherwise we go to the left
or right, depending on the bit in the search key, and continue. If
we reach an Empty subtree the search terminates unsucessfully.

### Duplicate keys

The AIA code ignores insertion of keys that already exist in the tree.
DSTs cannot support duplicate keys because the number of levels in the
tree is limited by the number of bits in keys. If duplicate keys are
required, each node can have a single key plus a list of values
associated with that key.

## Complexity

For both insertion and search, the complexity is bounded by the
number of bits in keys and this is typically assumed to be constant.
However, with a constant number of bits in keys the number of distinct
keys is bounded, so this cannot be fairly compared with data structures
that allow an unbounded number of keys.

