class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        mapper = {}
        output = []
        for item in nums:
            if item in mapper:
                mapper[item] = mapper[item] + 1
            else:
                mapper[item] = 1

        listed_pairs = [[k, v] for k, v in sorted(mapper.items(), key=lambda item: item[1], reverse=True)]

        output = [k for k, v in listed_pairs][:k]
    
        
        return output
        