## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] function[13,21] name[22,23] ([23,24] )[24,25] {[26,27] const[28,33] name[34,35] =[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] name[43,44] ([44,45] name[45,46] )[46,47] ;[47,48] return[49,55] name[56,57] }[58,59] name[60,61] ([61,62] name[62,63] )[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: FunctionDeclaration[13,59]
    id: Identifier[22,23] name="f"
    body: BlockStatement[26,59]
      body[0]: VariableDeclaration[28,42] kind="const"
        declarations: VariableDeclarator[34,41]
          id: Identifier[34,35] name="b"
          init: CallExpression[38,41]
            callee: Identifier[38,39] name="g"
      body[1]: ExpressionStatement[43,48]
        expression: CallExpression[43,47]
          callee: Identifier[43,44] name="h"
          arguments: Identifier[45,46] name="b"
      body[2]: ReturnStatement[49,57]
        argument: Identifier[56,57] name="b"
  body[2]: ExpressionStatement[60,64]
    expression: CallExpression[60,64]
      callee: Identifier[60,61] name="f"
      arguments: Identifier[62,63] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
function f() {
  const b = g();
  h(b);
  return b;
}
f(a);
```

## prints {"mode":"minify"}: code

```
const a=1;function f(){const b=g();h(b);return b}f(a);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
const a=1;function f(){let n=g();return h(n),n}f(1);
```

## prints {"mode":"copy"}: code

```
const a = 1; function f() { const b = g(); h(b); return b } f(a)
```
