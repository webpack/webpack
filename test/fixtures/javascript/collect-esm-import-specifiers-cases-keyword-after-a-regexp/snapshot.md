## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,14|11,12|13,14]=/a/g ;[14,15] import[16,22] string[23,28|24,27]="./a" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="r"
      init: Literal[10,14] raw="/a/g"
  body[1]: ImportDeclaration[16,29]
    source: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /a/g;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=/a/g;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = /a/g; import "./a";
```
