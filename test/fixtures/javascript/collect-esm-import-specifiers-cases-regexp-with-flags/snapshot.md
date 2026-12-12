## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,15|11,12|13,15]=/"/gi ;[15,16] import[17,23] string[24,29|25,28]="./a" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="r"
      init: Literal[10,15] raw="/\"/gi"
  body[1]: ImportDeclaration[17,30]
    source: Literal[24,29] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /"/gi;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=/"/gi;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = /"/gi; import "./a";
```
