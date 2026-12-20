## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] [[19,20] name[20,21] =>[21,23] {[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] return[28,34] name[35,36] }[36,37] ,[37,38] name[38,39] =>[39,41] {[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] name[46,47] ([47,48] )[48,49] ;[49,50] return[50,56] {[56,57] name[57,58] :[58,59] num[59,60] }[60,61] }[61,62] ,[62,63] name[63,64] =>[64,66] {[66,67] name[67,68] ([68,69] )[69,70] ;[70,71] var[71,74] name[75,76] ;[76,77] return[77,83] name[84,85] }[85,86] ][86,87] }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,88]
      body: ReturnStatement[13,87]
        argument: ArrayExpression[19,87]
          elements[0]: ArrowFunctionExpression[20,37]
            params: Identifier[20,21] name="x"
            body: BlockStatement[23,37]
              body[0]: ExpressionStatement[24,28]
                expression: CallExpression[24,27]
                  callee: Identifier[24,25] name="a"
              body[1]: ReturnStatement[28,36]
                argument: Identifier[35,36] name="b"
          elements[1]: ArrowFunctionExpression[38,62]
            params: Identifier[38,39] name="x"
            body: BlockStatement[41,62]
              body[0]: ExpressionStatement[42,46]
                expression: CallExpression[42,45]
                  callee: Identifier[42,43] name="a"
              body[1]: ExpressionStatement[46,50]
                expression: CallExpression[46,49]
                  callee: Identifier[46,47] name="b"
              body[2]: ReturnStatement[50,61]
                argument: ObjectExpression[56,61]
                  properties: Property[57,60] kind="init"
                    key: Identifier[57,58] name="c"
                    value: Literal[59,60] value=1 raw="1"
          elements[2]: ArrowFunctionExpression[63,86]
            params: Identifier[63,64] name="x"
            body: BlockStatement[66,86]
              body[0]: ExpressionStatement[67,71]
                expression: CallExpression[67,70]
                  callee: Identifier[67,68] name="a"
              body[1]: VariableDeclaration[71,77] kind="var"
                declarations: VariableDeclarator[75,76]
                  id: Identifier[75,76] name="y"
              body[2]: ReturnStatement[77,85]
                argument: Identifier[84,85] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return [
    (x) => {
      a();
      return b;
    },
    (x) => {
      a();
      b();
      return { c: 1 };
    },
    (x) => {
      a();
      var y;
      return y;
    }
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(){return[x=>{a();return b},x=>{a();b();return{c:1}},x=>{a();var y;return y}]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[r=>(a(),b),r=>(a(),b(),{c:1}),r=>{a()}]}
```

## prints {"mode":"copy"}: code

```
function f(){return[x=>{a();return b},x=>{a();b();return{c:1}},x=>{a();var y;return y}]}
```
