class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const cleanStr = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        let left = 0;
        let rigth = cleanStr.length - 1;

        while (left < rigth) {
            if (cleanStr[left] !== cleanStr[rigth]) return false;
            left++;
            rigth--;
        }

        return true;
    }
}
