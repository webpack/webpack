## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ([46,47] num[47,48] ,[48,49] num[49,50] )[50,51] ,[51,52] name[52,53] ([53,54] num[54,55] ,[55,56] num[56,57] )[57,58] ][58,59] ;[59,60] function[60,68] name[69,70] ([70,71] )[71,72] {[72,73] name[73,77] ([77,78] string[78,80|79,79]="" )[80,81] }[81,82] }[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[0,83]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,83]
      body[0]: FunctionDeclaration[13,38]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,38]
          body: ReturnStatement[29,37]
            argument: Identifier[36,37] name="a"
      body[1]: ReturnStatement[38,60]
        argument: ArrayExpression[44,59]
          elements[0]: CallExpression[45,51]
            callee: Identifier[45,46] name="g"
            arguments[0]: Literal[47,48] value=1 raw="1"
            arguments[1]: Literal[49,50] value=2 raw="2"
          elements[1]: CallExpression[52,58]
            callee: Identifier[52,53] name="g"
            arguments[0]: Literal[54,55] value=3 raw="3"
            arguments[1]: Literal[56,57] value=4 raw="4"
      body[2]: FunctionDeclaration[60,82]
        id: Identifier[69,70] name="h"
        body: BlockStatement[72,82]
          body: ExpressionStatement[73,81]
            expression: CallExpression[73,81]
              callee: Identifier[73,77] name="eval"
              arguments: Literal[78,80] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  return [g(1, 2), g(3, 4)];
  function h() {
    eval("");
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}return[g(1,2),g(3,4)];function h(){eval("")}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function g(n,t){return n}return[g(1,2),g(3,4)];function h(){eval("")}}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}return[g(1,2),g(3,4)];function h(){eval("")}}
```
