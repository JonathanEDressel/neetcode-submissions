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
        qu.push(root);
        
        var res = [];
        while(qu.length > 0) {
            var len = qu.length;
            var tmp = [];
            for(var i = 0; i < len; i++) {
                var itm = qu.shift();
                tmp.push(itm.val);
                if(itm.left) {
                    qu.push(itm.left);
                }
                if(itm.right) {
                    qu.push(itm.right);
                }
            }    
            res.push(tmp)      
        }

        return res;
    }
}
