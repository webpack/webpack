## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] )[24,25] name[25,26] =[26,27] ([27,28] name[28,29] ([29,30] )[30,31] ,[31,32] name[32,33] ([33,34] )[34,35] )[35,36] ;[36,37] else[37,41] name[42,43] =[43,44] ([44,45] name[45,46] ([46,47] )[47,48] ,[48,49] name[49,50] ([50,51] )[51,52] )[52,53] ;[53,54] return[54,60] name[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,63]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: IfStatement[20,54]
        test: Identifier[23,24] name="c"
        consequent: ExpressionStatement[25,37]
          expression: AssignmentExpression[25,36] operator="="
            left: Identifier[25,26] name="x"
            right: SequenceExpression[28,35]
              expressions[0]: CallExpression[28,31]
                callee: Identifier[28,29] name="g"
              expressions[1]: CallExpression[32,35]
                callee: Identifier[32,33] name="h"
        alternate: ExpressionStatement[42,54]
          expression: AssignmentExpression[42,53] operator="="
            left: Identifier[42,43] name="x"
            right: SequenceExpression[45,52]
              expressions[0]: CallExpression[45,48]
                callee: Identifier[45,46] name="g"
              expressions[1]: CallExpression[49,52]
                callee: Identifier[49,50] name="h"
      body[2]: ReturnStatement[54,62]
        argument: Identifier[61,62] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  var x;
  if (c) x = (g(), h()); else x = (g(), h());
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(c){var x;if(c)x=(g(),h());else x=(g(),h());return x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(c){var x;return x=(g(),h()),x}
```

## prints {"mode":"copy"}: code

```
function f(c){var x;if(c)x=(g(),h());else x=(g(),h());return x}
```
