## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,9] ([9,10] )[10,11] ;[11,12] name[13,14] ([14,15] name[15,16] )[16,17] ;[17,18] name[19,20] =[21,22] name[23,24] ;[24,25] name[26,27] ([27,28] name[28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: CallExpression[8,11]
        callee: Identifier[8,9] name="f"
  body[1]: ExpressionStatement[13,18]
    expression: CallExpression[13,17]
      callee: Identifier[13,14] name="g"
      arguments: Identifier[15,16] name="x"
  body[2]: ExpressionStatement[19,25]
    expression: AssignmentExpression[19,24] operator="="
      left: Identifier[19,20] name="x"
      right: Identifier[23,24] name="x"
  body[3]: ExpressionStatement[26,31]
    expression: CallExpression[26,30]
      callee: Identifier[26,27] name="h"
      arguments: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = f();
g(x);
x = x;
h(x);
```

## prints {"mode":"minify"}: code

```
var x=f();g(x);x=x;h(x);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
var x=f();g(x),x=x,h(x);
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":false}}: code

```
var x=f();g(x),h(x);
```

## prints {"mode":"copy"}: code

```
var x = f();
g(x);
x = x;
h(x);

```
