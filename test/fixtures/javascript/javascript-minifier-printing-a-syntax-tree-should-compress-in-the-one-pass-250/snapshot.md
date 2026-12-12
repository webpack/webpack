## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] )[25,26] {[26,27] var[27,30] name[31,32] ;[32,33] name[33,34] =[34,35] name[35,36] .[36,37] name[37,41] ([41,42] num[42,43] )[43,44] ;[44,45] return[45,51] name[52,53] }[53,54] var[54,57] name[58,59] =[59,60] name[60,61] ([61,62] )[62,63] ;[63,64] return[64,70] [[70,71] name[71,72] ,[72,73] name[73,74] ][74,75] }[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[0,76]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,76]
      body[0]: FunctionDeclaration[14,54]
        id: Identifier[23,24] name="g"
        body: BlockStatement[26,54]
          body[0]: VariableDeclaration[27,33] kind="var"
            declarations: VariableDeclarator[31,32]
              id: Identifier[31,32] name="v"
          body[1]: ExpressionStatement[33,45]
            expression: AssignmentExpression[33,44] operator="="
              left: Identifier[33,34] name="v"
              right: CallExpression[35,44]
                callee: MemberExpression[35,41]
                  object: Identifier[35,36] name="c"
                  property: Identifier[37,41] name="push"
                arguments: Literal[42,43] value=3 raw="3"
          body[2]: ReturnStatement[45,53]
            argument: Identifier[52,53] name="v"
      body[1]: VariableDeclaration[54,64] kind="var"
        declarations: VariableDeclarator[58,63]
          id: Identifier[58,59] name="r"
          init: CallExpression[60,63]
            callee: Identifier[60,61] name="g"
      body[2]: ReturnStatement[64,75]
        argument: ArrayExpression[70,75]
          elements[0]: Identifier[71,72] name="r"
          elements[1]: Identifier[73,74] name="r"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  function g() {
    var v;
    v = c.push(3);
    return v;
  }
  var r = g();
  return [r, r];
}
```

## prints {"mode":"minify"}: code

```
function f(c){function g(){var v;v=c.push(3);return v}var r=g();return[r,r]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){var n=r.push(3);return[n,n]}
```

## prints {"mode":"copy"}: code

```
function f(c){function g(){var v;v=c.push(3);return v}var r=g();return[r,r]}
```
