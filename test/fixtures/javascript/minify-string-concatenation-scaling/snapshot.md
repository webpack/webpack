## tokenizes: tokens

```
length 579, sha256 99a3d2b16ca205f3
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[16,17] )[17,18] {[18,19] return[19,25] name[26,27] +/-[27,28] string[28,32|29,31]="s0" +/-[32,33] name[33,34] +/-[34,35] string[35,39|36,38]
…
me[64,67] ([67,68] name[68,72] ([72,73] string[73,76|74,75]="x" ,[76,77] string[77,80|78,79]="y" )[80,81] ,[81,82] name[82,86] ([86,87] num[87,88] ,[88,89] num[89,90] )[90,91] )[91,92] ;[92,93] end=93
```

## parses: tree

```
length 1849, sha256 b48660ff2fef3382
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,13] name="join"
    params[0]: Identifier[14,15] name="a"
    params[1]: Identifier[16,17] name="b"
    body
…
\"y\""
      arguments[1]: CallExpression[82,91]
        callee: Identifier[82,86] name="join"
        arguments[0]: Literal[87,88] value=1 raw="1"
        arguments[1]: Literal[89,90] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function join(a, b) {
  return a + "s0" + a + "s1" + a + "s2" + a + "s3" + b;
}
console.log(join("x", "y"), join(1, 2));
```

## prints {"mode":"minify"}: code

```
function join(a,b){return a+"s0"+a+"s1"+a+"s2"+a+"s3"+b}console.log(join("x","y"),join(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function join(n,o){return n+"s0"+n+"s1"+n+"s2"+n+"s3"+o}console.log(join("x","y"),join(1,2));
```

## prints {"mode":"copy"}: code

```
function join(a,b){return a+"s0"+a+"s1"+a+"s2"+a+"s3"+b}console.log(join("x","y"),join(1,2));
```
