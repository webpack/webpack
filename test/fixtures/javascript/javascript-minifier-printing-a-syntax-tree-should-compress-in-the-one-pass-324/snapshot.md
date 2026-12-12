## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] var[38,41] name[42,43] ;[43,44] return[44,50] [[50,51] name[51,52] ([52,53] num[53,54] ,[54,55] num[55,56] )[56,57] ,[57,58] name[58,59] ([59,60] num[60,61] ,[61,62] num[62,63] )[63,64] ][64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,66]
      body[0]: FunctionDeclaration[13,38]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,38]
          body: ReturnStatement[29,37]
            argument: Identifier[36,37] name="a"
      body[1]: VariableDeclaration[38,44] kind="var"
        declarations: VariableDeclarator[42,43]
          id: Identifier[42,43] name="g"
      body[2]: ReturnStatement[44,65]
        argument: ArrayExpression[50,65]
          elements[0]: CallExpression[51,57]
            callee: Identifier[51,52] name="g"
            arguments[0]: Literal[53,54] value=1 raw="1"
            arguments[1]: Literal[55,56] value=2 raw="2"
          elements[1]: CallExpression[58,64]
            callee: Identifier[58,59] name="g"
            arguments[0]: Literal[60,61] value=3 raw="3"
            arguments[1]: Literal[62,63] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  var g;
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}var g;return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,r){return n}return[n(1,2),n(3,4)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}var g;return[g(1,2),g(3,4)]}
```
