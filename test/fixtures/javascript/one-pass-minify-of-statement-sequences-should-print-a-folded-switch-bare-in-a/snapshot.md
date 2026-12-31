## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] string[25,28|26,27]="x" )[28,29] }[29,30] function[30,38] name[39,40] ([40,41] )[41,42] {[42,43] name[43,50] .[50,51] name[51,54] ([54,55] string[55,58|56,57]="y" )[58,59] }[59,60] function[60,68] name[69,70] ([70,71] name[71,72] )[72,73] {[73,74] name[74,75] :[75,76] {[76,77] name[77,78] ([78,79] )[79,80] ;[80,81] switch[81,87] ([87,88] num[88,89] )[89,90] {[90,91] case[91,95] num[96,97] :[97,98] name[98,99] ([99,100] )[100,101] ;[101,102] if[102,104] ([104,105] name[105,106] )[106,107] break[107,112] name[113,114] ;[114,115] name[115,116] ([116,117] )[117,118] }[118,119] }[119,120] try[120,123] {[123,124] switch[124,130] ([130,131] num[131,132] )[132,133] {[133,134] case[134,138] num[139,140] :[140,141] name[141,142] ([142,143] )[143,144] ;[144,145] if[145,147] ([147,148] name[148,149] )[149,150] return[150,156] ;[156,157] name[157,158] ([158,159] )[159,160] }[160,161] }[161,162] finally[162,169] {[169,170] }[170,171] if[171,173] ([173,174] name[174,175] )[175,176] {[176,177] switch[177,183] ([183,184] num[184,185] )[185,186] {[186,187] case[187,191] num[192,193] :[193,194] name[194,195] ([195,196] )[196,197] ;[197,198] if[198,200] ([200,201] name[201,202] )[202,203] return[203,209] ;[209,210] name[210,211] ([211,212] )[212,213] }[213,214] }[214,215] }[215,216] name[216,217] ([217,218] num[218,219] )[219,220] ;[220,221] name[221,222] ([222,223] num[223,224] )[224,225] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="x"
    body: BlockStatement[12,30]
      body: ExpressionStatement[13,29]
        expression: CallExpression[13,29]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: Literal[25,28] value="x" raw="\"x\""
  body[1]: FunctionDeclaration[30,60]
    id: Identifier[39,40] name="y"
    body: BlockStatement[42,60]
      body: ExpressionStatement[43,59]
        expression: CallExpression[43,59]
          callee: MemberExpression[43,54]
            object: Identifier[43,50] name="console"
            property: Identifier[51,54] name="log"
          arguments: Literal[55,58] value="y" raw="\"y\""
  body[2]: FunctionDeclaration[60,216]
    id: Identifier[69,70] name="f"
    params: Identifier[71,72] name="a"
    body: BlockStatement[73,216]
      body[0]: LabeledStatement[74,120]
        label: Identifier[74,75] name="O"
        body: BlockStatement[76,120]
          body[0]: ExpressionStatement[77,81]
            expression: CallExpression[77,80]
              callee: Identifier[77,78] name="x"
          body[1]: SwitchStatement[81,119]
            discriminant: Literal[88,89] value=1 raw="1"
            cases: SwitchCase[91,118]
              test: Literal[96,97] value=1 raw="1"
              consequent[0]: ExpressionStatement[98,102]
                expression: CallExpression[98,101]
                  callee: Identifier[98,99] name="x"
              consequent[1]: IfStatement[102,115]
                test: Identifier[105,106] name="a"
                consequent: BreakStatement[107,115]
                  label: Identifier[113,114] name="O"
              consequent[2]: ExpressionStatement[115,118]
                expression: CallExpression[115,118]
                  callee: Identifier[115,116] name="y"
      body[1]: TryStatement[120,171]
        block: BlockStatement[123,162]
          body: SwitchStatement[124,161]
            discriminant: Literal[131,132] value=1 raw="1"
            cases: SwitchCase[134,160]
              test: Literal[139,140] value=1 raw="1"
              consequent[0]: ExpressionStatement[141,145]
                expression: CallExpression[141,144]
                  callee: Identifier[141,142] name="x"
              consequent[1]: IfStatement[145,157]
                test: Identifier[148,149] name="a"
                consequent: ReturnStatement[150,157]
              consequent[2]: ExpressionStatement[157,160]
                expression: CallExpression[157,160]
                  callee: Identifier[157,158] name="y"
        finalizer: BlockStatement[169,171]
      body[2]: IfStatement[171,215]
        test: Identifier[174,175] name="a"
        consequent: BlockStatement[176,215]
          body: SwitchStatement[177,214]
            discriminant: Literal[184,185] value=1 raw="1"
            cases: SwitchCase[187,213]
              test: Literal[192,193] value=1 raw="1"
              consequent[0]: ExpressionStatement[194,198]
                expression: CallExpression[194,197]
                  callee: Identifier[194,195] name="x"
              consequent[1]: IfStatement[198,210]
                test: Identifier[201,202] name="a"
                consequent: ReturnStatement[203,210]
              consequent[2]: ExpressionStatement[210,213]
                expression: CallExpression[210,213]
                  callee: Identifier[210,211] name="y"
  body[3]: ExpressionStatement[216,221]
    expression: CallExpression[216,220]
      callee: Identifier[216,217] name="f"
      arguments: Literal[218,219] value=0 raw="0"
  body[4]: ExpressionStatement[221,225]
    expression: CallExpression[221,225]
      callee: Identifier[221,222] name="f"
      arguments: Literal[223,224] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function x() {
  console.log("x");
}
function y() {
  console.log("y");
}
function f(a) {
  O: {
    x();
    switch (1) {
      case 1:
        x();
        if (a) break O;
        y();
    }
  }
  try {
    switch (1) {
      case 1:
        x();
        if (a) return;
        y();
    }
  } finally {}
  if (a) {
    switch (1) {
      case 1:
        x();
        if (a) return;
        y();
    }
  }
}
f(0);
f(1);
```

## prints {"mode":"minify"}: code

```
function x(){console.log("x")}function y(){console.log("y")}function f(a){O:{x();switch(1){case 1:x();if(a)break O;y()}}try{switch(1){case 1:x();if(a)return;y()}}finally{}if(a){switch(1){case 1:x();if(a)return;y()}}}f(0);f(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function x(){console.log("x")}function y(){console.log("y")}function f(c){x(),x(),c||y(),x();if(c)return;y();if(c){x();if(c)return;y()}}f(0),f(1);
```

## prints {"mode":"copy"}: code

```
function x(){console.log("x")}function y(){console.log("y")}function f(a){O:{x();switch(1){case 1:x();if(a)break O;y()}}try{switch(1){case 1:x();if(a)return;y()}}finally{}if(a){switch(1){case 1:x();if(a)return;y()}}}f(0);f(1)
```
