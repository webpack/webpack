## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] ==/!=/===/!==[20,23] name[23,24] )[24,25] return[25,31] ;[31,32] name[32,33] ([33,34] name[34,35] ==/!=/===/!==[35,37] name[37,38] ?[38,39] name[39,40] :[40,41] !/~[41,42] num[42,43] ,[43,44] name[44,45] ==/!=/===/!==[45,48] name[48,49] ?[49,50] !/~[50,51] num[51,52] :[52,53] name[53,54] ,[54,55] !/~[55,56] ([56,57] name[57,58] ==/!=/===/!==[58,60] name[60,61] )[61,62] )[62,63] }[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: FunctionDeclaration[0,64]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,64]
      body[0]: IfStatement[16,32]
        test: BinaryExpression[19,24] operator="!=="
          left: Identifier[19,20] name="a"
          right: Identifier[23,24] name="b"
        consequent: ReturnStatement[25,32]
      body[1]: ExpressionStatement[32,63]
        expression: CallExpression[32,63]
          callee: Identifier[32,33] name="h"
          arguments[0]: ConditionalExpression[34,43]
            test: BinaryExpression[34,38] operator="=="
              left: Identifier[34,35] name="a"
              right: Identifier[37,38] name="b"
            consequent: Identifier[39,40] name="x"
            alternate: UnaryExpression[41,43] prefix operator="!"
              argument: Literal[42,43] value=0 raw="0"
          arguments[1]: ConditionalExpression[44,54]
            test: BinaryExpression[44,49] operator="==="
              left: Identifier[44,45] name="a"
              right: Identifier[48,49] name="b"
            consequent: UnaryExpression[50,52] prefix operator="!"
              argument: Literal[51,52] value=1 raw="1"
            alternate: Identifier[53,54] name="x"
          arguments[2]: UnaryExpression[55,62] prefix operator="!"
            argument: BinaryExpression[57,61] operator="=="
              left: Identifier[57,58] name="a"
              right: Identifier[60,61] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a !== b) return;
  h(a == b ? x : !0, a === b ? !1 : x, !(a == b));
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a!==b)return;h(a==b?x:!0,a===b?!1:x,!(a==b))}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b){a!==b||h(a!=b||x,a!==b&&x,a!=b)}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a!==b)return;h(a==b?x:!0,a===b?!1:x,!(a==b))}
```
