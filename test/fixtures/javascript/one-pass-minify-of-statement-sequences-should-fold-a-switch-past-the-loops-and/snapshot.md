## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] num[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] {[31,32] for[32,35] ([35,36] ;[36,37] ;[37,38] )[38,39] break[39,44] ;[44,45] while[45,50] ([50,51] name[51,52] )[52,53] break[53,58] ;[58,59] do[59,61] {[61,62] break[62,67] }[67,68] while[68,73] ([73,74] name[74,75] )[75,76] ;[76,77] for[77,80] ([80,81] name[81,82] in[83,85] name[86,87] )[87,88] break[88,93] ;[93,94] for[94,97] ([97,98] name[98,99] name[100,102] name[103,104] )[104,105] break[105,110] ;[110,111] switch[111,117] ([117,118] name[118,119] )[119,120] {[120,121] case[121,125] num[126,127] :[127,128] break[128,133] }[133,134] ([134,135] function[135,143] ([143,144] )[144,145] {[145,146] }[146,147] )[147,148] ;[148,149] ([149,150] ([150,151] )[151,152] =>[152,154] {[154,155] }[155,156] )[156,157] ;[157,158] class[158,163] name[164,165] {[165,166] }[166,167] ;[167,168] name[168,169] ([169,170] )[170,171] }[171,172] break[172,177] }[177,178] }[178,179] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body: FunctionDeclaration[0,179]
    id: Identifier[9,10] name="s"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,179]
      body: SwitchStatement[14,178]
        discriminant: Literal[21,22] value=1 raw="1"
        cases: SwitchCase[24,177]
          test: Literal[29,30] value=1 raw="1"
          consequent[0]: BlockStatement[31,172]
            body[0]: ForStatement[32,45]
              body: BreakStatement[39,45]
            body[1]: WhileStatement[45,59]
              test: Identifier[51,52] name="x"
              body: BreakStatement[53,59]
            body[2]: DoWhileStatement[59,77]
              body: BlockStatement[61,68]
                body: BreakStatement[62,67]
              test: Identifier[74,75] name="x"
            body[3]: ForInStatement[77,94]
              left: Identifier[81,82] name="k"
              right: Identifier[86,87] name="x"
              body: BreakStatement[88,94]
            body[4]: ForOfStatement[94,111]
              left: Identifier[98,99] name="k"
              right: Identifier[103,104] name="x"
              body: BreakStatement[105,111]
            body[5]: SwitchStatement[111,134]
              discriminant: Identifier[118,119] name="x"
              cases: SwitchCase[121,133]
                test: Literal[126,127] value=2 raw="2"
                consequent: BreakStatement[128,133]
            body[6]: ExpressionStatement[134,149]
              expression: FunctionExpression[135,147]
                body: BlockStatement[145,147]
            body[7]: ExpressionStatement[149,158]
              expression: ArrowFunctionExpression[150,156]
                body: BlockStatement[154,156]
            body[8]: ClassDeclaration[158,167]
              id: Identifier[164,165] name="C"
              body: ClassBody[165,167]
            body[9]: EmptyStatement[167,168]
            body[10]: ExpressionStatement[168,171]
              expression: CallExpression[168,171]
                callee: Identifier[168,169] name="x"
          consequent[1]: BreakStatement[172,177]
```

## prints {"mode":"beautify"}: code

```
function s(x) {
  switch (1) {
    case 1:
      {
        for (;;) break;
        while (x) break;
        do {
          break;
        } while (x);
        for (k in x) break;
        for (k of x) break;
        switch (x) {
          case 2:
            break;
        }
        (function () {});
        () => {};
        class C {}
        x();
      }
      break;
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x){switch(1){case 1:{for(;;)break;while(x)break;do{break}while(x);for(k in x)break;for(k of x)break;switch(x){case 2:break}(function(){});()=>{};class C{}x()}break}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(f){for(k in f)break;for(k of f)break;f()}
```

## prints {"mode":"copy"}: code

```
function s(x){switch(1){case 1:{for(;;)break;while(x)break;do{break}while(x);for(k in x)break;for(k of x)break;switch(x){case 2:break}(function(){});(()=>{});class C{};x()}break}}
```
