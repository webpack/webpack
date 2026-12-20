## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ([46,47] num[47,48] ,[48,49] name[49,50] =>[50,52] name[52,53] =>[53,55] num[55,56] )[56,57] ,[57,58] name[58,59] ([59,60] num[60,61] ,[61,62] num[62,63] )[63,64] ][64,65] }[65,66] end=66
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
      body[1]: ReturnStatement[38,65]
        argument: ArrayExpression[44,65]
          elements[0]: CallExpression[45,57]
            callee: Identifier[45,46] name="g"
            arguments[0]: Literal[47,48] value=1 raw="1"
            arguments[1]: ArrowFunctionExpression[49,56] expression
              params: Identifier[49,50] name="x"
              body: ArrowFunctionExpression[52,56] expression
                params: Identifier[52,53] name="y"
                body: Literal[55,56] value=2 raw="2"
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
  return [g(1, (x) => (y) => 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}return[g(1,x=>y=>2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[1,3]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}return[g(1,x=>y=>2),g(3,4)]}
```
