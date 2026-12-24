## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,9] ([9,10] )[10,11] ;[11,12] name[13,14] ([14,15] name[15,16] )[16,17] ;[17,18] var[19,22] name[23,24] =[25,26] name[27,28] ([28,29] )[29,30] ;[30,31] name[32,33] ([33,34] name[34,35] )[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: CallExpression[8,11]
        callee: Identifier[8,9] name="z"
  body[1]: ExpressionStatement[13,18]
    expression: CallExpression[13,17]
      callee: Identifier[13,14] name="g"
      arguments: Identifier[15,16] name="a"
  body[2]: VariableDeclaration[19,31] kind="var"
    declarations: VariableDeclarator[23,30]
      id: Identifier[23,24] name="b"
      init: CallExpression[27,30]
        callee: Identifier[27,28] name="y"
  body[3]: ExpressionStatement[32,37]
    expression: CallExpression[32,36]
      callee: Identifier[32,33] name="h"
      arguments: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
let a = z();
g(a);
var b = y();
h(b);
```

## prints {"mode":"minify"}: code

```
let a=z();g(a);var b=y();h(b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"module":true}: code

```
let a=z();g(a);var b=y();h(b);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let a=z();g(a);var b=y();h(b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
let a=z();g(a);var b=y();h(b);
```

## prints {"mode":"copy"}: code

```
let a = z();
g(a);
var b = y();
h(b);

```
