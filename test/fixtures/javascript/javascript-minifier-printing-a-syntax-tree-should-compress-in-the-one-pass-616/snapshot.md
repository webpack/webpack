## tokenizes: tokens

```
while[0,5] ([5,6] name[6,7] )[7,8] {[8,9] if[9,11] ([11,12] name[12,13] )[13,14] continue[14,22] ;[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] name[27,28] ([28,29] )[29,30] }[30,31] name[31,32] ([32,33] )[33,34] ;[34,35] for[35,38] ([38,39] ;[39,40] ;[40,41] )[41,42] {[42,43] if[43,45] ([45,46] name[46,47] )[47,48] continue[48,56] ;[56,57] name[57,58] ([58,59] )[59,60] ;[60,61] if[61,63] ([63,64] name[64,65] )[65,66] continue[66,74] ;[74,75] name[75,76] ([76,77] )[77,78] ;[78,79] name[79,80] ([80,81] )[81,82] }[82,83] name[83,84] ([84,85] )[85,86] ;[86,87] for[87,90] ([90,91] ;[91,92] ;[92,93] )[93,94] {[94,95] if[95,97] ([97,98] name[98,99] )[99,100] continue[100,108] ;[108,109] name[109,110] ([110,111] )[111,112] ;[112,113] name[113,114] =[114,115] {[115,116] }[116,117] }[117,118] name[118,119] ([119,120] )[120,121] ;[121,122] if[122,124] ([124,125] name[125,126] )[126,127] for[127,130] ([130,131] ;[131,132] ;[132,133] )[133,134] {[134,135] if[135,137] ([137,138] name[138,139] )[139,140] continue[140,148] ;[148,149] name[149,150] ([150,151] )[151,152] ;[152,153] name[153,154] ([154,155] )[155,156] }[156,157] else[157,161] name[162,163] ([163,164] )[164,165] ;[165,166] for[166,169] ([169,170] ;[170,171] ;[171,172] )[172,173] {[173,174] }[174,175] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: WhileStatement[0,31]
    test: Identifier[6,7] name="x"
    body: BlockStatement[8,31]
      body[0]: IfStatement[9,23]
        test: Identifier[12,13] name="y"
        consequent: ContinueStatement[14,23]
      body[1]: ExpressionStatement[23,27]
        expression: CallExpression[23,26]
          callee: Identifier[23,24] name="z"
      body[2]: ExpressionStatement[27,30]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="w"
  body[1]: ExpressionStatement[31,35]
    expression: CallExpression[31,34]
      callee: Identifier[31,32] name="g"
  body[2]: ForStatement[35,83]
    body: BlockStatement[42,83]
      body[0]: IfStatement[43,57]
        test: Identifier[46,47] name="y"
        consequent: ContinueStatement[48,57]
      body[1]: ExpressionStatement[57,61]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="z"
      body[2]: IfStatement[61,75]
        test: Identifier[64,65] name="q"
        consequent: ContinueStatement[66,75]
      body[3]: ExpressionStatement[75,79]
        expression: CallExpression[75,78]
          callee: Identifier[75,76] name="w"
      body[4]: ExpressionStatement[79,82]
        expression: CallExpression[79,82]
          callee: Identifier[79,80] name="v"
  body[3]: ExpressionStatement[83,87]
    expression: CallExpression[83,86]
      callee: Identifier[83,84] name="g"
  body[4]: ForStatement[87,118]
    body: BlockStatement[94,118]
      body[0]: IfStatement[95,109]
        test: Identifier[98,99] name="y"
        consequent: ContinueStatement[100,109]
      body[1]: ExpressionStatement[109,113]
        expression: CallExpression[109,112]
          callee: Identifier[109,110] name="z"
      body[2]: ExpressionStatement[113,117]
        expression: AssignmentExpression[113,117] operator="="
          left: Identifier[113,114] name="a"
          right: ObjectExpression[115,117]
  body[5]: ExpressionStatement[118,122]
    expression: CallExpression[118,121]
      callee: Identifier[118,119] name="g"
  body[6]: IfStatement[122,166]
    test: Identifier[125,126] name="a"
    consequent: ForStatement[127,157]
      body: BlockStatement[134,157]
        body[0]: IfStatement[135,149]
          test: Identifier[138,139] name="y"
          consequent: ContinueStatement[140,149]
        body[1]: ExpressionStatement[149,153]
          expression: CallExpression[149,152]
            callee: Identifier[149,150] name="z"
        body[2]: ExpressionStatement[153,156]
          expression: CallExpression[153,156]
            callee: Identifier[153,154] name="w"
    alternate: ExpressionStatement[162,166]
      expression: CallExpression[162,165]
        callee: Identifier[162,163] name="q"
  body[7]: ForStatement[166,175]
    body: BlockStatement[173,175]
```

## prints {"mode":"beautify"}: code

```
while (x) {
  if (y) continue;
  z();
  w();
}
g();
for (;;) {
  if (y) continue;
  z();
  if (q) continue;
  w();
  v();
}
g();
for (;;) {
  if (y) continue;
  z();
  a = {};
}
g();
if (a) for (;;) {
  if (y) continue;
  z();
  w();
} else q();
for (;;) {}
```

## prints {"mode":"minify"}: code

```
while(x){if(y)continue;z();w()}g();for(;;){if(y)continue;z();if(q)continue;w();v()}g();for(;;){if(y)continue;z();a={}}g();if(a)for(;;){if(y)continue;z();w()}else q();for(;;){}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
while(x)if(!y)z(),w();for(g();;)if(!y){z();if(!q)w(),v()}for(g();;)if(!y)z(),a={};g();if(a)for(;;){if(!y)z(),w()}else q();for(;;);
```

## prints {"mode":"copy"}: code

```
while(x){if(y)continue;z();w()}g();for(;;){if(y)continue;z();if(q)continue;w();v()}g();for(;;){if(y)continue;z();a={}}g();if(a)for(;;){if(y)continue;z();w()}else q();for(;;){}
```
