## tokenizes: tokens

```
([0,1] name[1,2] &&[2,4] false[4,9] )[9,10] &&[10,12] name[12,13] ([13,14] )[14,15] ;[15,16] ([16,17] name[17,18] ||[18,20] true[20,24] )[24,25] &&[25,27] name[27,28] ([28,29] )[29,30] ;[30,31] name[31,34] &&[34,36] false[36,41] ?[41,42] name[42,45] ([45,46] )[46,47] :[47,48] name[48,51] ([51,52] )[52,53] ;[53,54] ([54,55] !/~[55,56] name[56,57] ([57,58] )[58,59] ||[59,61] num[61,62] )[62,63] &&[63,65] name[65,66] ([66,67] )[67,68] ;[68,69] name[69,70] ([70,71] )[71,72] ,[72,73] !/~[73,74] name[74,75] ([75,76] )[76,77] ||[77,79] num[79,80] ,[80,81] name[81,82] ([82,83] )[83,84] ;[84,85] ([85,86] name[86,87] ([87,88] )[88,89] ==/!=/===/!==[89,92] name[92,93] ||[93,95] num[95,96] )[96,97] &&[97,99] name[99,100] ([100,101] )[101,102] ;[102,103] true[103,107] &&[107,109] ([109,110] name[110,111] &&[111,113] num[113,114] )[114,115] ;[115,116] function[116,124] name[125,126] ([126,127] )[127,128] {[128,129] return[129,135] ([135,136] name[136,137] ||[137,139] true[139,143] )[143,144] &&[144,146] name[146,147] ([147,148] )[148,149] }[149,150] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: LogicalExpression[0,15] operator="&&"
      left: LogicalExpression[1,9] operator="&&"
        left: Identifier[1,2] name="x"
        right: Literal[4,9] value=false raw="false"
      right: CallExpression[12,15]
        callee: Identifier[12,13] name="y"
  body[1]: ExpressionStatement[16,31]
    expression: LogicalExpression[16,30] operator="&&"
      left: LogicalExpression[17,24] operator="||"
        left: Identifier[17,18] name="x"
        right: Literal[20,24] value=true raw="true"
      right: CallExpression[27,30]
        callee: Identifier[27,28] name="y"
  body[2]: ExpressionStatement[31,54]
    expression: ConditionalExpression[31,53]
      test: LogicalExpression[31,41] operator="&&"
        left: Identifier[31,34] name="foo"
        right: Literal[36,41] value=false raw="false"
      consequent: CallExpression[42,47]
        callee: Identifier[42,45] name="foo"
      alternate: CallExpression[48,53]
        callee: Identifier[48,51] name="bar"
  body[3]: ExpressionStatement[54,69]
    expression: LogicalExpression[54,68] operator="&&"
      left: LogicalExpression[55,62] operator="||"
        left: UnaryExpression[55,59] prefix operator="!"
          argument: CallExpression[56,59]
            callee: Identifier[56,57] name="a"
        right: Literal[61,62] value=1 raw="1"
      right: CallExpression[65,68]
        callee: Identifier[65,66] name="b"
  body[4]: ExpressionStatement[69,85]
    expression: SequenceExpression[69,84]
      expressions[0]: CallExpression[69,72]
        callee: Identifier[69,70] name="x"
      expressions[1]: LogicalExpression[73,80] operator="||"
        left: UnaryExpression[73,77] prefix operator="!"
          argument: CallExpression[74,77]
            callee: Identifier[74,75] name="c"
        right: Literal[79,80] value=0 raw="0"
      expressions[2]: CallExpression[81,84]
        callee: Identifier[81,82] name="z"
  body[5]: ExpressionStatement[85,103]
    expression: LogicalExpression[85,102] operator="&&"
      left: LogicalExpression[86,96] operator="||"
        left: BinaryExpression[86,93] operator="==="
          left: CallExpression[86,89]
            callee: Identifier[86,87] name="d"
          right: Identifier[92,93] name="e"
        right: Literal[95,96] value=1 raw="1"
      right: CallExpression[99,102]
        callee: Identifier[99,100] name="f"
  body[6]: ExpressionStatement[103,116]
    expression: LogicalExpression[103,115] operator="&&"
      left: Literal[103,107] value=true raw="true"
      right: LogicalExpression[110,114] operator="&&"
        left: Identifier[110,111] name="g"
        right: Literal[113,114] value=0 raw="0"
  body[7]: FunctionDeclaration[116,150]
    id: Identifier[125,126] name="h"
    body: BlockStatement[128,150]
      body: ReturnStatement[129,149]
        argument: LogicalExpression[135,149] operator="&&"
          left: LogicalExpression[136,143] operator="||"
            left: Identifier[136,137] name="i"
            right: Literal[139,143] value=true raw="true"
          right: CallExpression[146,149]
            callee: Identifier[146,147] name="j"
```

## prints {"mode":"beautify"}: code

```
x && false && y();
(x || true) && y();
foo && false ? foo() : bar();
(!a() || 1) && b();
x(), !c() || 0, z();
(d() === e || 1) && f();
true && (g && 0);
function h() {
  return (i || true) && j();
}
```

## prints {"mode":"minify"}: code

```
x&&false&&y();(x||true)&&y();foo&&false?foo():bar();(!a()||1)&&b();x(),!c()||0,z();(d()===e||1)&&f();true&&(g&&0);function h(){return(i||true)&&j()}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
x,x,y(),foo,bar(),a(),b(),x(),c(),z(),d(),e,f(),g;function h(){return i,j()}
```

## prints {"mode":"copy"}: code

```
(x&&false)&&y();(x||true)&&y();foo&&false?foo():bar();(!a()||1)&&b();x(),!c()||0,z();(d()===e||1)&&f();true&&(g&&0);function h(){return(i||true)&&j()}
```
