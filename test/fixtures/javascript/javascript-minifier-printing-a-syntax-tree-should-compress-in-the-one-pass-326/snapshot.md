## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] {[28,29] return[29,35] name[36,37] +/-[37,38] name[38,39] }[39,40] return[40,46] [[46,47] name[47,48] ([48,49] num[49,50] ,[50,51] num[51,52] )[52,53] ,[53,54] name[54,55] ([55,56] num[56,57] ,[57,58] num[58,59] )[59,60] ][60,61] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,62]
      body[0]: FunctionDeclaration[13,40]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[26,27] name="b"
        body: BlockStatement[28,40]
          body: ReturnStatement[29,39]
            argument: BinaryExpression[36,39] operator="+"
              left: Identifier[36,37] name="a"
              right: Identifier[38,39] name="b"
      body[1]: ReturnStatement[40,61]
        argument: ArrayExpression[46,61]
          elements[0]: CallExpression[47,53]
            callee: Identifier[47,48] name="g"
            arguments[0]: Literal[49,50] value=1 raw="1"
            arguments[1]: Literal[51,52] value=2 raw="2"
          elements[1]: CallExpression[54,60]
            callee: Identifier[54,55] name="g"
            arguments[0]: Literal[56,57] value=3 raw="3"
            arguments[1]: Literal[58,59] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a + b;
  }
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a+b}return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[3,7]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,b){return a+b}return[g(1,2),g(3,4)]}
```
