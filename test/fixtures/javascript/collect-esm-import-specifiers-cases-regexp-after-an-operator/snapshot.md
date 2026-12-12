## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ||[12,14] regexp[15,18|16,17]=/"/ ;[18,19] import[20,26] string[27,32|28,31]="./a" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,7] name="r"
      init: LogicalExpression[10,18] operator="||"
        left: Identifier[10,11] name="a"
        right: Literal[15,18] raw="/\"/"
  body[1]: ImportDeclaration[20,33]
    source: Literal[27,32] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = a || /"/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=a||/"/;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = a || /"/; import "./a";
```
