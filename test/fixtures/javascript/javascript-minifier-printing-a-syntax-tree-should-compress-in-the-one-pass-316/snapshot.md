## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] =[27,28] name[28,37] [[37,38] num[38,39] ][39,40] )[40,41] {[41,42] return[42,48] [[48,49] name[49,50] ,[50,51] name[51,52] ][52,53] }[53,54] return[54,60] [[60,61] name[61,62] ([62,63] num[63,64] ,[64,65] num[65,66] ,[66,67] num[67,68] )[68,69] ,[69,70] name[70,71] ([71,72] num[72,73] )[73,74] ][74,75] }[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[0,76]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,76]
      body[0]: FunctionDeclaration[13,54]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="x"
        params[1]: AssignmentPattern[26,40]
          left: Identifier[26,27] name="y"
          right: MemberExpression[28,40] computed
            object: Identifier[28,37] name="arguments"
            property: Literal[38,39] value=2 raw="2"
        body: BlockStatement[41,54]
          body: ReturnStatement[42,53]
            argument: ArrayExpression[48,53]
              elements[0]: Identifier[49,50] name="x"
              elements[1]: Identifier[51,52] name="y"
      body[1]: ReturnStatement[54,75]
        argument: ArrayExpression[60,75]
          elements[0]: CallExpression[61,69]
            callee: Identifier[61,62] name="g"
            arguments[0]: Literal[63,64] value=1 raw="1"
            arguments[1]: Literal[65,66] value=2 raw="2"
            arguments[2]: Literal[67,68] value=3 raw="3"
          elements[1]: CallExpression[70,74]
            callee: Identifier[70,71] name="g"
            arguments: Literal[72,73] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(x, y = arguments[2]) {
    return [x, y];
  }
  return [g(1, 2, 3), g(5)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(x,y=arguments[2]){return[x,y]}return[g(1,2,3),g(5)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(n,r=arguments[2]){return[n,r]}return[n(1,2,3),n(5)]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(x,y=arguments[2]){return[x,y]}return[g(1,2,3),g(5)]}
```
