## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ,[18,19] name[19,20] ,[20,21] name[21,22] ;[22,23] name[23,24] =[24,25] name[25,26] ([26,27] )[27,28] ,[28,29] name[29,30] =[30,31] name[31,32] ([32,33] )[33,34] ,[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] return[39,45] [[45,46] name[46,47] ,[47,48] name[48,49] ,[49,50] name[50,51] ][51,52] }[52,53] function[53,61] name[62,64] ([64,65] )[65,66] {[66,67] var[67,70] name[71,72] ,[72,73] name[73,74] ;[74,75] name[75,76] =[76,77] name[77,78] ([78,79] )[79,80] ,[80,81] name[81,82] =[82,83] name[83,84] ([84,85] )[85,86] ;[86,87] name[87,90] name[91,92] ,[92,93] name[93,94] ;[94,95] name[95,96] =[96,97] num[97,98] ,[98,99] name[99,100] =[100,101] name[101,102] ;[102,103] return[103,109] [[109,110] name[110,111] ,[111,112] name[112,113] ,[113,114] name[114,115] ,[115,116] name[116,117] ][117,118] }[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations[0]: VariableDeclarator[17,18]
          id: Identifier[17,18] name="a"
        declarations[1]: VariableDeclarator[19,20]
          id: Identifier[19,20] name="b"
        declarations[2]: VariableDeclarator[21,22]
          id: Identifier[21,22] name="c"
      body[1]: ExpressionStatement[23,39]
        expression: SequenceExpression[23,38]
          expressions[0]: AssignmentExpression[23,28] operator="="
            left: Identifier[23,24] name="a"
            right: CallExpression[25,28]
              callee: Identifier[25,26] name="g"
          expressions[1]: AssignmentExpression[29,34] operator="="
            left: Identifier[29,30] name="c"
            right: CallExpression[31,34]
              callee: Identifier[31,32] name="h"
          expressions[2]: CallExpression[35,38]
            callee: Identifier[35,36] name="k"
      body[2]: ReturnStatement[39,52]
        argument: ArrayExpression[45,52]
          elements[0]: Identifier[46,47] name="a"
          elements[1]: Identifier[48,49] name="b"
          elements[2]: Identifier[50,51] name="c"
  body[1]: FunctionDeclaration[53,119]
    id: Identifier[62,64] name="h2"
    body: BlockStatement[66,119]
      body[0]: VariableDeclaration[67,75] kind="var"
        declarations[0]: VariableDeclarator[71,72]
          id: Identifier[71,72] name="a"
        declarations[1]: VariableDeclarator[73,74]
          id: Identifier[73,74] name="b"
      body[1]: ExpressionStatement[75,87]
        expression: SequenceExpression[75,86]
          expressions[0]: AssignmentExpression[75,80] operator="="
            left: Identifier[75,76] name="b"
            right: CallExpression[77,80]
              callee: Identifier[77,78] name="g"
          expressions[1]: AssignmentExpression[81,86] operator="="
            left: Identifier[81,82] name="a"
            right: CallExpression[83,86]
              callee: Identifier[83,84] name="h"
      body[2]: VariableDeclaration[87,95] kind="let"
        declarations[0]: VariableDeclarator[91,92]
          id: Identifier[91,92] name="c"
        declarations[1]: VariableDeclarator[93,94]
          id: Identifier[93,94] name="d"
      body[3]: ExpressionStatement[95,103]
        expression: SequenceExpression[95,102]
          expressions[0]: AssignmentExpression[95,98] operator="="
            left: Identifier[95,96] name="c"
            right: Literal[97,98] value=1 raw="1"
          expressions[1]: AssignmentExpression[99,102] operator="="
            left: Identifier[99,100] name="d"
            right: Identifier[101,102] name="a"
      body[4]: ReturnStatement[103,118]
        argument: ArrayExpression[109,118]
          elements[0]: Identifier[110,111] name="a"
          elements[1]: Identifier[112,113] name="b"
          elements[2]: Identifier[114,115] name="c"
          elements[3]: Identifier[116,117] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a, b, c;
  a = g(), c = h(), k();
  return [a, b, c];
}
function h2() {
  var a, b;
  b = g(), a = h();
  let c, d;
  c = 1, d = a;
  return [a, b, c, d];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a,b,c;a=g(),c=h(),k();return[a,b,c]}function h2(){var a,b;b=g(),a=h();let c,d;c=1,d=a;return[a,b,c,d]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var a=g(),c,n=h();k();return[a,c,n]}function h2(){var a,c=g();a=h();return[a,c,1,a]}
```

## prints {"mode":"copy"}: code

```
function f(){var a,b,c;a=g(),c=h(),k();return[a,b,c]}function h2(){var a,b;b=g(),a=h();let c,d;c=1,d=a;return[a,b,c,d]}
```
