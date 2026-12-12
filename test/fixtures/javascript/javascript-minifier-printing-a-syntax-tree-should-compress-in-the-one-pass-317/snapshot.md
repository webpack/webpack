## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] name[38,39] =[39,40] name[40,41] ;[41,42] return[42,48] [[48,49] name[49,50] ([50,51] num[51,52] ,[52,53] num[53,54] )[54,55] ,[55,56] name[56,57] ([57,58] num[58,59] ,[59,60] num[60,61] )[61,62] ][62,63] }[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: FunctionDeclaration[0,64]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,64]
      body[0]: FunctionDeclaration[13,38]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,38]
          body: ReturnStatement[29,37]
            argument: Identifier[36,37] name="a"
      body[1]: ExpressionStatement[38,42]
        expression: AssignmentExpression[38,41] operator="="
          left: Identifier[38,39] name="g"
          right: Identifier[40,41] name="h"
      body[2]: ReturnStatement[42,63]
        argument: ArrayExpression[48,63]
          elements[0]: CallExpression[49,55]
            callee: Identifier[49,50] name="g"
            arguments[0]: Literal[51,52] value=1 raw="1"
            arguments[1]: Literal[53,54] value=2 raw="2"
          elements[1]: CallExpression[56,62]
            callee: Identifier[56,57] name="g"
            arguments[0]: Literal[58,59] value=3 raw="3"
            arguments[1]: Literal[60,61] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  g = h;
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}g=h;return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,g){return n}return[(n=h)(1,2),n(3,4)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}g=h;return[g(1,2),g(3,4)]}
```
