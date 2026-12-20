## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ++/--[12,14] /[15,16] num[17,18] ;[18,19] const[20,25] name[26,27] =[28,29] string[30,33|31,32]="/" ;[33,34] import[35,41] string[42,47|43,46]="./a" ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=2 raw="2"
  body[1]: ExpressionStatement[11,19]
    expression: BinaryExpression[11,18] operator="/"
      left: UpdateExpression[11,14] operator="--"
        argument: Identifier[11,12] name="a"
      right: Literal[17,18] value=2 raw="2"
  body[2]: VariableDeclaration[20,34] kind="const"
    declarations: VariableDeclarator[26,33]
      id: Identifier[26,27] name="s"
      init: Literal[30,33] value="/" raw="\"/\""
  body[3]: ImportDeclaration[35,48]
    source: Literal[42,47] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
let a = 2;
a-- / 2;
const s = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
let a=2;a--/2;const s="/";import"./a";
```

## prints {"mode":"copy"}: code

```
let a = 2; a-- / 2; const s = "/"; import "./a";
```
