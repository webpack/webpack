## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] num[17,18] ;[18,19] name[20,28] /[29,30] num[31,32] /[33,34] num[35,36] ;[36,37] const[38,43] name[44,45] =[46,47] string[48,51|49,50]="/" ;[51,52] import[53,59] string[60,65|61,64]="./a" ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,14] name="returned"
      init: Literal[17,18] value=1 raw="1"
  body[1]: ExpressionStatement[20,37]
    expression: BinaryExpression[20,36] operator="/"
      left: BinaryExpression[20,32] operator="/"
        left: Identifier[20,28] name="returned"
        right: Literal[31,32] value=2 raw="2"
      right: Literal[35,36] value=1 raw="1"
  body[2]: VariableDeclaration[38,52] kind="const"
    declarations: VariableDeclarator[44,51]
      id: Identifier[44,45] name="s"
      init: Literal[48,51] value="/" raw="\"/\""
  body[3]: ImportDeclaration[53,66]
    source: Literal[60,65] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const returned = 1;
returned / 2 / 1;
const s = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
const returned=1;returned/2/1;const s="/";import"./a";
```

## prints {"mode":"copy"}: code

```
const returned = 1; returned / 2 / 1; const s = "/"; import "./a";
```
