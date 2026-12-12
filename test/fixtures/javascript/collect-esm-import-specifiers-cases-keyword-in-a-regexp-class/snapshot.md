## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,20|11,19]=/[import]/ ;[20,21] import[22,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="r"
      init: Literal[10,20] raw="/[import]/"
  body[1]: ImportDeclaration[22,35]
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /[import]/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=/[import]/;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = /[import]/; import "./a";
```
