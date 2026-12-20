## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ([46,47] num[47,48] ,[48,49] ([49,50] )[50,51] =>[51,53] comment[53,64|55,62|53,55]/* num[64,65] )[65,66] ,[66,67] name[67,68] ([68,69] num[69,70] ,[70,71] ([71,72] )[72,73] =>[73,75] num[75,76] )[76,77] ][77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,79]
      body[0]: FunctionDeclaration[13,38]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,38]
          body: ReturnStatement[29,37]
            argument: Identifier[36,37] name="a"
      body[1]: ReturnStatement[38,78]
        argument: ArrayExpression[44,78]
          elements[0]: CallExpression[45,66]
            callee: Identifier[45,46] name="g"
            arguments[0]: Literal[47,48] value=1 raw="1"
            arguments[1]: ArrowFunctionExpression[49,65] expression
              body: Literal[64,65] value=2 raw="2"
          elements[1]: CallExpression[67,77]
            callee: Identifier[67,68] name="g"
            arguments[0]: Literal[69,70] value=3 raw="3"
            arguments[1]: ArrowFunctionExpression[71,76] expression
              body: Literal[75,76] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  return [g(1, () => 2), g(3, () => 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}return[g(1,()=>2),g(3,()=>4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,r){return n}return[n(1,()=>/*! keep */2),3]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}return[g(1,()=>/*! keep */2),g(3,()=>4)]}
```
