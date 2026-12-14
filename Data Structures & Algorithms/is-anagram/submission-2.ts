class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false
        }
        const mapper = new Map()
        for(const item of s) {
            if (mapper[item]) {
                mapper[item] = mapper[item] + 1
            } else {
                mapper[item] = 1
            }
        }

        for(const item of t) {
            if (mapper[item]) {
                mapper[item] = mapper[item] - 1
            } else {
                return false
            }
        }

        return true
    }
}
