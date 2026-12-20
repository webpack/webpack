## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] num[16,17] ;[17,18] import[19,25] string[26,31|27,30]="./a" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,13] name="exporté"
      init: Literal[16,17] value=1 raw="1"
  body[1]: ImportDeclaration[19,32]
    source: Literal[26,31] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const exporté = 1;
import "./a";
```

## prints {"mode":"minify"}: code

```
const exporté=1;import"./a";
```

## prints {"mode":"copy"}: code

```
const exporté = 1; import "./a";
```
