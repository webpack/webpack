## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] name[17,20] name[21,22] =[22,23] num[23,24] ;[24,25] name[25,26] </>/<=/>=[26,27] num[27,28] ;[28,29] name[29,30] ++/--[30,32] )[32,33] {[33,34] var[34,37] name[38,39] =[39,40] name[40,41] ,[41,42] name[42,43] =[43,44] name[44,45] ([45,46] name[46,47] )[47,48] }[48,49] }[49,50] function[50,58] name[59,60] ([60,61] )[61,62] {[62,63] var[63,66] name[67,68] =[68,69] num[69,70] ,[70,71] name[71,72] =[72,73] name[73,74] ([74,75] )[75,76] ;[76,77] name[77,80] ([80,81] name[81,82] )[82,83] ;[83,84] var[84,87] name[88,89] ;[89,90] name[90,93] ([93,94] name[94,95] =[95,96] num[96,97] ,[97,98] name[98,99] )[99,100] }[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body: ForStatement[13,49]
        init: VariableDeclaration[17,24] kind="let"
          declarations: VariableDeclarator[21,24]
            id: Identifier[21,22] name="i"
            init: Literal[23,24] value=0 raw="0"
        test: BinaryExpression[25,28] operator="<"
          left: Identifier[25,26] name="i"
          right: Literal[27,28] value=3 raw="3"
        update: UpdateExpression[29,32] operator="++"
          argument: Identifier[29,30] name="i"
        body: BlockStatement[33,49]
          body: VariableDeclaration[34,48] kind="var"
            declarations[0]: VariableDeclarator[38,41]
              id: Identifier[38,39] name="v"
              init: Identifier[40,41] name="i"
            declarations[1]: VariableDeclarator[42,48]
              id: Identifier[42,43] name="w"
              init: CallExpression[44,48]
                callee: Identifier[44,45] name="g"
                arguments: Identifier[46,47] name="i"
  body[1]: FunctionDeclaration[50,101]
    id: Identifier[59,60] name="k"
    body: BlockStatement[62,101]
      body[0]: VariableDeclaration[63,77] kind="var"
        declarations[0]: VariableDeclarator[67,70]
          id: Identifier[67,68] name="b"
          init: Literal[69,70] value=2 raw="2"
        declarations[1]: VariableDeclarator[71,76]
          id: Identifier[71,72] name="a"
          init: CallExpression[73,76]
            callee: Identifier[73,74] name="f"
      body[1]: ExpressionStatement[77,84]
        expression: CallExpression[77,83]
          callee: Identifier[77,80] name="use"
          arguments: Identifier[81,82] name="b"
      body[2]: VariableDeclaration[84,90] kind="var"
        declarations: VariableDeclarator[88,89]
          id: Identifier[88,89] name="c"
      body[3]: ExpressionStatement[90,100]
        expression: CallExpression[90,100]
          callee: Identifier[90,93] name="use"
          arguments[0]: AssignmentExpression[94,97] operator="="
            left: Identifier[94,95] name="c"
            right: Literal[96,97] value=1 raw="1"
          arguments[1]: Identifier[98,99] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (let i = 0; i < 3; i++) {
    var v = i, w = g(i);
  }
}
function k() {
  var b = 2, a = f();
  use(b);
  var c;
  use(c = 1, c);
}
```

## prints {"mode":"minify"}: code

```
function f(){for(let i=0;i<3;i++){var v=i,w=g(i)}}function k(){var b=2,a=f();use(b);var c;use(c=1,c)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(let i=0;i<3;i++)g(i)}function k(){f(),use(2);var i;use(i=1,i)}
```

## prints {"mode":"copy"}: code

```
function f(){for(let i=0;i<3;i++){var v=i,w=g(i)}}function k(){var b=2,a=f();use(b);var c;use(c=1,c)}
```
