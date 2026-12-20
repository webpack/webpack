## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] return[30,36] name[37,38] ([38,39] )[39,40] }[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] return[58,64] name[65,66] ([66,67] )[67,68] }[69,70] function[71,79] name[80,81] ([81,82] )[82,83] {[84,85] return[86,92] name[93,94] ([94,95] )[95,96] }[97,98] function[99,107] name[108,109] ([109,110] )[110,111] {[112,113] return[114,120] name[121,122] ([122,123] )[123,124] }[125,126] return[127,133] name[134,135] ([135,136] )[136,137] }[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body: FunctionDeclaration[0,139]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,139]
      body[0]: FunctionDeclaration[15,42]
        id: Identifier[24,25] name="w"
        body: BlockStatement[28,42]
          body: ReturnStatement[30,40]
            argument: CallExpression[37,40]
              callee: Identifier[37,38] name="b"
      body[1]: FunctionDeclaration[43,70]
        id: Identifier[52,53] name="a"
        body: BlockStatement[56,70]
          body: ReturnStatement[58,68]
            argument: CallExpression[65,68]
              callee: Identifier[65,66] name="x"
      body[2]: FunctionDeclaration[71,98]
        id: Identifier[80,81] name="b"
        body: BlockStatement[84,98]
          body: ReturnStatement[86,96]
            argument: CallExpression[93,96]
              callee: Identifier[93,94] name="c"
      body[3]: FunctionDeclaration[99,126]
        id: Identifier[108,109] name="c"
        body: BlockStatement[112,126]
          body: ReturnStatement[114,124]
            argument: CallExpression[121,124]
              callee: Identifier[121,122] name="a"
      body[4]: ReturnStatement[127,137]
        argument: CallExpression[134,137]
          callee: Identifier[134,135] name="w"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function w() {
    return b();
  }
  function a() {
    return x();
  }
  function b() {
    return c();
  }
  function c() {
    return a();
  }
  return w();
}
```

## prints {"mode":"minify"}: code

```
function f(){function w(){return b()}function a(){return x()}function b(){return c()}function c(){return a()}return w()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return x()}
```

## prints {"mode":"copy"}: code

```
function f() { function w() { return b() } function a() { return x() } function b() { return c() } function c() { return a() } return w() }
```
