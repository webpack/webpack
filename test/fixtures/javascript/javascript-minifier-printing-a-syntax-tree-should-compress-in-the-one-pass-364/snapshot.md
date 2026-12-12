## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] +/-[17,18] ([18,19] name[19,20] +/-[20,21] name[21,22] )[22,23] ;[23,24] name[24,25] ([25,26] name[26,27] )[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,29]
      body[0]: ExpressionStatement[14,24]
        expression: AssignmentExpression[14,23] operator="="
          left: Identifier[14,15] name="x"
          right: BinaryExpression[16,23] operator="-"
            left: Identifier[16,17] name="x"
            right: BinaryExpression[19,22] operator="-"
              left: Identifier[19,20] name="a"
              right: Identifier[21,22] name="b"
      body[1]: ExpressionStatement[24,28]
        expression: CallExpression[24,28]
          callee: Identifier[24,25] name="h"
          arguments: Identifier[26,27] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  x = x - (a - b);
  h(x);
}
```

## prints {"mode":"minify"}: code

```
function f(x){x=x-(a-b);h(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){h(x-(a-b))}
```

## prints {"mode":"copy"}: code

```
function f(x){x=x-(a-b);h(x)}
```
