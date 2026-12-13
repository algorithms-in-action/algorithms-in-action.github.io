import Denque from 'denque';

/*
    File contains functions that build an input 
    for the parameter pane, for example some functions
    create sorted arrays for when the sorted button
    on sort algorithm parameter panes are clicked.
*/

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const genRandNumList = (num, min, max) => {
  const list = [];
  for (let x = 0; x < num; x += 1) {
    list.push(getRandomInt(min, max));
  }
  return list;
};

/**
 * Generate a list of unique random numbers given size.
 * @param {*} num the length of the list to generate.
 * @param {*} min the minimum value of the random number.
 * @param {*} max the maximum value of the random number.
 * @returns the generated list.
 */
export const genUniqueRandNumList = (num, min, max) => {

  const set = new Set();
  while (set.size < num) {
    set.add(getRandomInt(min, max));
  }
  return Array.from(set);
};

//generates unique lists and adds 2 successful searches and 1 unsuccessful search
export const genUniqueRandSearchList = (num, min, max) => {
  const NUMSUCCESSFULSEARCH = 2;

  /*make random unique set and copy it, searches only added to result,
    set holds only input nums to prevent a search to be selected by random
    instead of a value*/
  const set = genUniqueRandNumList(num,min,max);
  const result = [...set];

  //iterates twice for 2 successful searches
  for (let i = 0; i < NUMSUCCESSFULSEARCH; i+=1){
    //gets a random index from list and its key
    const index = Math.floor(Math.random() * set.length);
    const randKey = set[index];
    const currIndex = result.indexOf(randKey);

    /*makes random index to splice into guaranteed to be after original value
      so search is guaranteed to be successful*/
    let searchIndex = Math.floor(Math.random() * (result.length - currIndex)) + (currIndex + 1);
    // ensure we do a few inserts before a search
    searchIndex = Math.max(searchIndex, 5);
    result.splice(searchIndex, 0, `?${randKey}`);
  }

  /*gets a random index and its key like successful searches but inserts
    before original value, and since list is unique, is guaranteed to be unsuccessful
    search*/

  const failIndex = Math.floor(Math.random() * set.length);
  const randFailKey = set[failIndex];
  const currIndex = result.indexOf(randFailKey);
  let searchFailIndex = Math.floor(Math.random() * (currIndex))+1;
  // ensure we do a few inserts before a search
  searchFailIndex = Math.max(searchFailIndex, 5);

  result.splice(searchFailIndex, 0, `?${randFailKey}`);

  //return modfied list with added search queries
  return result;
};

/**
 * Sort insert operations numerically, then randomly merge search operations
 * back into the list without changing the searches' relative order.
 */
export const sortAndInterleaveSearches = (operations) => {
  const operationList = Array.isArray(operations)
    ? operations
    : operations.split(',');
  const insertions = operationList
    .filter((operation) => !String(operation).startsWith('?'))
    .sort((a, b) => Number(a) - Number(b));
  const searches = operationList
    .filter((operation) => String(operation).startsWith('?'));
  const result = [];
  let insertionIndex = 0;
  let searchIndex = 0;

  while (insertionIndex < insertions.length && searchIndex < searches.length) {
    const insertionsRemaining = insertions.length - insertionIndex;
    const searchesRemaining = searches.length - searchIndex;
    const chooseInsertion = Math.random()
      < insertionsRemaining / (insertionsRemaining + searchesRemaining);

    if (chooseInsertion) {
      result.push(insertions[insertionIndex]);
      insertionIndex += 1;
    } else {
      result.push(searches[searchIndex]);
      searchIndex += 1;
    }
  }

  return result
    .concat(insertions.slice(insertionIndex))
    .concat(searches.slice(searchIndex));
};

export const balancedAndInterleaveSearches = (operations) => { 
  const operationList = Array.isArray(operations) ? operations : operations.split(',');

  // Balance insertions values only
  const insertions = operationList.filter((operation) => !String(operation).startsWith('?')).map(Number).sort((a, b) => a - b);
  // Filter out search values 
  const searches = operationList.filter((operation) => String(operation).startsWith('?'))

  const balancedInserts = balanceBSTArray(insertions); 
  const res = [];

  let insertIdx = 0;
  let searchIdx = 0;

  while( insertIdx < balancedInserts.length || searchIdx < searches.length){
    if(insertIdx < balancedInserts.length){
      res.push(balancedInserts[insertIdx]);
      insertIdx += 1;
    }
    
    if(searchIdx < searches.length){
      res.push(searches[searchIdx]);
      searchIdx += 1;
    }
  }

  return res;
}

export const quicksortPerfectPivotArray = (minA, maxA) => {
  function idealOrder(min, max, v, step) {
    if (max <= min) {
      return [];
    }
    const midDivider = Math.floor(((max - min) / 2) + min);
    const left = idealOrder(min, midDivider - step, v, step);
    const right = idealOrder(midDivider + step, max, -1, step);

    if (v === 1) {
      return left.concat(right).concat([midDivider]);
    }
    return [midDivider].concat(left).concat(right);
  }
  return idealOrder(minA, maxA, 1, 2);
};

/**
 * Populate the Column array, see React-Table API
 * https://react-table.tanstack.com/docs/quick-start
 * @param {number} len size of the matrix
 * @return array of object
 */
export const makeColumnArray = (len) => {
  const arr = [];
  for (let i = 0; i < len; i += 1) {
    arr.push({
      Header: i + 1,
      accessor: `col${i}`, // accessor is the "key" in the data,
    });
  }
  return arr;
};

/**
 * Return XY columns for new params user interface
 * @return array of object
 */

export const makeColumnCoords = () => {
  const arr = [];
  arr.push({Header: 'X', accessor: `col${0}`,});
  arr.push({Header: 'Y', accessor: `col${1}`,});

  return arr;
};


// XXX OLD version - could probably delete now
/**
 * Populate the data cells, see React-Table API
 * https://react-table.tanstack.com/docs/quick-start
 * @param {number} len size of the matrix
 * @param min
 * @param max
 * @param symmetric
 * @return array of object
 */
// Create random-ish edge matrix
// Was called with min=max=1 so we get a complete graph every time -
// visually confusing! Best arrange things so we have a small number of
// edges per node (2-3 seems reasonable), so we could use size + random
// number to determine if there is an edge and min&max (or 1) to get edge
// length if there is one. To make sure we have a connected graph we could
// force node n to be connected to node n+1
export const makeWeightsOld = (len, min, max, symmetric, unweighted) => {
  const rows = [];
  if (symmetric) {
    for (let i = 0; i < len; i += 1) {
      const row = [];
      for (let j = 0; j < len; j += 1) {
        let val = 0; // i === j
        if (j < i) {
          val = rows[j][i];
        } else if (i !== j) {
          val = getRandomInt(min, max);
          if (unweighted) {
            val = val > 0 ? 1 : 0;  // If unweighted, force the value to be either 0 or 1.
          }
        }
        row.push(val);
      }
      rows.push(row);
    }
  }
  let arr = [];
  for (let i = 0; i < len; i += 1) {
    const data = {};
    for (let j = 0; j < len; j += 1) {
      let value = symmetric
        ? `${rows[i][j]}`
        : `${getRandomInt(min, max)}`;
      if (unweighted) {
        value = parseInt(value, 10) > 0 ? '1' : '0'; // If unweighted, force the value to be either 0 or 1.
      }
      if (i === j && !symmetric) {
        value = '1';
      }
      data[`col${j}`] = value;
    }
    arr.push(data);
  }
  if (len === 4 && symmetric !== true) { // XXX WTF?
    arr = [
      {
        col0: '1',
        col1: '0',
        col2: '0',
        col3: '1',
      },
      {
        col0: '1',
        col1: '1',
        col2: '0',
        col3: '1',
      },
      {
        col0: '1',
        col1: '1',
        col2: '1',
        col3: '0',
      },
      {
        col0: '0',
        col1: '0',
        col2: '1',
        col3: '1',
      },
    ];
  }
  return arr;
};

/**
 * Populate the data cells, see React-Table API
 * https://react-table.tanstack.com/docs/quick-start
 * @param {number} len size of the matrix
 * @param min
 * @param max
 * @param symmetric
 * @return array of object
 */
// Attempt at better version of random graph. Makes sure a connected
// graph is returned. Attempt to limit degree of nodes (still tends to
// be a bit sparse for a small number of nodes and perhaps a bit dense
// for a large number - could make some adjustments.  Could be nice for
// this to have the X-Y coordinates passed in; currently they are done
// independently, which limits things somewhat.
export const makeWeights = (len, min, max, symmetric, unweighted, circular=false) => {
  const rows = [];

  // get pseudo-random len*len edge matrix
  // Try to get average degree around 3, edges being more likely between
  // nodes with similar numbers; lower degree for circular graphs
  let diffMult = 4; // magic number for random edge generation
  let sub = 6; // magic number for random edge generation
  if (circular) {
    diffMult = 3 ; // larger means fewer edges between close nodes
    sub = 0; // smaller means fewer edges in total
  }
  for (let i = 0; i < len; i += 1) {
    let row = [];
    let edgeCount = 0;
    let tries = 0; // we try several times to get 0<edgeCount<5 then give up
    do {
      tries++;
      row = [];
      edgeCount = 0; // edge count for this node/row
      for (let j = 0; j < len; j += 1) {
        let val = 0;
        if (j < i && symmetric) {
          val = rows[j][i];
        } else if (i == j) {
          // XXX using symmetric flag to determine if leading
          // diagonal is 1 or 0 is a bit sus but thats what earlier
          // code did...
          val = (symmetric? 0 : 1);
          // always have an edge between i and i+1 to make sure graph is
          // connected, unless its circular
        } else if (j == i+1 && !circular) {
          val = (unweighted? 1: getRandomInt(min, max));
          // else determine if we want an edge between i and j
          // - if i&j differ more we reduce likelihood
        } else if (Math.random() < 0.75**(Math.abs(i-j)*diffMult - sub)) {
          val = (unweighted? 1: getRandomInt(min, max));
        }
        if (val > 0) edgeCount++;
        row.push(val);
      }
      // console.log('try ' + tries + 'edgeCount = ' + edgeCount);
    } while (tries < 40 && (edgeCount === 0 && !circular || edgeCount > 4) && len > 1)
    // console.log('row' + i + ': ' + row);
    rows.push(row);
  }
  let arr = [];
  for (let i = 0; i < len; i += 1) {
    const data = {};
    for (let j = 0; j < len; j += 1) {
      data[`col${j}`] = `${rows[i][j]}`;
    }
    arr.push(data);
  }
  return arr;
}


// Create len random-ish XY coordinates in range min to max for
// Euclidean graphs
export const makeXYCoords = (len, min, max, circular=false) => {
  // added circular layout for Warshall's
  if (circular)
    return makeXYCoordsCircular(len, min, max);
  const rows = [];
  let arr = [];
  let prevX = 0;  // keep track of previous 2 X,Y values to reduce close nodes
  let prevY = 0;
  let prevX1 = 0;
  let prevY1 = 0;
  for (let i = 0; i < len; i += 1) {
    const data = {};
    // To make the graph more readable it helps to spread the X values
    // across the range rather than have everything clumped up.
    // We break up the range min to max into columns xmin-xmax for each
    // i value. If sep=0 there is no separation of columns: xmin is
    // min and xmax is max for all i. If sep=1 the columns are separated
    // as much as possible, X_{i} <= X_{i+1} for all i and we get even
    // spread of X values over the whole range. For 0<sep<1 we get more
    // spread than purely random but the xmin-xmax columns overlap.
    // const sep = 0; // no attempt to spread X values
    // const sep = 1; // X values spread pretty evenly
    const sep = 0.9;
    let xmin = Math.floor(min + sep*(max-min)*i/len);
    let xmax = Math.ceil(max - sep*(max-min)*(len-1-i)/len);
    let x = getRandomInt(xmin, xmax);
    data[`col0`] = `${x}`;
    // Ideally, spreading the Y values would also be good but we dont
    // want them correlated with the X values so its not so easy.
    // Also good to avoid nodes that are too close together - you can't
    // see the edge because of the circles depicting the nodes, so we
    // have several tries at avoiding having a node close to the
    // previous two.
    // We use max/3 as the max Y value because the screen space for the
    // graph is wide but not high
    let y = 0;
    let tries = 0;
    do {
      y = getRandomInt(min, max/3);
      tries++;
    } while(tries < 20 && (euclidean(x,y,prevX,prevY) < 5 || euclidean(x,y,prevX1,prevY1) < 5));
    data[`col1`] = `${y}`;
    prevX1 = prevX;
    prevY1 = prevY;
    prevX = x;
    prevY = y;
    arr.push(data);
  }
  return arr;
}

// Create len circular-ish XY coordinates for graph in range min to max for
// Warshall's
export const makeXYCoordsCircular = (len, min, max) => {
  const unitAngle = (2 * Math.PI) / len;
  const radius = (max-min)/6; // height on screen is limited
  const midX = (max-min)/2;
  const midY = 1 + (max-min)/6; // avoid X axis
  let arr = [];
  for (let i = 0; i < len; i += 1) {
    let data = {};
    let x = Math.round(midX + (Math.cos(Math.PI+unitAngle*i) * radius));
    let y = Math.round(midY + (Math.sin(Math.PI+unitAngle*i) * radius));
    data[`col0`] = `${x}`;
    data[`col1`] = `${y}`;
    arr.push(data);
  }
  return arr;
}

// Euclidean distance between two points (rounded up)
// We round up so we can have the choice of admissible and inadmissible
// heuristics in A* more easily (and avoid floating point)
export const euclidean = (x1, y1, x2, y2) => {
  return Math.ceil(Math.sqrt(Math.pow(x1-x2, 2) + Math.pow(y1-y2, 2)));
}

// Manhattan distance between two points
export const manhattan = (x1, y1, x2, y2) => {
  return Math.abs(x1-x2) + Math.abs(y1-y2);
}


export const balanceBSTArray = (nodes) => {
  class TreeNode {
    constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
    }
  }
  const insertNode = (array) => {
    if (array.length === 0) {
      return null;
    }
    const midpoint = Math.floor(array.length / 2);
    const root = new TreeNode(array[midpoint]);
    root.left = insertNode(array.slice(0, midpoint));
    root.right = insertNode(array.slice(midpoint + 1));
    return root;
  };

  const buildBalancedBST = (array) => {
    const root = insertNode(array);
    return root;
  };

  const levelOrderTraversal = (root) => {
    const output = [];
    const queue = new Denque();
    queue.push(root);
    while (!queue.isEmpty()) {
      const element = queue.shift();
      if (element !== null) {
        output.push(element.value);
        queue.push(element.left);
        queue.push(element.right);
      }
    }
    return output;
  };
  const BST = buildBalancedBST(nodes);
  const balancedBST = levelOrderTraversal(BST);
  return balancedBST;
};

export const shuffleArray = (array) => {
  // eslint-disable-next-line no-plusplus
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
};

/**
 * return an array of number according to the range specified
 * @param {*} str the string of range, e.g."2-7-4", "2-5"
 * @param {*} mode "Array" or "Count", return array of inputs or count of inputs, respectively (delete "Count" returns -1 and "Array return array of that negative number") 
 * @returns the array of number in that range
 */
export const translateInput = (str, mode) => {
  let arr = str.split("-");
  switch (mode) {
    case "Count": 
      if (arr.length == 1) return 1;
      else if (arr.length == 2) {
        if (arr[0] === "") return 0;
        else return arrayRange(Number(arr[0]), Number(arr[1]), 1).length;
      }
      else if (arr.length == 3) return arrayRange(Number(arr[0]), Number(arr[1]), Number(arr[2])).length;
      break;
    case "Array": 
      if (arr.length == 1) return arr.map(Number);
      else if (arr.length == 2) {
        if (arr[0] === "") return [str].map(Number);
        else return arrayRange(Number(arr[0]), Number(arr[1]), 1);
      }
      else if (arr.length == 3) return arrayRange(Number(arr[0]), Number(arr[1]), Number(arr[2]));
      break;
  }
}

/**
 * return an array of number according to the range specified
 * @param {*} start start point(inclusive)
 * @param {*} stop end point(inclusive)
 * @param {*} step the step
 * @returns an array of number
 */
const arrayRange = (start, stop, step) => 
  Array.from(
  { length: (stop - start) / step + 1 },
  (value, index) => start + index * step
  );
