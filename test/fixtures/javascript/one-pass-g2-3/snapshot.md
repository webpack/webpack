## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] {[9,10] if[12,14] ([15,16] name[16,17] )[17,18] break[19,24] ;[24,25] name[27,30] name[31,32] =[33,34] name[35,38] ([38,39] )[39,40] ;[40,41] name[43,46] ([46,47] name[47,48] )[48,49] ;[49,50] name[52,55] ([55,56] name[56,57] )[57,58] ;[58,59] }[60,61] for[62,65] ([66,67] ;[67,68] ;[68,69] )[69,70] {[71,72] if[74,76] ([77,78] name[78,82] ([82,83] string[83,86|84,85]="y" )[86,87] )[87,88] break[89,94] ;[94,95] name[97,100] name[101,102] =[103,104] name[105,108] ([108,109] )[109,110] ;[110,111] name[113,116] ([116,117] name[117,118] )[118,119] ;[119,120] name[122,125] ([125,126] name[126,127] )[127,128] ;[128,129] }[130,131] for[132,135] ([136,137] ;[137,138] ;[138,139] )[139,140] {[141,142] if[144,146] ([147,148] name[148,149] )[149,150] break[151,156] ;[156,157] name[159,162] {[163,164] name[165,166] }[167,168] =[169,170] name[171,174] ([174,175] )[175,176] ;[176,177] name[179,182] ([182,183] name[183,184] )[184,185] ;[185,186] name[188,191] ([191,192] name[192,193] )[193,194] ;[194,195] }[196,197] for[198,201] ([202,203] ;[203,204] ;[204,205] )[205,206] {[207,208] if[210,212] ([213,214] name[214,215] )[215,216] break[217,222] ;[222,223] name[225,226] :[226,227] function[228,236] name[237,238] ([238,239] )[239,240] {[241,242] }[242,243] name[245,248] ([248,249] name[249,250] )[250,251] ;[251,252] }[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="script"
  body[0]: ForStatement[0,61]
    body: BlockStatement[9,61]
      body[0]: IfStatement[12,25]
        test: Identifier[16,17] name="y"
        consequent: BreakStatement[19,25]
      body[1]: VariableDeclaration[27,41] kind="let"
        declarations: VariableDeclarator[31,40]
          id: Identifier[31,32] name="y"
          init: CallExpression[35,40]
            callee: Identifier[35,38] name="foo"
      body[2]: ExpressionStatement[43,50]
        expression: CallExpression[43,49]
          callee: Identifier[43,46] name="bar"
          arguments: Identifier[47,48] name="y"
      body[3]: ExpressionStatement[52,59]
        expression: CallExpression[52,58]
          callee: Identifier[52,55] name="bar"
          arguments: Identifier[56,57] name="y"
  body[1]: ForStatement[62,131]
    body: BlockStatement[71,131]
      body[0]: IfStatement[74,95]
        test: CallExpression[78,87]
          callee: Identifier[78,82] name="eval"
          arguments: Literal[83,86] value="y" raw="\"y\""
        consequent: BreakStatement[89,95]
      body[1]: VariableDeclaration[97,111] kind="let"
        declarations: VariableDeclarator[101,110]
          id: Identifier[101,102] name="y"
          init: CallExpression[105,110]
            callee: Identifier[105,108] name="foo"
      body[2]: ExpressionStatement[113,120]
        expression: CallExpression[113,119]
          callee: Identifier[113,116] name="bar"
          arguments: Identifier[117,118] name="y"
      body[3]: ExpressionStatement[122,129]
        expression: CallExpression[122,128]
          callee: Identifier[122,125] name="bar"
          arguments: Identifier[126,127] name="y"
  body[2]: ForStatement[132,197]
    body: BlockStatement[141,197]
      body[0]: IfStatement[144,157]
        test: Identifier[148,149] name="x"
        consequent: BreakStatement[151,157]
      body[1]: VariableDeclaration[159,177] kind="let"
        declarations: VariableDeclarator[163,176]
          id: ObjectPattern[163,168]
            properties: Property[165,166] shorthand kind="init"
              key: Identifier[165,166] name="y"
              value: Identifier[165,166] name="y"
          init: CallExpression[171,176]
            callee: Identifier[171,174] name="foo"
      body[2]: ExpressionStatement[179,186]
        expression: CallExpression[179,185]
          callee: Identifier[179,182] name="bar"
          arguments: Identifier[183,184] name="y"
      body[3]: ExpressionStatement[188,195]
        expression: CallExpression[188,194]
          callee: Identifier[188,191] name="bar"
          arguments: Identifier[192,193] name="y"
  body[3]: ForStatement[198,254]
    body: BlockStatement[207,254]
      body[0]: IfStatement[210,223]
        test: Identifier[214,215] name="x"
        consequent: BreakStatement[217,223]
      body[1]: LabeledStatement[225,243]
        label: Identifier[225,226] name="l"
        body: FunctionDeclaration[228,243]
          id: Identifier[237,238] name="h"
          body: BlockStatement[241,243]
      body[2]: ExpressionStatement[245,252]
        expression: CallExpression[245,251]
          callee: Identifier[245,248] name="bar"
          arguments: Identifier[249,250] name="h"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (21:4)
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
for(;;){if(y)break;let y=foo();bar(y),bar(y)}for(;;){if(eval(`y`))break;let y=foo();bar(y),bar(y)}for(;;){if(x)break;let{y}=foo();bar(y),bar(y)}for(;;){if(x)break;l:function h(){}bar(h)}
```
