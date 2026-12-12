## tokenizes: tokens

```
name[0,1] :[1,2] for[2,5] ([5,6] ;[6,7] ;[7,8] )[8,9] {[9,10] if[10,12] ([12,13] name[13,14] )[14,15] {[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] continue[20,28] name[29,30] }[30,31] name[31,32] ([32,33] )[33,34] }[34,35] for[35,38] ([38,39] ;[39,40] ;[40,41] )[41,42] {[42,43] if[43,45] ([45,46] name[46,47] )[47,48] {[48,49] name[49,50] ([50,51] )[51,52] ;[52,53] comment[53,58|55,56|53,55]/* continue[58,66] }[66,67] name[67,68] ([68,69] )[69,70] }[70,71] for[71,74] ([74,75] ;[75,76] ;[76,77] )[77,78] {[78,79] if[79,81] ([81,82] name[82,83] )[83,84] {[84,85] if[85,87] ([87,88] name[88,89] )[89,90] name[90,91] ([91,92] )[92,93] ;[93,94] continue[94,102] }[102,103] name[103,104] ([104,105] )[105,106] }[106,107] for[107,110] ([110,111] ;[111,112] ;[112,113] )[113,114] {[114,115] if[115,117] ([117,118] name[118,119] )[119,120] {[120,121] name[121,122] ([122,123] )[123,124] ;[124,125] continue[125,133] }[133,134] function[134,142] name[143,144] ([144,145] )[145,146] {[146,147] }[147,148] name[148,149] ([149,150] )[150,151] }[151,152] for[152,155] ([155,156] ;[156,157] ;[157,158] )[158,159] {[159,160] if[160,162] ([162,163] name[163,164] )[164,165] {[165,166] name[166,167] ([167,168] )[168,169] ;[169,170] continue[170,178] }[178,179] name[179,180] ([180,181] )[181,182] ;[182,183] name[183,184] ([184,185] )[185,186] }[186,187] function[187,195] name[196,197] ([197,198] )[198,199] {[199,200] if[200,202] ([202,203] num[203,204] )[204,205] {[205,206] name[206,207] ([207,208] )[208,209] ;[209,210] return[210,216] }[216,217] name[217,218] ([218,219] )[219,220] }[220,221] function[221,229] name[230,231] ([231,232] name[232,233] )[233,234] {[234,235] if[235,237] ([237,238] name[238,239] )[239,240] {[240,241] name[241,242] ([242,243] )[243,244] ;[244,245] return[245,251] num[252,253] }[253,254] name[254,255] ([255,256] )[256,257] }[257,258] for[258,261] ([261,262] ;[262,263] ;[263,264] )[264,265] {[265,266] if[266,268] ([268,269] name[269,270] )[270,271] {[271,272] continue[272,280] }[280,281] name[281,282] ([282,283] )[283,284] }[284,285] end=285
```

## parses: tree

```
Program[0,285] sourceType="module"
  body[0]: LabeledStatement[0,35]
    label: Identifier[0,1] name="l"
    body: ForStatement[2,35]
      body: BlockStatement[9,35]
        body[0]: IfStatement[10,31]
          test: Identifier[13,14] name="b"
          consequent: BlockStatement[15,31]
            body[0]: ExpressionStatement[16,20]
              expression: CallExpression[16,19]
                callee: Identifier[16,17] name="x"
            body[1]: ContinueStatement[20,30]
              label: Identifier[29,30] name="l"
        body[1]: ExpressionStatement[31,34]
          expression: CallExpression[31,34]
            callee: Identifier[31,32] name="y"
  body[1]: ForStatement[35,71]
    body: BlockStatement[42,71]
      body[0]: IfStatement[43,67]
        test: Identifier[46,47] name="b"
        consequent: BlockStatement[48,67]
          body[0]: ExpressionStatement[49,53]
            expression: CallExpression[49,52]
              callee: Identifier[49,50] name="x"
          body[1]: ContinueStatement[58,66]
      body[1]: ExpressionStatement[67,70]
        expression: CallExpression[67,70]
          callee: Identifier[67,68] name="y"
  body[2]: ForStatement[71,107]
    body: BlockStatement[78,107]
      body[0]: IfStatement[79,103]
        test: Identifier[82,83] name="b"
        consequent: BlockStatement[84,103]
          body[0]: IfStatement[85,94]
            test: Identifier[88,89] name="c"
            consequent: ExpressionStatement[90,94]
              expression: CallExpression[90,93]
                callee: Identifier[90,91] name="x"
          body[1]: ContinueStatement[94,102]
      body[1]: ExpressionStatement[103,106]
        expression: CallExpression[103,106]
          callee: Identifier[103,104] name="y"
  body[3]: ForStatement[107,152]
    body: BlockStatement[114,152]
      body[0]: IfStatement[115,134]
        test: Identifier[118,119] name="b"
        consequent: BlockStatement[120,134]
          body[0]: ExpressionStatement[121,125]
            expression: CallExpression[121,124]
              callee: Identifier[121,122] name="x"
          body[1]: ContinueStatement[125,133]
      body[1]: FunctionDeclaration[134,148]
        id: Identifier[143,144] name="q"
        body: BlockStatement[146,148]
      body[2]: ExpressionStatement[148,151]
        expression: CallExpression[148,151]
          callee: Identifier[148,149] name="q"
  body[4]: ForStatement[152,187]
    body: BlockStatement[159,187]
      body[0]: IfStatement[160,179]
        test: Identifier[163,164] name="b"
        consequent: BlockStatement[165,179]
          body[0]: ExpressionStatement[166,170]
            expression: CallExpression[166,169]
              callee: Identifier[166,167] name="x"
          body[1]: ContinueStatement[170,178]
      body[1]: ExpressionStatement[179,183]
        expression: CallExpression[179,182]
          callee: Identifier[179,180] name="y"
      body[2]: ExpressionStatement[183,186]
        expression: CallExpression[183,186]
          callee: Identifier[183,184] name="y"
  body[5]: FunctionDeclaration[187,221]
    id: Identifier[196,197] name="f"
    body: BlockStatement[199,221]
      body[0]: IfStatement[200,217]
        test: Literal[203,204] value=1 raw="1"
        consequent: BlockStatement[205,217]
          body[0]: ExpressionStatement[206,210]
            expression: CallExpression[206,209]
              callee: Identifier[206,207] name="x"
          body[1]: ReturnStatement[210,216]
      body[1]: ExpressionStatement[217,220]
        expression: CallExpression[217,220]
          callee: Identifier[217,218] name="y"
  body[6]: FunctionDeclaration[221,258]
    id: Identifier[230,231] name="g"
    params: Identifier[232,233] name="a"
    body: BlockStatement[234,258]
      body[0]: IfStatement[235,254]
        test: Identifier[238,239] name="a"
        consequent: BlockStatement[240,254]
          body[0]: ExpressionStatement[241,245]
            expression: CallExpression[241,244]
              callee: Identifier[241,242] name="x"
          body[1]: ReturnStatement[245,253]
            argument: Literal[252,253] value=1 raw="1"
      body[1]: ExpressionStatement[254,257]
        expression: CallExpression[254,257]
          callee: Identifier[254,255] name="y"
  body[7]: ForStatement[258,285]
    body: BlockStatement[265,285]
      body[0]: IfStatement[266,281]
        test: Identifier[269,270] name="b"
        consequent: BlockStatement[271,281]
          body: ContinueStatement[272,280]
      body[1]: ExpressionStatement[281,284]
        expression: CallExpression[281,284]
          callee: Identifier[281,282] name="y"
```

## prints {"mode":"beautify"}: code

```
l: for (;;) {
  if (b) {
    x();
    continue l;
  }
  y();
}
for (;;) {
  if (b) {
    x();
    continue;
  }
  y();
}
for (;;) {
  if (b) {
    if (c) x();
    continue;
  }
  y();
}
for (;;) {
  if (b) {
    x();
    continue;
  }
  function q() {}
  q();
}
for (;;) {
  if (b) {
    x();
    continue;
  }
  y();
  y();
}
function f() {
  if (1) {
    x();
    return;
  }
  y();
}
function g(a) {
  if (a) {
    x();
    return 1;
  }
  y();
}
for (;;) {
  if (b) {
    continue;
  }
  y();
}
```

## prints {"mode":"minify"}: code

```
l:for(;;){if(b){x();continue l}y()}for(;;){if(b){x();continue}y()}for(;;){if(b){if(c)x();continue}y()}for(;;){if(b){x();continue}function q(){}q()}for(;;){if(b){x();continue}y();y()}function f(){if(1){x();return}y()}function g(a){if(a){x();return 1}y()}for(;;){if(b){continue}y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
for(;;)b?x():y();for(;;){if(b){x();/*c*/continue}y()}for(;;){if(b){if(c)x();continue}y()}for(;;){if(b){x();continue}function q(){}q()}for(;;){if(b){x();continue}y(),y()}function f(){x()}function g(n){if(n)return x(),1;y()}for(;;)b||y();
```

## prints {"mode":"copy"}: code

```
l:for(;;){if(b){x();continue l}y()}for(;;){if(b){x();/*c*/continue}y()}for(;;){if(b){if(c)x();continue}y()}for(;;){if(b){x();continue}function q(){}q()}for(;;){if(b){x();continue}y();y()}function f(){if(1){x();return}y()}function g(a){if(a){x();return 1}y()}for(;;){if(b){continue}y()}
```
