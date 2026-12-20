## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] return[29,35] name[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] var[51,54] name[55,56] =[56,57] ([57,58] name[58,59] ([59,60] )[60,61] ,[61,62] name[62,63] ([63,64] )[64,65] )[65,66] ;[66,67] throw[67,72] name[73,74] }[74,75] name[75,76] ([76,77] )[77,78] ,[78,79] name[79,80] ([80,81] )[81,82] ;[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: VariableDeclaration[13,29] kind="var"
        declarations: VariableDeclarator[17,28]
          id: Identifier[17,18] name="a"
          init: SequenceExpression[20,27]
            expressions[0]: CallExpression[20,23]
              callee: Identifier[20,21] name="g"
            expressions[1]: CallExpression[24,27]
              callee: Identifier[24,25] name="h"
      body[1]: ReturnStatement[29,37]
        argument: Identifier[36,37] name="a"
  body[1]: FunctionDeclaration[38,75]
    id: Identifier[47,48] name="t"
    body: BlockStatement[50,75]
      body[0]: VariableDeclaration[51,67] kind="var"
        declarations: VariableDeclarator[55,66]
          id: Identifier[55,56] name="a"
          init: SequenceExpression[58,65]
            expressions[0]: CallExpression[58,61]
              callee: Identifier[58,59] name="g"
            expressions[1]: CallExpression[62,65]
              callee: Identifier[62,63] name="h"
      body[1]: ThrowStatement[67,74]
        argument: Identifier[73,74] name="a"
  body[2]: ExpressionStatement[75,83]
    expression: SequenceExpression[75,82]
      expressions[0]: CallExpression[75,78]
        callee: Identifier[75,76] name="f"
      expressions[1]: CallExpression[79,82]
        callee: Identifier[79,80] name="t"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = (g(), h());
  return a;
}
function t() {
  var a = (g(), h());
  throw a;
}
f(), t();
```

## prints {"mode":"minify"}: code

```
function f(){var a=(g(),h());return a}function t(){var a=(g(),h());throw a}f(),t();
```

## prints {"mode":"copy"}: code

```
function f(){var a=(g(),h());return a}function t(){var a=(g(),h());throw a}f(),t();
```
