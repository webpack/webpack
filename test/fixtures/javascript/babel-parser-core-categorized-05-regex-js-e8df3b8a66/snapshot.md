## tokenizes: tokens

```
name[0,4] ([4,5] )[5,6] ;[6,7] function[8,16] name[17,20] ([20,21] )[21,22] {[23,24] }[24,25] regexp[26,31|27,29|30,31]=/42/i end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,4] name="test"
  body[1]: FunctionDeclaration[8,25]
    id: Identifier[17,20] name="foo"
    body: BlockStatement[23,25]
  body[2]: ExpressionStatement[26,31]
    expression: Literal[26,31] raw="/42/i"
```

## prints {"mode":"beautify"}: code

```
test();
function foo() {}
/42/i;
```

## prints {"mode":"minify"}: code

```
test();function foo(){}/42/i;
```

## prints {"mode":"copy"}: code

```
test(); function foo() {} /42/i

```
