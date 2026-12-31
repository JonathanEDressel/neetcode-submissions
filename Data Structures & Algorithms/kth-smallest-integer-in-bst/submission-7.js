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

    dfs(root, count, k, res) {
        if(!root)
            return -1;
        
        this.dfs(root.left, count, k, res)
        
        count[0]++;
        if (count[0] === k) {
            res[0] = root.val
            return -1;
        }
        
        this.dfs(root.right, count, k, res);
    }

    kthSmallest(root, k) {
        var count = [0], res = [0];
        this.dfs(root, count, k, res);
        return res[0];
    }
}
