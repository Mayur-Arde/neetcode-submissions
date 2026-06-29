class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    romanToInt(s) {
        const symbols = {
            I: 1,
            V: 5,
            X: 10,
            L: 50,
            C: 100,
            D: 500,
            M: 1000,
        };

        let number = 0;

        for (let i = 0; i < s.length; i++) {
            const curr = s[i];
            const next = s[i + 1];

            if (symbols[curr] < symbols[next]) {
                number -= symbols[curr];
            } else {
                number += symbols[curr];
            }
        }

        return number;
    }
}
