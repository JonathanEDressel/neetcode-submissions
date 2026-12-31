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
     * @return {number[][]}
     */
    levelOrder(root) {
        if(!root)
            return [];
        var qu = [];
        var tmp = [];
        tmp.push(root.val)
        qu.push(root);
        
        var res = [];
        res.push(tmp);
        
        while(qu.length > 0) {
            var len = qu.length;
            tmp = [];
            for(var i = 0; i < len; i++) {
                var itm = qu.shift();
                if(itm.left) {
                    qu.push(itm.left);
                    tmp.push(itm.left.val);
                }
                if(itm.right) {
                    qu.push(itm.right);
                    tmp.push(itm.right.val);
                }
            }
            if(tmp.length > 0)            
                res.push(tmp);
        }

        return res;
    }
}
