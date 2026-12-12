## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] ([3,4] name[4,5] ||[5,7] !/~[7,8] num[8,9] )[9,10] ;[10,11] name[11,12] =[12,13] !/~[13,14] ([14,15] name[15,16] &&[16,18] !/~[18,19] num[19,20] )[20,21] ;[21,22] if[22,24] ([24,25] !/~[25,26] !/~[26,27] name[27,28] ||[28,30] !/~[30,31] !/~[31,32] name[32,33] )[33,34] throw[34,39] num[40,41] ;[41,42] name[42,43] =[43,44] name[44,45] ||[45,47] !/~[47,48] num[48,49] ;[49,50] if[50,52] ([52,53] name[53,54] &&[54,56] ([56,57] name[57,58] ?[58,59] !/~[59,60] num[60,61] :[61,62] name[62,63] )[63,64] )[64,65] name[65,66] ([66,67] )[67,68] ;[68,69] if[69,71] ([71,72] name[72,73] &&[73,75] ([75,76] name[76,77] &&[77,79] !/~[79,80] num[80,81] )[81,82] )[82,83] name[83,84] ([84,85] )[85,86] ;[86,87] name[87,88] =[88,89] name[89,90] ??[90,92] !/~[92,93] num[93,94] ;[94,95] if[95,97] ([97,98] name[98,99] ??[99,101] !/~[101,102] !/~[102,103] name[103,104] )[104,105] name[105,106] ([106,107] )[107,108] ;[108,109] if[109,111] ([111,112] !/~[112,113] num[113,114] )[114,115] name[115,116] ([116,117] )[117,118] ;[118,119] while[119,124] ([124,125] !/~[125,126] num[126,127] )[127,128] name[128,129] ([129,130] )[130,131] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="v"
      right: UnaryExpression[2,10] prefix operator="!"
        argument: LogicalExpression[4,9] operator="||"
          left: Identifier[4,5] name="a"
          right: UnaryExpression[7,9] prefix operator="!"
            argument: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,22]
    expression: AssignmentExpression[11,21] operator="="
      left: Identifier[11,12] name="v"
      right: UnaryExpression[13,21] prefix operator="!"
        argument: LogicalExpression[15,20] operator="&&"
          left: Identifier[15,16] name="a"
          right: UnaryExpression[18,20] prefix operator="!"
            argument: Literal[19,20] value=1 raw="1"
  body[2]: IfStatement[22,42]
    test: LogicalExpression[25,33] operator="||"
      left: UnaryExpression[25,28] prefix operator="!"
        argument: UnaryExpression[26,28] prefix operator="!"
          argument: Identifier[27,28] name="a"
      right: UnaryExpression[30,33] prefix operator="!"
        argument: UnaryExpression[31,33] prefix operator="!"
          argument: Identifier[32,33] name="b"
    consequent: ThrowStatement[34,42]
      argument: Literal[40,41] value=0 raw="0"
  body[3]: ExpressionStatement[42,50]
    expression: AssignmentExpression[42,49] operator="="
      left: Identifier[42,43] name="x"
      right: LogicalExpression[44,49] operator="||"
        left: Identifier[44,45] name="a"
        right: UnaryExpression[47,49] prefix operator="!"
          argument: Literal[48,49] value=0 raw="0"
  body[4]: IfStatement[50,69]
    test: LogicalExpression[53,64] operator="&&"
      left: Identifier[53,54] name="a"
      right: ConditionalExpression[57,63]
        test: Identifier[57,58] name="b"
        consequent: UnaryExpression[59,61] prefix operator="!"
          argument: Literal[60,61] value=0 raw="0"
        alternate: Identifier[62,63] name="c"
    consequent: ExpressionStatement[65,69]
      expression: CallExpression[65,68]
        callee: Identifier[65,66] name="d"
  body[5]: IfStatement[69,87]
    test: LogicalExpression[72,82] operator="&&"
      left: Identifier[72,73] name="a"
      right: LogicalExpression[76,81] operator="&&"
        left: Identifier[76,77] name="x"
        right: UnaryExpression[79,81] prefix operator="!"
          argument: Literal[80,81] value=0 raw="0"
    consequent: ExpressionStatement[83,87]
      expression: CallExpression[83,86]
        callee: Identifier[83,84] name="f"
  body[6]: ExpressionStatement[87,95]
    expression: AssignmentExpression[87,94] operator="="
      left: Identifier[87,88] name="x"
      right: LogicalExpression[89,94] operator="??"
        left: Identifier[89,90] name="a"
        right: UnaryExpression[92,94] prefix operator="!"
          argument: Literal[93,94] value=0 raw="0"
  body[7]: IfStatement[95,109]
    test: LogicalExpression[98,104] operator="??"
      left: Identifier[98,99] name="a"
      right: UnaryExpression[101,104] prefix operator="!"
        argument: UnaryExpression[102,104] prefix operator="!"
          argument: Identifier[103,104] name="b"
    consequent: ExpressionStatement[105,109]
      expression: CallExpression[105,108]
        callee: Identifier[105,106] name="g"
  body[8]: IfStatement[109,119]
    test: UnaryExpression[112,114] prefix operator="!"
      argument: Literal[113,114] value=0 raw="0"
    consequent: ExpressionStatement[115,119]
      expression: CallExpression[115,118]
        callee: Identifier[115,116] name="h"
  body[9]: WhileStatement[119,131]
    test: UnaryExpression[125,127] prefix operator="!"
      argument: Literal[126,127] value=1 raw="1"
    body: ExpressionStatement[128,131]
      expression: CallExpression[128,131]
        callee: Identifier[128,129] name="k"
```

## prints {"mode":"beautify"}: code

```
v = !(a || !0);
v = !(a && !1);
if (!!a || !!b) throw 0;
x = a || !0;
if (a && (b ? !0 : c)) d();
if (a && (x && !0)) f();
x = a ?? !0;
if (a ?? !!b) g();
if (!0) h();
while (!1) k();
```

## prints {"mode":"minify"}: code

```
v=!(a||!0);v=!(a&&!1);if(!!a||!!b)throw 0;x=a||!0;if(a&&(b?!0:c))d();if(a&&(x&&!0))f();x=a??!0;if(a??!!b)g();if(!0)h();while(!1)k();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
v=!(a||1),v=!(a&&0);if(a||b)throw 0;x=a||!0;if(a&&(b||c))d();if(a&&x)f();x=a??!0;if(a??!!b)g();h();
```

## prints {"mode":"copy"}: code

```
v=!(a||!0);v=!(a&&!1);if(!!a||!!b)throw 0;x=a||!0;if(a&&(b?!0:c))d();if(a&&(x&&!0))f();x=a??!0;if(a??!!b)g();if(!0)h();while(!1)k()
```
