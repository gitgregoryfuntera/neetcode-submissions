class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const mapper = new Set()
        for(let i = 0; i < nums.length; i++) {
            const item = nums[i]
            if (mapper.has(item)) {
                return true
            } else {
                mapper.add(item)
            }
        }
        return false
    }
}
