
function longestCommonPrefix(words) {

    let prefix = words[0];

    for (let i = 1; i < words.length; i++) {

        while (!words[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
        }

    }

    return prefix;
}

console.log(longestCommonPrefix(["flower", "flow", "flight"]));
