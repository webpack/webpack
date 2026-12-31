## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] .[21,22] name[22,23] ;[23,24] function[24,32] name[33,34] ([34,35] name[35,36] ,[36,37] name[37,38] )[38,39] {[39,40] return[40,46] name[47,48] }[48,49] return[49,55] [[55,56] name[56,57] ([57,58] name[58,59] ,[59,60] name[60,61] )[61,62] ,[62,63] name[63,64] ([64,65] name[65,66] ,[66,67] num[67,68] )[68,69] ][69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="z"
    body: BlockStatement[13,71]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="q"
          init: MemberExpression[20,23]
            object: Identifier[20,21] name="z"
            property: Identifier[22,23] name="p"
      body[1]: FunctionDeclaration[24,49]
        id: Identifier[33,34] name="g"
        params[0]: Identifier[35,36] name="a"
        params[1]: Identifier[37,38] name="b"
        body: BlockStatement[39,49]
          body: ReturnStatement[40,48]
            argument: Identifier[47,48] name="a"
      body[2]: ReturnStatement[49,70]
        argument: ArrayExpression[55,70]
          elements[0]: CallExpression[56,62]
            callee: Identifier[56,57] name="g"
            arguments[0]: Identifier[58,59] name="x"
            arguments[1]: Identifier[60,61] name="q"
          elements[1]: CallExpression[63,69]
            callee: Identifier[63,64] name="g"
            arguments[0]: Identifier[65,66] name="y"
            arguments[1]: Literal[67,68] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(z) {
  var q = z.p;
  function g(a, b) {
    return a;
  }
  return [g(x, q), g(y, 2)];
}
```

## prints {"mode":"minify"}: code

```
function f(z){var q=z.p;function g(a,b){return a}return[g(x,q),g(y,2)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n.p,[x,y]}
```

## prints {"mode":"copy"}: code

```
function f(z){var q=z.p;function g(a,b){return a}return[g(x,q),g(y,2)]}
```
