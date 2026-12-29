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
     * @return {number[]}
     */

    inorder(root, res) {
        if(!root)
            return;
        this.inorder(root.left, res);
        res.push(root.val)
        this.inorder(root.right, res);
    }

    inorderTraversal(root) {
        var res = [];
        this.inorder(root, res);
        return res;
    }
}
