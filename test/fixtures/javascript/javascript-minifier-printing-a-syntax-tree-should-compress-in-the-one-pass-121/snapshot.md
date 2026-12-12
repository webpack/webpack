## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] if[18,20] ([21,22] name[22,23] )[23,24] return[25,31] num[32,33] ;[33,34] else[35,39] name[40,41] ([41,42] )[42,43] ;[43,44] if[45,47] ([48,49] name[49,50] )[50,51] {[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] return[59,65] num[66,67] }[68,69] else[70,74] {[75,76] name[77,78] ([78,79] )[79,80] ;[80,81] name[82,83] ([83,84] )[84,85] }[86,87] if[88,90] ([91,92] name[92,93] )[93,94] throw[95,100] num[101,102] ;[102,103] else[104,108] {[109,110] name[111,114] name[115,116] =[117,118] name[119,120] ([120,121] )[121,122] ;[122,123] name[124,125] ([125,126] name[126,127] )[127,128] }[129,130] while[131,136] ([137,138] name[138,139] )[139,140] {[141,142] if[143,145] ([146,147] name[147,148] )[148,149] break[150,155] ;[155,156] else[157,161] name[162,163] ([163,164] )[164,165] }[166,167] for[168,171] ([172,173] ;[173,174] ;[174,175] )[175,176] {[177,178] if[179,181] ([182,183] name[183,184] )[184,185] continue[186,194] ;[194,195] else[196,200] {[201,202] comment[203,211|205,209|203,205]/* name[212,213] ([213,214] )[214,215] }[216,217] }[218,219] if[220,222] ([223,224] name[224,225] )[225,226] return[227,233] ;[233,234] else[235,239] if[240,242] ([243,244] name[244,245] )[245,246] name[247,248] ([248,249] )[249,250] ;[250,251] else[252,256] name[257,258] ([258,259] )[259,260] ;[260,261] }[262,263] for[264,267] ([268,269] ;[269,270] ;[270,271] )[271,272] if[273,275] ([276,277] name[277,278] )[278,279] break[280,285] ;[285,286] else[287,291] name[292,293] ([293,294] )[294,295] ;[295,296] name[297,298] :[298,299] if[300,302] ([303,304] name[304,305] )[305,306] break[307,312] name[313,314] ;[314,315] else[316,320] name[321,322] ([322,323] )[323,324] ;[324,325] switch[326,332] ([333,334] name[334,335] )[335,336] {[337,338] case[339,343] num[344,345] :[345,346] if[347,349] ([350,351] name[351,352] )[352,353] break[354,359] ;[359,360] else[361,365] name[366,367] ([367,368] )[368,369] }[370,371] end=371
```

## parses: tree

```
Program[0,371] sourceType="module"
  body[0]: FunctionDeclaration[0,263]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,263]
      body[0]: IfStatement[18,44]
        test: Identifier[22,23] name="a"
        consequent: ReturnStatement[25,34]
          argument: Literal[32,33] value=1 raw="1"
        alternate: ExpressionStatement[40,44]
          expression: CallExpression[40,43]
            callee: Identifier[40,41] name="b"
      body[1]: IfStatement[45,87]
        test: Identifier[49,50] name="b"
        consequent: BlockStatement[52,69]
          body[0]: ExpressionStatement[54,58]
            expression: CallExpression[54,57]
              callee: Identifier[54,55] name="x"
          body[1]: ReturnStatement[59,67]
            argument: Literal[66,67] value=2 raw="2"
        alternate: BlockStatement[75,87]
          body[0]: ExpressionStatement[77,81]
            expression: CallExpression[77,80]
              callee: Identifier[77,78] name="y"
          body[1]: ExpressionStatement[82,85]
            expression: CallExpression[82,85]
              callee: Identifier[82,83] name="z"
      body[2]: IfStatement[88,130]
        test: Identifier[92,93] name="a"
        consequent: ThrowStatement[95,103]
          argument: Literal[101,102] value=1 raw="1"
        alternate: BlockStatement[109,130]
          body[0]: VariableDeclaration[111,123] kind="let"
            declarations: VariableDeclarator[115,122]
              id: Identifier[115,116] name="q"
              init: CallExpression[119,122]
                callee: Identifier[119,120] name="g"
          body[1]: ExpressionStatement[124,128]
            expression: CallExpression[124,128]
              callee: Identifier[124,125] name="h"
              arguments: Identifier[126,127] name="q"
      body[3]: WhileStatement[131,167]
        test: Identifier[138,139] name="a"
        body: BlockStatement[141,167]
          body: IfStatement[143,165]
            test: Identifier[147,148] name="b"
            consequent: BreakStatement[150,156]
            alternate: ExpressionStatement[162,165]
              expression: CallExpression[162,165]
                callee: Identifier[162,163] name="w"
      body[4]: ForStatement[168,219]
        body: BlockStatement[177,219]
          body: IfStatement[179,217]
            test: Identifier[183,184] name="a"
            consequent: ContinueStatement[186,195]
            alternate: BlockStatement[201,217]
              body: ExpressionStatement[212,215]
                expression: CallExpression[212,215]
                  callee: Identifier[212,213] name="v"
      body[5]: IfStatement[220,261]
        test: Identifier[224,225] name="b"
        consequent: ReturnStatement[227,234]
        alternate: IfStatement[240,261]
          test: Identifier[244,245] name="a"
          consequent: ExpressionStatement[247,251]
            expression: CallExpression[247,250]
              callee: Identifier[247,248] name="v"
          alternate: ExpressionStatement[257,261]
            expression: CallExpression[257,260]
              callee: Identifier[257,258] name="u"
  body[1]: ForStatement[264,296]
    body: IfStatement[273,296]
      test: Identifier[277,278] name="a"
      consequent: BreakStatement[280,286]
      alternate: ExpressionStatement[292,296]
        expression: CallExpression[292,295]
          callee: Identifier[292,293] name="b"
  body[2]: LabeledStatement[297,325]
    label: Identifier[297,298] name="l"
    body: IfStatement[300,325]
      test: Identifier[304,305] name="a"
      consequent: BreakStatement[307,315]
        label: Identifier[313,314] name="l"
      alternate: ExpressionStatement[321,325]
        expression: CallExpression[321,324]
          callee: Identifier[321,322] name="b"
  body[3]: SwitchStatement[326,371]
    discriminant: Identifier[334,335] name="a"
    cases: SwitchCase[339,369]
      test: Literal[344,345] value=1 raw="1"
      consequent: IfStatement[347,369]
        test: Identifier[351,352] name="b"
        consequent: BreakStatement[354,360]
        alternate: ExpressionStatement[366,369]
          expression: CallExpression[366,369]
            callee: Identifier[366,367] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return 1; else b();
  if (b) {
    x();
    return 2;
  } else {
    y();
    z();
  }
  if (a) throw 1; else {
    let q = g();
    h(q);
  }
  while (a) {
    if (b) break; else w();
  }
  for (;;) {
    if (a) continue; else {
      v();
    }
  }
  if (b) return; else if (a) v(); else u();
}
for (;;) if (a) break; else b();
l: if (a) break l; else b();
switch (a) {
  case 1:
  if (b) break; else c();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return 1;else b();if(b){x();return 2}else{y();z()}if(a)throw 1;else{let q=g();h(q)}while(a){if(b)break;else w()}for(;;){if(a)continue;else{v()}}if(b)return;else if(a)v();else u()}for(;;)if(a)break;else b();l:if(a)break l;else b();switch(a){case 1:if(b)break;else c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,a){if(e)return 1;a();if(a)return x(),2;y(),z();if(e)throw 1;h(g());for(;e&&!a;)w();for(;;)if(!e){/*! c */v()}if(!a)e?v():u()}for(;!a;)b();if(!a)b();switch(a){case 1:if(b)break;c()}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ if (a) return 1; else b(); if (b) { x(); return 2 } else { y(); z() } if (a) throw 1; else { let q = g(); h(q) } while (a) { if (b) break; else w() } for (;;) { if (a) continue; else { /*! c */ v() } } if (b) return; else if (a) v(); else u(); } for (;;) if (a) break; else b(); l: if (a) break l; else b(); switch (a) { case 1: if (b) break; else c() }
```
