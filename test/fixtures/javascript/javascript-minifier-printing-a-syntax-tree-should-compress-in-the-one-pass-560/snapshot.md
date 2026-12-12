## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] for[5,8] ([8,9] ;[9,10] ;[10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] name[18,19] ([19,20] )[20,21] }[21,22] else[22,26] name[27,28] ([28,29] )[29,30] ;[30,31] if[31,33] ([33,34] name[34,35] )[35,36] for[36,39] ([39,40] ;[40,41] ;[41,42] )[42,43] {[43,44] if[44,46] ([46,47] name[47,48] )[48,49] break[49,54] ;[54,55] else[55,59] if[60,62] ([62,63] name[63,64] )[64,65] name[65,66] ([66,67] )[67,68] }[68,69] else[69,73] name[74,75] ([75,76] )[76,77] ;[77,78] if[78,80] ([80,81] name[81,82] )[82,83] name[83,84] :[84,85] while[85,90] ([90,91] name[91,92] )[92,93] {[93,94] if[94,96] ([96,97] name[97,98] )[98,99] name[99,100] ([100,101] )[101,102] }[102,103] else[103,107] name[108,109] ([109,110] )[110,111] ;[111,112] if[112,114] ([114,115] name[115,116] )[116,117] while[117,122] ([122,123] name[123,124] )[124,125] {[125,126] if[126,128] ([128,129] name[129,130] )[130,131] name[131,132] ([132,133] )[133,134] ;[134,135] else[135,139] name[140,141] ([141,142] )[142,143] }[143,144] else[144,148] name[149,150] ([150,151] )[151,152] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: IfStatement[0,31]
    test: Identifier[3,4] name="q"
    consequent: ForStatement[5,22]
      body: BlockStatement[12,22]
        body: IfStatement[13,21]
          test: Identifier[16,17] name="y"
          consequent: ExpressionStatement[18,21]
            expression: CallExpression[18,21]
              callee: Identifier[18,19] name="z"
    alternate: ExpressionStatement[27,31]
      expression: CallExpression[27,30]
        callee: Identifier[27,28] name="w"
  body[1]: IfStatement[31,78]
    test: Identifier[34,35] name="q"
    consequent: ForStatement[36,69]
      body: BlockStatement[43,69]
        body: IfStatement[44,68]
          test: Identifier[47,48] name="x"
          consequent: BreakStatement[49,55]
          alternate: IfStatement[60,68]
            test: Identifier[63,64] name="y"
            consequent: ExpressionStatement[65,68]
              expression: CallExpression[65,68]
                callee: Identifier[65,66] name="z"
    alternate: ExpressionStatement[74,78]
      expression: CallExpression[74,77]
        callee: Identifier[74,75] name="w"
  body[2]: IfStatement[78,112]
    test: Identifier[81,82] name="q"
    consequent: LabeledStatement[83,103]
      label: Identifier[83,84] name="l"
      body: WhileStatement[85,103]
        test: Identifier[91,92] name="a"
        body: BlockStatement[93,103]
          body: IfStatement[94,102]
            test: Identifier[97,98] name="y"
            consequent: ExpressionStatement[99,102]
              expression: CallExpression[99,102]
                callee: Identifier[99,100] name="z"
    alternate: ExpressionStatement[108,112]
      expression: CallExpression[108,111]
        callee: Identifier[108,109] name="w"
  body[3]: IfStatement[112,152]
    test: Identifier[115,116] name="q"
    consequent: WhileStatement[117,144]
      test: Identifier[123,124] name="a"
      body: BlockStatement[125,144]
        body: IfStatement[126,143]
          test: Identifier[129,130] name="y"
          consequent: ExpressionStatement[131,135]
            expression: CallExpression[131,134]
              callee: Identifier[131,132] name="z"
          alternate: ExpressionStatement[140,143]
            expression: CallExpression[140,143]
              callee: Identifier[140,141] name="v"
    alternate: ExpressionStatement[149,152]
      expression: CallExpression[149,152]
        callee: Identifier[149,150] name="w"
```

## prints {"mode":"beautify"}: code

```
if (q) for (;;) {
  if (y) z();
} else w();
if (q) for (;;) {
  if (x) break; else if (y) z();
} else w();
if (q) l: while (a) {
  if (y) z();
} else w();
if (q) while (a) {
  if (y) z(); else v();
} else w();
```

## prints {"mode":"minify"}: code

```
if(q)for(;;){if(y)z()}else w();if(q)for(;;){if(x)break;else if(y)z()}else w();if(q)l:while(a){if(y)z()}else w();if(q)while(a){if(y)z();else v()}else w();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(q)for(;;){if(y)z()}else w();if(q)for(;!x;){if(y)z()}else w();if(q)while(a){if(y)z()}else w();if(q)while(a)y?z():v();else w();
```

## prints {"mode":"copy"}: code

```
if(q)for(;;){if(y)z()}else w();if(q)for(;;){if(x)break;else if(y)z()}else w();if(q)l:while(a){if(y)z()}else w();if(q)while(a){if(y)z();else v()}else w()
```
