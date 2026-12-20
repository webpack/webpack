## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] +/-[17,18] ([18,19] comment[19,24|21,22|19,21]/* name[24,25] +/-[25,26] name[26,27] )[27,28] ;[28,29] name[29,30] ([30,31] name[31,32] )[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,34]
      body[0]: ExpressionStatement[14,29]
        expression: AssignmentExpression[14,28] operator="="
          left: Identifier[14,15] name="x"
          right: BinaryExpression[16,28] operator="+"
            left: Identifier[16,17] name="x"
            right: BinaryExpression[24,27] operator="-"
              left: Identifier[24,25] name="a"
              right: Identifier[26,27] name="b"
      body[1]: ExpressionStatement[29,33]
        expression: CallExpression[29,33]
          callee: Identifier[29,30] name="h"
          arguments: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  x = x + (a - b);
  h(x);
}
```

## prints {"mode":"minify"}: code

```
function f(x){x=x+(a-b);h(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
function f(x){h(x+(/*k*/a-b))}
```

## prints {"mode":"copy"}: code

```
function f(x){x=x+(/*k*/a-b);h(x)}
```
