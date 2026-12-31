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
    rightSideView(root) {
        var qu = []
        var res = [];
        if(!root)
            return qu;

        qu.push(root);
        while(qu.length > 0) {
            var len = qu.length;
            for(var i = 0; i < len; i++) {
                var tmp = qu.shift();

                if(i === (len - 1))
                    res.push(tmp.val)

                if(tmp.left)
                    qu.push(tmp.left)
                if(tmp.right)
                    qu.push(tmp.right);
            }
        }

        return res;
    }
}
