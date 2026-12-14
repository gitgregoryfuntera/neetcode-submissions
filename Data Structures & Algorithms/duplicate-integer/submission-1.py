class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        mapper = set()
        for item in nums:
            if item in mapper:
                return True
            else:
                mapper.add(item)
        return False
        