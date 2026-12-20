## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] if[17,19] ([19,20] num[20,21] )[21,22] {[22,23] var[23,26] name[27,28] =[28,29] num[29,30] ,[30,31] name[31,32] =[32,33] name[33,34] }[34,35] if[35,37] ([37,38] num[38,39] )[39,40] {[40,41] var[41,44] name[45,46] }[46,47] return[47,53] num[54,55] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: IfStatement[17,35]
        test: Literal[20,21] value=0 raw="0"
        consequent: BlockStatement[22,35]
          body: VariableDeclaration[23,34] kind="var"
            declarations[0]: VariableDeclarator[27,30]
              id: Identifier[27,28] name="c"
              init: Literal[29,30] value=5 raw="5"
            declarations[1]: VariableDeclarator[31,34]
              id: Identifier[31,32] name="d"
              init: Identifier[33,34] name="c"
      body[2]: IfStatement[35,47]
        test: Literal[38,39] value=0 raw="0"
        consequent: BlockStatement[40,47]
          body: VariableDeclaration[41,46] kind="var"
            declarations: VariableDeclarator[45,46]
              id: Identifier[45,46] name="e"
      body[3]: ReturnStatement[47,55]
        argument: Literal[54,55] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  if (0) {
    var c = 5, d = c;
  }
  if (0) {
    var e;
  }
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){g();if(0){var c=5,d=c}if(0){var e}return 1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return g(),1}
```

## prints {"mode":"copy"}: code

```
function f(){g();if(0){var c=5,d=c}if(0){var e}return 1}
```
