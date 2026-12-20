## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] if[18,20] ([21,22] name[22,23] )[23,24] name[25,26] ([26,27] )[27,28] ;[28,29] else[30,34] name[35,36] ([36,37] )[37,38] ;[38,39] if[40,42] ([43,44] name[44,45] =[46,47] name[48,49] )[49,50] name[51,52] ([52,53] )[53,54] ;[54,55] else[56,60] {[61,62] name[63,64] ([64,65] )[65,66] }[67,68] if[69,71] ([72,73] function[73,81] ([81,82] )[82,83] {[83,84] }[84,85] ([85,86] )[86,87] )[87,88] name[89,90] ([90,91] )[91,92] ;[92,93] else[94,98] name[99,100] ([100,101] )[101,102] ;[102,103] if[104,106] ([107,108] name[108,109] )[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] else[116,120] if[121,123] ([124,125] name[125,126] )[126,127] name[128,129] ([129,130] )[130,131] ;[131,132] else[133,137] ([138,139] name[139,140] ([140,141] )[141,142] ,[142,143] name[144,145] ([145,146] )[146,147] )[147,148] ;[148,149] if[150,152] ([153,154] name[154,155] )[155,156] {[157,158] if[159,161] ([162,163] name[163,164] )[164,165] name[166,167] ([167,168] )[168,169] ;[169,170] else[171,175] name[176,177] ([177,178] )[178,179] }[180,181] else[182,186] name[187,188] ([188,189] )[189,190] ;[190,191] }[192,193] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body: FunctionDeclaration[0,193]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,193]
      body[0]: IfStatement[18,39]
        test: Identifier[22,23] name="a"
        consequent: ExpressionStatement[25,29]
          expression: CallExpression[25,28]
            callee: Identifier[25,26] name="x"
        alternate: ExpressionStatement[35,39]
          expression: CallExpression[35,38]
            callee: Identifier[35,36] name="y"
      body[1]: IfStatement[40,68]
        test: AssignmentExpression[44,49] operator="="
          left: Identifier[44,45] name="a"
          right: Identifier[48,49] name="b"
        consequent: ExpressionStatement[51,55]
          expression: CallExpression[51,54]
            callee: Identifier[51,52] name="x"
        alternate: BlockStatement[61,68]
          body: ExpressionStatement[63,66]
            expression: CallExpression[63,66]
              callee: Identifier[63,64] name="y"
      body[2]: IfStatement[69,103]
        test: CallExpression[73,87]
          callee: FunctionExpression[73,85]
            body: BlockStatement[83,85]
        consequent: ExpressionStatement[89,93]
          expression: CallExpression[89,92]
            callee: Identifier[89,90] name="x"
        alternate: ExpressionStatement[99,103]
          expression: CallExpression[99,102]
            callee: Identifier[99,100] name="y"
      body[3]: IfStatement[104,149]
        test: Identifier[108,109] name="a"
        consequent: ExpressionStatement[111,115]
          expression: CallExpression[111,114]
            callee: Identifier[111,112] name="x"
        alternate: IfStatement[121,149]
          test: Identifier[125,126] name="b"
          consequent: ExpressionStatement[128,132]
            expression: CallExpression[128,131]
              callee: Identifier[128,129] name="y"
          alternate: ExpressionStatement[138,149]
            expression: SequenceExpression[139,147]
              expressions[0]: CallExpression[139,142]
                callee: Identifier[139,140] name="x"
              expressions[1]: CallExpression[144,147]
                callee: Identifier[144,145] name="y"
      body[4]: IfStatement[150,191]
        test: Identifier[154,155] name="a"
        consequent: BlockStatement[157,181]
          body: IfStatement[159,179]
            test: Identifier[163,164] name="b"
            consequent: ExpressionStatement[166,170]
              expression: CallExpression[166,169]
                callee: Identifier[166,167] name="x"
            alternate: ExpressionStatement[176,179]
              expression: CallExpression[176,179]
                callee: Identifier[176,177] name="y"
        alternate: ExpressionStatement[187,191]
          expression: CallExpression[187,190]
            callee: Identifier[187,188] name="z"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) x(); else y();
  if (a = b) x(); else {
    y();
  }
  if (function () {}()) x(); else y();
  if (a) x(); else if (b) y(); else x(), y();
  if (a) {
    if (b) x(); else y();
  } else z();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)x();else y();if(a=b)x();else{y()}if(function(){}())x();else y();if(a)x();else if(b)y();else x(),y();if(a){if(b)x();else y()}else z()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,f){e?x():y(),(e=f)?x():y(),y(),e?x():f?y():(x(),y()),e?f?x():y():z()}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ if (a) x(); else y(); if (a = b) x(); else { y() } if (function(){}()) x(); else y(); if (a) x(); else if (b) y(); else (x(), y()); if (a) { if (b) x(); else y() } else z(); }
```
