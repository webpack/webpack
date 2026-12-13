## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ;[11,12] function[13,21] name[22,23] ([23,24] )[24,25] {[26,27] }[27,28] name[29,30] ([30,31] name[31,32] )[32,33] ;[33,34] name[35,40] name[41,42] ([42,43] name[43,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="b"
      init: Identifier[10,11] name="c"
  body[1]: FunctionDeclaration[13,28]
    id: Identifier[22,23] name="d"
    body: BlockStatement[26,28]
  body[2]: ExpressionStatement[29,34]
    expression: CallExpression[29,33]
      callee: Identifier[29,30] name="d"
      arguments: Identifier[31,32] name="b"
  body[3]: ExpressionStatement[35,46]
    expression: AwaitExpression[35,45]
      argument: CallExpression[41,45]
        callee: Identifier[41,42] name="d"
        arguments: Identifier[43,44] name="b"
```

## prints {"mode":"beautify"}: code

```
const b = c;
function d() {}
d(b);
await d(b);
```

## prints {"mode":"minify"}: code

```
const b=c;function d(){}d(b);await d(b);
```

## prints {"mode":"copy"}: code

```
const b = c;
function d() {}
d(b);
await d(b);

```
