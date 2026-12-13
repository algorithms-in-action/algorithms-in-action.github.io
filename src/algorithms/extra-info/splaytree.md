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

Geeks for Geeks Link: [**Splay Trees**][G4GLink]

[G4GLink]: https://www.geeksforgeeks.org/dsa/introduction-to-splay-tree-data-structure/

W3Schools Link (with rotation animation): [**AVL Trees**][W3Link]

[W3Link]: https://www.w3schools.com/dsa/dsa_data_avltrees.php

## Exercises/Exploration

Compare and contrast AVL trees and Splay trees.

Compare and contrast simple binary search trees and splay trees when the
input is sorted.  What is the complexity in each case?  Suppose we then
search for each key in order. What is the complexity in the BST case and
how are things different for splay trees?

Explore how splay trees adjust with repeated search operations. Given
any splay tree, can you come up with a strategy to turn it into a
"worst case" tree where no node has two children?  Given a worst case
tree, how does it behave if a sequence of "random" searches are
performed?

What applications are splay trees used in and why?

How can the code be modified to allow duplicate keys, in different tree
nodes? Assume that for equal keys, insertion ensures a duplicate is in the
right subtree.  Write search code that, given a key, returns the *list*
of all nodes that contain the key. When we find a node containing the key,
is it necessary to search the left subtree?

The AIA splay code is recursive.  What possible ways are there to write
a non-recursive version?  Would the resulting trees be identical if the
depth of the tree is even?  What if it is odd?

What alternative ways could insert and search be coded? Code a version
of insertion that uses a single traversal down the tree.

In the Geeks for Geeks insertion code (see link above)
inserts a key by splaying with the key then (because
there are no keys between the new key and the key in the root) the new
key can be inserted as a new root with minimal rearrangement of other
nodes and pointers (if the key already exists in the tree it will be in
the root and the insertion can be ignored). One child of the new root
node will be the old root node and the other child will be a child of
the old root node that has been moved (see the code for details).
Compare this with the more standard approach.


## Tarjan

Tarjan is known for his many contributions to computer science, 
which include the development of the dynamic data structures the 
Splay Tree and the Fibonacci Heap.  Tarjan developed the idea and 
mathematical rigor for amortized complexity analysis.  

Tarjan and colleagues applied amortized analysis to a number of 
existing data structures, and used the concept to develop and analyze 
two new self-adjusting data structures, the 
Splay Tree and the Fibonacci Heap.


## References

First publication of Splay trees:

Sleator, Daniel D.; Tarjan, Robert E. (1985). "Self-Adjusting Binary Search Trees". 
*Journal of the ACM.* *32* (3): 652–686. doi:10.1145/3828.3835.

Fibonacci heaps, another self-adjusting data structure with good amortized complexity:

Fredman, Michael Lawrence; Tarjan, Robert E.  (1987). "Fibonacci heaps and their 	
uses in improved network optimization algorithms". *Journal of the ACM*. 
*34* (3): 596–615.  doi:10.1145/28869.28874.

First publication of details of amortized complexity analysis:
	
Tarjan, Robert E. (1985). “Amortized Complexity Analysis”. 
*SIAM Journal on 	Algebraic and Discrete methods*. *6* (2): 306-318.


