## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] num[17,18] ,[18,19] name[20,28] =[29,30] num[31,32] ,[32,33] name[34,42] =[43,44] num[45,46] ;[46,47] import[48,54] string[55,60|56,59]="./a" ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="const"
    declarations[0]: VariableDeclarator[6,18]
      id: Identifier[6,14] name="reimport"
      init: Literal[17,18] value=1 raw="1"
    declarations[1]: VariableDeclarator[20,32]
      id: Identifier[20,28] name="exported"
      init: Literal[31,32] value=2 raw="2"
    declarations[2]: VariableDeclarator[34,46]
      id: Identifier[34,42] name="importer"
      init: Literal[45,46] value=3 raw="3"
  body[1]: ImportDeclaration[48,61]
    source: Literal[55,60] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const reimport = 1, exported = 2, importer = 3;
import "./a";
```

## prints {"mode":"minify"}: code

```
const reimport=1,exported=2,importer=3;import"./a";
```

## prints {"mode":"copy"}: code

```
const reimport = 1, exported = 2, importer = 3; import "./a";
```
