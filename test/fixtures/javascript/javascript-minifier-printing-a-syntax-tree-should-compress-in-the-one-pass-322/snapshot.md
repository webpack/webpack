## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] }[37,38] return[38,44] [[44,45] name[45,46] ([46,47] num[47,48] ,[48,49] ([49,50] comment[50,61|52,59|50,52]/* name[61,62] )[62,63] =>[63,65] name[65,66] =>[66,68] num[68,69] )[69,70] ,[70,71] name[71,72] ([72,73] num[73,74] ,[74,75] num[75,76] )[76,77] ][77,78] }[78,79] end=79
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
          elements[0]: CallExpression[45,70]
            callee: Identifier[45,46] name="g"
            arguments[0]: Literal[47,48] value=1 raw="1"
            arguments[1]: ArrowFunctionExpression[49,69] expression
              params: Identifier[61,62] name="x"
              body: ArrowFunctionExpression[65,69] expression
                params: Identifier[65,66] name="y"
                body: Literal[68,69] value=2 raw="2"
          elements[1]: CallExpression[71,77]
            callee: Identifier[71,72] name="g"
            arguments[0]: Literal[73,74] value=3 raw="3"
            arguments[1]: Literal[75,76] value=4 raw="4"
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
function f(){function n(n,r){return n}return[n(1,/*! keep */n=>n=>2),3]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a}return[g(1,(/*! keep */x)=>y=>2),g(3,4)]}
```
