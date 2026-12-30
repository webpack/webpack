## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] {[18,19] name[20,21] ,[21,22] name[23,24] :[24,25] [[26,27] name[27,28] ][28,29] }[30,31] =[32,33] name[34,35] ;[35,36] var[37,40] [[41,42] name[42,43] ,[43,44] ,[45,46] name[47,48] ][48,49] =[50,51] name[52,53] ;[53,54] return[55,61] name[62,63] +/-[64,65] name[66,67] +/-[68,69] name[70,71] +/-[72,73] name[74,75] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: FunctionDeclaration[0,77]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,77]
      body[0]: VariableDeclaration[14,36] kind="var"
        declarations: VariableDeclarator[18,35]
          id: ObjectPattern[18,31]
            properties[0]: Property[20,21] shorthand kind="init"
              key: Identifier[20,21] name="a"
              value: Identifier[20,21] name="a"
            properties[1]: Property[23,29] kind="init"
              key: Identifier[23,24] name="b"
              value: ArrayPattern[26,29]
                elements: Identifier[27,28] name="c"
          init: Identifier[34,35] name="o"
      body[1]: VariableDeclaration[37,54] kind="var"
        declarations: VariableDeclarator[41,53]
          id: ArrayPattern[41,49]
            elements[0]: Identifier[42,43] name="d"
            elements[1]: null
            elements[2]: Identifier[47,48] name="e"
          init: Identifier[52,53] name="o"
      body[2]: ReturnStatement[55,75]
        argument: BinaryExpression[62,75] operator="+"
          left: BinaryExpression[62,71] operator="+"
            left: BinaryExpression[62,67] operator="+"
              left: Identifier[62,63] name="a"
              right: Identifier[66,67] name="c"
            right: Identifier[70,71] name="d"
          right: Identifier[74,75] name="e"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var { a, b: [c] } = o;
  var [d, , e] = o;
  return a + c + d + e;
}
```

## prints {"mode":"minify"}: code

```
function f(){var{a,b:[c]}=o;var[d,,e]=o;return a+c+d+e}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var{a:r,b:[a]}=o,[e,,n]=o;return r+a+e+n}
```

## prints {"mode":"copy"}: code

```
function f(){ var { a, b: [c] } = o; var [d, , e] = o; return a + c + d + e }
```
