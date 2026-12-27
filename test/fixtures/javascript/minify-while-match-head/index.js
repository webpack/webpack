var result = "", match;
while ((match = /a/.exec("b")) !== null) result += match[0];
while (result.length < 1) result += "a";
while (result.length < 2) result += "b";
while (result.length < 3) result += "c";
while (result.length < 4) result += "d";
while (result.length < 5) result += "e";
console.log(result);
