class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const mapper = new Map()
        let output = []
        for(const item of nums) {
            const existingItem = mapper.get(item)
            if (existingItem) {
                mapper.set(item, existingItem + 1)
            } else {
                mapper.set(item, 1)
            }
        }

        const sortedValues = new Array(...mapper).sort((a,b) => b[1] - a[1])
        output = sortedValues.map((a) => a[0]).slice(0, k)


        return output
    }
}
