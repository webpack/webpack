## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] name[34,35] :[35,36] {[37,38] try[39,42] {[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] }[50,51] finally[52,59] {[60,61] name[62,63] ([63,64] )[64,65] ;[65,66] }[67,68] break[69,74] ;[74,75] }[76,77] }[78,79] }[80,81] function[82,90] name[91,92] ([92,93] name[93,94] )[94,95] {[96,97] switch[98,104] ([105,106] name[106,107] )[107,108] {[109,110] case[111,115] name[116,117] :[117,118] {[119,120] if[121,123] ([124,125] name[125,126] )[126,127] {[128,129] name[130,131] ([131,132] )[132,133] ;[133,134] }[135,136] break[137,142] ;[142,143] }[144,145] }[146,147] }[148,149] switch[150,156] ([157,158] num[158,159] +/-[160,161] comment[162,173|164,171|162,164]/* num[174,175] )[175,176] {[177,178] case[179,183] name[184,189] ([189,190] )[190,191] :[191,192] break[193,198] ;[198,199] }[200,201] function[202,210] name[211,212] ([212,213] name[213,214] )[214,215] {[216,217] switch[218,224] ([225,226] name[226,227] )[227,228] {[229,230] case[231,235] name[236,237] :[237,238] {[239,240] try[241,244] {[245,246] name[247,248] ([248,249] )[249,250] ;[250,251] }[252,253] finally[254,261] {[262,263] name[264,265] ([265,266] )[266,267] ;[267,268] }[269,270] ([271,272] ([272,273] )[273,274] =>[275,277] {[278,279] name[280,283] name[284,290] =[291,292] num[293,294] ;[294,295] }[296,297] )[297,298] ([298,299] )[299,300] ;[300,301] break[302,307] ;[307,308] }[309,310] }[311,312] }[313,314] function[315,323] name[324,325] ([325,326] name[326,327] ,[327,328] name[329,330] )[330,331] {[332,333] if[334,336] ([337,338] name[338,339] )[339,340] {[341,342] switch[343,349] ([350,351] name[351,352] )[352,353] {[354,355] case[356,360] name[361,362] :[362,363] {[364,365] name[366,367] ([367,368] )[368,369] ;[369,370] name[371,372] ([372,373] )[373,374] ;[374,375] break[376,381] ;[381,382] }[383,384] }[385,386] }[387,388] else[389,393] name[394,395] ([395,396] )[396,397] ;[397,398] }[399,400] end=401
```

## parses: tree

```
Program[0,401] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="v"
    body: BlockStatement[14,81]
      body: SwitchStatement[16,79]
        discriminant: Identifier[24,25] name="v"
        cases: SwitchCase[29,77]
          test: Identifier[34,35] name="E"
          consequent: BlockStatement[37,77]
            body[0]: TryStatement[39,68]
              block: BlockStatement[43,51]
                body: ExpressionStatement[45,49]
                  expression: CallExpression[45,48]
                    callee: Identifier[45,46] name="w"
              finalizer: BlockStatement[60,68]
                body: ExpressionStatement[62,66]
                  expression: CallExpression[62,65]
                    callee: Identifier[62,63] name="c"
            body[1]: BreakStatement[69,75]
  body[1]: FunctionDeclaration[82,149]
    id: Identifier[91,92] name="b"
    params: Identifier[93,94] name="v"
    body: BlockStatement[96,149]
      body: SwitchStatement[98,147]
        discriminant: Identifier[106,107] name="v"
        cases: SwitchCase[111,145]
          test: Identifier[116,117] name="E"
          consequent: BlockStatement[119,145]
            body[0]: IfStatement[121,136]
              test: Identifier[125,126] name="v"
              consequent: BlockStatement[128,136]
                body: ExpressionStatement[130,134]
                  expression: CallExpression[130,133]
                    callee: Identifier[130,131] name="g"
            body[1]: BreakStatement[137,143]
  body[2]: SwitchStatement[150,201]
    discriminant: BinaryExpression[158,175] operator="+"
      left: Literal[158,159] value=1 raw="1"
      right: Literal[174,175] value=2 raw="2"
    cases: SwitchCase[179,199]
      test: CallExpression[184,191]
        callee: Identifier[184,189] name="probe"
      consequent: BreakStatement[193,199]
  body[3]: FunctionDeclaration[202,314]
    id: Identifier[211,212] name="c"
    params: Identifier[213,214] name="v"
    body: BlockStatement[216,314]
      body: SwitchStatement[218,312]
        discriminant: Identifier[226,227] name="v"
        cases: SwitchCase[231,310]
          test: Identifier[236,237] name="E"
          consequent: BlockStatement[239,310]
            body[0]: TryStatement[241,270]
              block: BlockStatement[245,253]
                body: ExpressionStatement[247,251]
                  expression: CallExpression[247,250]
                    callee: Identifier[247,248] name="w"
              finalizer: BlockStatement[262,270]
                body: ExpressionStatement[264,268]
                  expression: CallExpression[264,267]
                    callee: Identifier[264,265] name="c"
            body[1]: ExpressionStatement[271,301]
              expression: CallExpression[271,300]
                callee: ArrowFunctionExpression[272,297]
                  body: BlockStatement[278,297]
                    body: VariableDeclaration[280,295] kind="let"
                      declarations: VariableDeclarator[284,294]
                        id: Identifier[284,290] name="unused"
                        init: Literal[293,294] value=1 raw="1"
            body[2]: BreakStatement[302,308]
  body[4]: FunctionDeclaration[315,400]
    id: Identifier[324,325] name="d"
    params[0]: Identifier[326,327] name="v"
    params[1]: Identifier[329,330] name="t"
    body: BlockStatement[332,400]
      body: IfStatement[334,398]
        test: Identifier[338,339] name="t"
        consequent: BlockStatement[341,388]
          body: SwitchStatement[343,386]
            discriminant: Identifier[351,352] name="v"
            cases: SwitchCase[356,384]
              test: Identifier[361,362] name="E"
              consequent: BlockStatement[364,384]
                body[0]: ExpressionStatement[366,370]
                  expression: CallExpression[366,369]
                    callee: Identifier[366,367] name="g"
                body[1]: ExpressionStatement[371,375]
                  expression: CallExpression[371,374]
                    callee: Identifier[371,372] name="h"
                body[2]: BreakStatement[376,382]
        alternate: ExpressionStatement[394,398]
          expression: CallExpression[394,397]
            callee: Identifier[394,395] name="k"
```

## prints {"mode":"beautify"}: code

```
function a(v) {
  switch (v) {
    case E:
    {
      try {
        w();
      } finally {
        c();
      }
      break;
    }
  }
}
function b(v) {
  switch (v) {
    case E:
    {
      if (v) {
        g();
      }
      break;
    }
  }
}
switch (1 + 2) {
  case probe():
  break;
}
function c(v) {
  switch (v) {
    case E:
    {
      try {
        w();
      } finally {
        c();
      }
      (
        () => {
          let unused = 1;
        }
      )();
      break;
    }
  }
}
function d(v, t) {
  if (t) {
    switch (v) {
      case E:
      {
        g();
        h();
        break;
      }
    }
  } else k();
}
```

## prints {"mode":"minify"}: code

```
function a(v){switch(v){case E:{try{w()}finally{c()}break}}}function b(v){switch(v){case E:{if(v){g()}break}}}switch(1+2){case probe():break}function c(v){switch(v){case E:{try{w()}finally{c()}(()=>{let unused=1})();break}}}function d(v,t){if(t){switch(v){case E:{g();h();break}}}else k()}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(e){switch(e){case E:try{w()}finally{c()}break}}function b(c){if(c===E){if(c)g()}}1+/*! keep */2,probe();function c(e){switch(e){case E:try{w()}finally{c()}break}}function d(c,e){if(e)switch(c){case E:g(),h()}else k()}
```

## prints {"mode":"copy"}: code

```
function a(v) { switch (v) { case E: { try { w(); } finally { c(); } break; } } }
function b(v) { switch (v) { case E: { if (v) { g(); } break; } } }
switch (1 + /*! keep */ 2) { case probe(): break; }
function c(v) { switch (v) { case E: { try { w(); } finally { c(); } (() => { let unused = 1; })(); break; } } }
function d(v, t) { if (t) { switch (v) { case E: { g(); h(); break; } } } else k(); }

```
