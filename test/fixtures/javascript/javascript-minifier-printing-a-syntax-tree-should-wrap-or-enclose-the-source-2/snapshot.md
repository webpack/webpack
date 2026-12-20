## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,17] .[17,18] name[18,19] =[20,21] name[22,23] +/-[24,25] name[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,28]
    expression: AssignmentExpression[11,27] operator="="
      left: MemberExpression[11,19]
        object: Identifier[11,17] name="window"
        property: Identifier[18,19] name="v"
      right: BinaryExpression[22,27] operator="+"
        left: Identifier[22,23] name="x"
        right: Identifier[26,27] name="y"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
window.v = x + y;
```

## prints {"mode":"minify"}: code

```
var x=1;window.v=x+y;
```

## prints {"mode":"minify","compress":{},"mangle":{},"enclose":"y:7"}: code

```
window.v=8;
```

## prints {"mode":"copy"}: code

```
var x = 1; window.v = x + y;
```
