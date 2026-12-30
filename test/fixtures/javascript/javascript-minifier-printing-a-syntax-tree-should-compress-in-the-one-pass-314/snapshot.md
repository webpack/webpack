## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,45] }[45,46] return[46,52] [[52,53] name[53,54] ([54,55] num[55,56] ,[56,57] num[57,58] )[58,59] ,[59,60] name[60,61] ([61,62] num[62,63] ,[63,64] num[64,65] )[65,66] ][66,67] }[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,68]
      body[0]: FunctionDeclaration[13,46]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,46]
          body: ReturnStatement[29,45]
            argument: Identifier[36,45] name="arguments"
      body[1]: ReturnStatement[46,67]
        argument: ArrayExpression[52,67]
          elements[0]: CallExpression[53,59]
            callee: Identifier[53,54] name="g"
            arguments[0]: Literal[55,56] value=1 raw="1"
            arguments[1]: Literal[57,58] value=2 raw="2"
          elements[1]: CallExpression[60,66]
            callee: Identifier[60,61] name="g"
            arguments[0]: Literal[62,63] value=3 raw="3"
            arguments[1]: Literal[64,65] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return arguments;
  }
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return arguments}return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,r){return arguments}return[n(1,2),n(3,4)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return arguments}return[g(1,2),g(3,4)]}
```
