## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] name[22,23] ([23,24] name[24,25] ,[25,26] comment[26,37|28,35|26,28]/* name[37,38] )[38,39] {[39,40] return[40,46] name[47,48] }[48,49] return[49,55] [[55,56] name[56,57] ([57,58] num[58,59] ,[59,60] num[60,61] )[61,62] ,[62,63] name[63,64] ([64,65] num[65,66] ,[66,67] num[67,68] )[68,69] ][69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,71]
      body[0]: FunctionDeclaration[13,49]
        id: Identifier[22,23] name="g"
        params[0]: Identifier[24,25] name="a"
        params[1]: Identifier[37,38] name="b"
        body: BlockStatement[39,49]
          body: ReturnStatement[40,48]
            argument: Identifier[47,48] name="a"
      body[1]: ReturnStatement[49,70]
        argument: ArrayExpression[55,70]
          elements[0]: CallExpression[56,62]
            callee: Identifier[56,57] name="g"
            arguments[0]: Literal[58,59] value=1 raw="1"
            arguments[1]: Literal[60,61] value=2 raw="2"
          elements[1]: CallExpression[63,69]
            callee: Identifier[63,64] name="g"
            arguments[0]: Literal[65,66] value=3 raw="3"
            arguments[1]: Literal[67,68] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function g(a, b) {
    return a;
  }
  return [g(1, 2), g(3, 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){function g(a,b){return a}return[g(1,2),g(3,4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
/*! keep */function f(){return[1,3]}
```

## prints {"mode":"copy"}: code

```
function f(){function g(a,/*! keep */b){return a}return[g(1,2),g(3,4)]}
```
