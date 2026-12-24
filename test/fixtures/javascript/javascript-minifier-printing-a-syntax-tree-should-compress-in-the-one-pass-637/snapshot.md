## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] |[17,18] ([18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] )[27,28] |[28,29] name[29,30] ([30,31] name[31,32] )[32,33] )[33,34] ;[34,35] name[35,36] ([36,37] name[37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,40]
      body[0]: ExpressionStatement[14,35]
        expression: AssignmentExpression[14,34] operator="="
          left: Identifier[14,15] name="x"
          right: BinaryExpression[16,34] operator="|"
            left: Identifier[16,17] name="x"
            right: BinaryExpression[19,33] operator="|"
              left: SequenceExpression[20,27]
                expressions[0]: CallExpression[20,23]
                  callee: Identifier[20,21] name="g"
                expressions[1]: CallExpression[24,27]
                  callee: Identifier[24,25] name="h"
              right: CallExpression[29,33]
                callee: Identifier[29,30] name="f"
                arguments: Identifier[31,32] name="c"
      body[1]: ExpressionStatement[35,39]
        expression: CallExpression[35,39]
          callee: Identifier[35,36] name="k"
          arguments: Identifier[37,38] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  x = x | ((g(), h()) | f(c));
  k(x);
}
```

## prints {"mode":"minify"}: code

```
function f(x){x=x|((g(),h())|f(c));k(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){x|=(g(),h())|f(c),k(x)}
```

## prints {"mode":"copy"}: code

```
function f(x){x=x|((g(),h())|f(c));k(x)}
```
