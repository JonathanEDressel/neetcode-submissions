/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    buildArr(root, arr) {
        if(!root)
            return;
        this.buildArr(root.left, arr);
        arr.push(root.val);
        this.buildArr(root.right, arr);
    }

    kthSmallest(root, k) {
        var arr = [];
        this.buildArr(root, arr);
        return arr[k-1]
    }
}
