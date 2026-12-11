## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] import[13,19] string[20,25|21,24]="./a" ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ImportDeclaration[13,26]
    source: Literal[20,25] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const a = 1;
import "./a";
```

## prints {"mode":"minify"}: code

```
const a=1;import"./a";
```

## prints {"mode":"copy"}: code

```
const a = 1; import "./a";
```
