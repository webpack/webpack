## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] if[7,9] ([10,11] name[11,12] )[12,13] name[14,17] ([17,18] )[18,19] ;[19,20] else[21,25] ;[25,26] else[27,31] name[32,35] ([35,36] )[36,37] ;[37,38] if[39,41] ([42,43] name[43,44] )[44,45] if[46,48] ([49,50] name[50,51] )[51,52] ;[52,53] else[54,58] name[59,62] ([62,63] )[63,64] ;[64,65] else[66,70] name[71,74] ([74,75] )[75,76] ;[76,77] if[78,80] ([81,82] name[82,83] )[83,84] for[85,88] ([89,90] ;[90,91] ;[91,92] )[92,93] if[94,96] ([97,98] name[98,99] )[99,100] name[101,104] ([104,105] )[105,106] ;[106,107] else[108,112] ;[112,113] else[114,118] name[119,122] ([122,123] )[123,124] ;[124,125] if[126,128] ([129,130] name[130,131] )[131,132] if[133,135] ([136,137] name[137,138] )[138,139] name[140,143] ([143,144] )[144,145] ;[145,146] else[147,151] {[152,153] }[153,154] else[155,159] name[160,163] ([163,164] )[164,165] ;[165,166] if[167,169] ([170,171] name[171,172] )[172,173] if[174,176] ([177,178] name[178,179] )[179,180] name[181,184] ([184,185] )[185,186] ;[186,187] else[188,192] name[193,194] ([194,195] )[195,196] ;[196,197] else[198,202] name[203,206] ([206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: IfStatement[0,38]
    test: Identifier[4,5] name="x"
    consequent: IfStatement[7,26]
      test: Identifier[11,12] name="y"
      consequent: ExpressionStatement[14,20]
        expression: CallExpression[14,19]
          callee: Identifier[14,17] name="foo"
      alternate: EmptyStatement[25,26]
    alternate: ExpressionStatement[32,38]
      expression: CallExpression[32,37]
        callee: Identifier[32,35] name="bar"
  body[1]: IfStatement[39,77]
    test: Identifier[43,44] name="x"
    consequent: IfStatement[46,65]
      test: Identifier[50,51] name="y"
      consequent: EmptyStatement[52,53]
      alternate: ExpressionStatement[59,65]
        expression: CallExpression[59,64]
          callee: Identifier[59,62] name="foo"
    alternate: ExpressionStatement[71,77]
      expression: CallExpression[71,76]
        callee: Identifier[71,74] name="bar"
  body[2]: IfStatement[78,125]
    test: Identifier[82,83] name="x"
    consequent: ForStatement[85,113]
      body: IfStatement[94,113]
        test: Identifier[98,99] name="y"
        consequent: ExpressionStatement[101,107]
          expression: CallExpression[101,106]
            callee: Identifier[101,104] name="foo"
        alternate: EmptyStatement[112,113]
    alternate: ExpressionStatement[119,125]
      expression: CallExpression[119,124]
        callee: Identifier[119,122] name="bar"
  body[3]: IfStatement[126,166]
    test: Identifier[130,131] name="x"
    consequent: IfStatement[133,154]
      test: Identifier[137,138] name="y"
      consequent: ExpressionStatement[140,146]
        expression: CallExpression[140,145]
          callee: Identifier[140,143] name="foo"
      alternate: BlockStatement[152,154]
    alternate: ExpressionStatement[160,166]
      expression: CallExpression[160,165]
        callee: Identifier[160,163] name="bar"
  body[4]: IfStatement[167,209]
    test: Identifier[171,172] name="x"
    consequent: IfStatement[174,197]
      test: Identifier[178,179] name="y"
      consequent: ExpressionStatement[181,187]
        expression: CallExpression[181,186]
          callee: Identifier[181,184] name="foo"
      alternate: ExpressionStatement[193,197]
        expression: CallExpression[193,196]
          callee: Identifier[193,194] name="g"
    alternate: ExpressionStatement[203,209]
      expression: CallExpression[203,208]
        callee: Identifier[203,206] name="bar"
```

## prints {"mode":"beautify"}: code

```
if (x) if (y) foo(); else ; else bar();
if (x) if (y) ; else foo(); else bar();
if (x) for (;;) if (y) foo(); else ; else bar();
if (x) if (y) foo(); else {} else bar();
if (x) if (y) foo(); else g(); else bar();
```

## prints {"mode":"minify"}: code

```
if(x)if(y)foo();else;else bar();if(x)if(y);else foo();else bar();if(x)for(;;)if(y)foo();else;else bar();if(x)if(y)foo();else{}else bar();if(x)if(y)foo();else g();else bar();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
if(x){if(y)foo()}else bar();if(x){if(!y)foo()}else bar();if(x){for(;;)if(y)foo()}else bar();if(x){if(y)foo()}else bar();x?y?foo():g():bar();
```

## prints {"mode":"copy"}: code

```
if (x) if (y) foo(); else; else bar();
if (x) if (y); else foo(); else bar();
if (x) for (;;) if (y) foo(); else; else bar();
if (x) if (y) foo(); else {} else bar();
if (x) if (y) foo(); else g(); else bar();

```
