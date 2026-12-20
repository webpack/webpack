## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ([46,47] num[47,48] ,[48,49] num[49,50] )[50,51] ,[51,52] name[52,53] ([53,54] name[54,55] ,[55,56] name[56,57] ([57,58] )[58,59] )[59,60] ,[60,61] name[61,62] ([62,63] num[63,64] ,[64,65] num[65,66] ,[66,67] num[67,68] )[68,69] ,[69,70] name[70,71] ([71,72] ...[72,75] name[75,76] ,[76,77] num[77,78] )[78,79] ][79,80] }[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: FunctionDeclaration[0,81]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,81]
      body[0]: FunctionDeclaration[13,38]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,38]
          body: ReturnStatement[29,37]
            argument: Identifier[36,37] name="a"
      body[1]: ReturnStatement[38,80]
        argument: ArrayExpression[44,80]
          elements[0]: CallExpression[45,51]
            callee: Identifier[45,46] name="g"
            arguments[0]: Literal[47,48] value=1 raw="1"
            arguments[1]: Literal[49,50] value=2 raw="2"
          elements[1]: CallExpression[52,60]
            callee: Identifier[52,53] name="g"
            arguments[0]: Identifier[54,55] name="x"
            arguments[1]: CallExpression[56,59]
              callee: Identifier[56,57] name="y"
          elements[2]: CallExpression[61,69]
            callee: Identifier[61,62] name="g"
            arguments[0]: Literal[63,64] value=1 raw="1"
            arguments[1]: Literal[65,66] value=2 raw="2"
            arguments[2]: Literal[67,68] value=3 raw="3"
          elements[3]: CallExpression[70,79]
            callee: Identifier[70,71] name="g"
            arguments[0]: SpreadElement[72,76]
              argument: Identifier[75,76] name="z"
            arguments[1]: Literal[77,78] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  return [g(1, 2), g(x, y()), g(1, 2, 3), g(...z, 1)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}return[g(1,2),g(x,y()),g(1,2,3),g(...z,1)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,g){return n}return[1,n(x,y()),1,n(...z,1)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}return[g(1,2),g(x,y()),g(1,2,3),g(...z,1)]}
```
