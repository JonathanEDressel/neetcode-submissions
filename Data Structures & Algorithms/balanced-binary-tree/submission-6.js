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
     * @return {boolean}
     */
    check(root) {
        if(!root)
            return [true, 1];
        
        var [leftIsBalanced, leftHeight] = this.check(root.left);
        var [rightIsBalanced, rightHeight] = this.check(root.right);

        var isBalanced = leftIsBalanced && rightIsBalanced && Math.abs(leftHeight - rightHeight) <= 1;
        var height = 1 + Math.max(leftHeight, rightHeight)
        return [isBalanced, height]
    }

    isBalanced(root) {
        var res = this.check(root);
        return res[0];
    }
}
