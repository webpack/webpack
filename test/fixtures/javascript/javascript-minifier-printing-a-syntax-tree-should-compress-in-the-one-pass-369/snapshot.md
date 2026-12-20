## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] with[14,18] ([18,19] name[19,20] )[20,21] name[21,22] =[22,23] name[23,24] +/-[24,25] num[25,26] ;[26,27] name[27,28] ([28,29] name[29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="script"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,32]
      body[0]: WithStatement[14,27]
        object: Identifier[19,20] name="o"
        body: ExpressionStatement[21,27]
          expression: AssignmentExpression[21,26] operator="="
            left: Identifier[21,22] name="x"
            right: BinaryExpression[23,26] operator="+"
              left: Identifier[23,24] name="x"
              right: Literal[25,26] value=1 raw="1"
      body[1]: ExpressionStatement[27,31]
        expression: CallExpression[27,31]
          callee: Identifier[27,28] name="h"
          arguments: Identifier[29,30] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:14)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){with(o)x=x+1;h(x)}
```
