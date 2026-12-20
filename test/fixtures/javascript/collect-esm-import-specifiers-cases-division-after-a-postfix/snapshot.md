## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,8] ++/--[8,10] /[11,12] num[13,14] ;[14,15] const[16,21] name[22,23] =[24,25] string[26,29|27,28]="/" ;[29,30] import[31,37] string[38,43|39,42]="./a" ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,15]
    expression: BinaryExpression[7,14] operator="/"
      left: UpdateExpression[7,10] operator="++"
        argument: Identifier[7,8] name="a"
      right: Literal[13,14] value=2 raw="2"
  body[2]: VariableDeclaration[16,30] kind="const"
    declarations: VariableDeclarator[22,29]
      id: Identifier[22,23] name="y"
      init: Literal[26,29] value="/" raw="\"/\""
  body[3]: ImportDeclaration[31,44]
    source: Literal[38,43] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
let a;
a++ / 2;
const y = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
let a;a++/2;const y="/";import"./a";
```

## prints {"mode":"copy"}: code

```
let a; a++ / 2; const y = "/"; import "./a";
```
