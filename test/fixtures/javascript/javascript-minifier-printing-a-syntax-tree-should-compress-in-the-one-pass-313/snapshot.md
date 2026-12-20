## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] ...[26,29] name[29,30] )[30,31] {[31,32] return[32,38] name[39,40] }[40,41] return[41,47] [[47,48] name[48,49] ([49,50] num[50,51] ,[51,52] num[52,53] )[53,54] ,[54,55] name[55,56] ([56,57] num[57,58] ,[58,59] num[59,60] )[60,61] ][61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,63]
      body[0]: FunctionDeclaration[13,41]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: RestElement[26,30]
          argument: Identifier[29,30] name="b"
        body: BlockStatement[31,41]
          body: ReturnStatement[32,40]
            argument: Identifier[39,40] name="a"
      body[1]: ReturnStatement[41,62]
        argument: ArrayExpression[47,62]
          elements[0]: CallExpression[48,54]
            callee: Identifier[48,49] name="g"
            arguments[0]: Literal[50,51] value=1 raw="1"
            arguments[1]: Literal[52,53] value=2 raw="2"
          elements[1]: CallExpression[55,61]
            callee: Identifier[55,56] name="g"
            arguments[0]: Literal[57,58] value=3 raw="3"
            arguments[1]: Literal[59,60] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, ...b) {
    return a;
  }
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,...b){return a}return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n){return n}return[n(1),n(3)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,...b){return a}return[g(1,2),g(3,4)]}
```
