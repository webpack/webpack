## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] regexp[10,16|11,15]=/[/"]/ ;[16,17] import[18,24] string[25,30|26,29]="./a" ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,7] name="r"
      init: Literal[10,16] raw="/[/\"]/"
  body[1]: ImportDeclaration[18,31]
    source: Literal[25,30] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /[/"]/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=/[/"]/;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = /[/"]/; import "./a";
```
