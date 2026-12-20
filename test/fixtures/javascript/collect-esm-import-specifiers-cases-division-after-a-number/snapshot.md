## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] /[12,13] num[14,15] ;[15,16] const[17,22] name[23,24] =[25,26] string[27,30|28,29]="/" ;[30,31] import[32,38] string[39,44|40,43]="./a" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,15] operator="/"
        left: Literal[10,11] value=1 raw="1"
        right: Literal[14,15] value=2 raw="2"
  body[1]: VariableDeclaration[17,31] kind="const"
    declarations: VariableDeclarator[23,30]
      id: Identifier[23,24] name="y"
      init: Literal[27,30] value="/" raw="\"/\""
  body[2]: ImportDeclaration[32,45]
    source: Literal[39,44] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = 1 / 2;
const y = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=1/2;const y="/";import"./a";
```

## prints {"mode":"copy"}: code

```
const x = 1 / 2; const y = "/"; import "./a";
```
