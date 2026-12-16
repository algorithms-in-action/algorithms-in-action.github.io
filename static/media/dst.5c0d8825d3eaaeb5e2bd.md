
<style>
a:link {
    color: #1e28f0;
}
a:visited{
    color: #3c1478;
}
a:hover{
    color: #1e288c;
}
</style>

## Extra Info

-----

Digital search trees are not widely used but learning about them is a
useful stepping stone between binary search trees and tries.

## Exercises/Exploration

For a BST, an "inorder" (or "LNR") traversal of the tree visits the nodes
in sorted order. Show that this is not the case for a DST. Are there
one or more subset of the nodes in a DST that are visited in sorted order?

Compare how BST and DST perform for sorted input.

Can you find an example list of insertions where DST results in a less
balanced tree than BST?

Suppose the order that bits were examined was reversed (so the *least*
significant bit was examined at the root, etc). What advantages and/or
disadvantages would this bring?


