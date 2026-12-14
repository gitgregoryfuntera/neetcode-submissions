class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        mapper = {}
        for item in s:
            if item in mapper:
                mapper[item] = mapper[item] + 1
            else:
                mapper[item] = 1
        
        for item in t:
            value = mapper.get(item) or 0
            if value > 0:
                mapper[item] = mapper[item] - 1
            else:
                return False
        
        return True
        