## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] name[15,20] =[21,22] num[23,24] ;[24,25] name[26,31] name[32,33] =[34,35] num[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="using"
      init: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,25]
    expression: AssignmentExpression[15,24] operator="="
      left: Identifier[15,20] name="using"
      right: Literal[23,24] value=2 raw="2"
  body[2]: ExpressionStatement[26,31]
    expression: Identifier[26,31] name="using"
  body[3]: ExpressionStatement[32,38]
    expression: AssignmentExpression[32,37] operator="="
      left: Identifier[32,33] name="x"
      right: Literal[36,37] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var using = 1;
using = 2;
using;
x = 3;
```

## prints {"mode":"minify"}: code

```
var using=1;using=2;using;x=3;
```

## prints {"mode":"copy"}: code

```
var using = 1; using = 2; using
x = 3;
```
