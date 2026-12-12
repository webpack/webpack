## tokenizes: tokens

```
export[0,6] default[7,14] string[15,23|16,22]="./nope" ;[23,24] import[25,31] string[32,37|33,36]="./a" ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,24]
    declaration: Literal[15,23] value="./nope" raw="\"./nope\""
  body[1]: ImportDeclaration[25,38]
    source: Literal[32,37] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export default "./nope";
import "./a";
```

## prints {"mode":"minify"}: code

```
export default"./nope";import"./a";
```

## prints {"mode":"copy"}: code

```
export default "./nope"; import "./a";
```
