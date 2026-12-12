## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" ;[12,13] name[14,15] ([15,16] name[16,17] )[17,18] {[19,20] privateId[21,23|22,23]="x" in[24,26] ([27,28] name[28,29] =[30,31] name[32,33] )[33,34] ;[34,35] privateId[36,38|37,38]="x" in[39,41] ([42,43] name[43,44] ?[45,46] name[47,48] :[49,50] name[51,52] )[52,53] ;[53,54] privateId[55,57|56,57]="x" in[58,60] ([61,62] name[62,63] ,[63,64] name[65,66] )[66,67] ;[67,68] privateId[69,71|70,71]="x" in[72,74] ([75,76] ([76,77] )[77,78] =>[79,81] num[82,83] )[83,84] ;[84,85] ([86,87] privateId[87,89|88,89]="x" in[90,92] name[93,94] )[94,95] +/-[96,97] num[98,99] ;[99,100] !/~[101,102] ([102,103] privateId[103,105|104,105]="x" in[106,108] name[109,110] )[110,111] ;[111,112] ([113,114] privateId[114,116|115,116]="x" in[117,119] name[120,121] )[121,122] .[122,123] name[123,124] ;[124,125] ([126,127] privateId[127,129|128,129]="x" in[130,132] name[133,134] )[134,135] ([135,136] )[136,137] ;[137,138] name[139,140] </>/<=/>=[141,142] ([143,144] privateId[144,146|145,146]="x" in[147,149] name[150,151] )[151,152] ;[152,153] ([154,155] privateId[155,157|156,157]="x" in[158,160] name[161,162] )[162,163] </>/<=/>=[164,165] name[166,167] ;[167,168] ([169,170] privateId[170,172|171,172]="x" in[173,175] name[176,177] )[177,178] ||[179,181] name[182,183] ;[183,184] name[185,186] in[187,189] ([190,191] privateId[191,193|192,193]="x" in[194,196] name[197,198] )[198,199] ;[199,200] ([201,202] privateId[202,204|203,204]="x" in[205,207] name[208,209] )[209,210] in[211,213] name[214,215] ;[215,216] ([217,218] privateId[218,220|219,220]="x" in[221,223] name[224,225] )[225,226] **[227,229] num[230,231] ;[231,232] privateId[233,235|234,235]="x" in[236,238] ([239,240] privateId[240,242|241,242]="x" in[243,245] name[246,247] )[247,248] ;[248,249] privateId[250,252|251,252]="x" in[253,255] name[256,257] +/-[258,259] name[260,261] ;[261,262] privateId[263,265|264,265]="x" in[266,268] ([269,270] name[270,271] in[272,274] name[275,276] )[276,277] ;[277,278] privateId[279,281|280,281]="x" in[282,284] ([285,286] name[286,287] ||[288,290] name[291,292] )[292,293] ;[293,294] ([295,296] privateId[296,298|297,298]="x" in[299,301] name[302,303] )[303,304] ?[305,306] num[307,308] :[309,310] num[311,312] ;[312,313] ([314,315] privateId[315,317|316,317]="x" in[318,320] name[321,322] )[322,323] `[323,324] template[324,325] `[325,326] ;[326,327] }[328,329] *[330,331] name[331,332] ([332,333] )[333,334] {[335,336] privateId[337,339|338,339]="x" in[340,342] ([343,344] name[344,349] )[349,350] ;[350,351] }[352,353] }[354,355] end=355
```

## parses: tree

```
Program[0,355] sourceType="module"
  body: ClassDeclaration[0,355]
    id: Identifier[6,7] name="P"
    body: ClassBody[8,355]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="x"
      body[1]: MethodDefinition[14,329] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,329]
          params: Identifier[16,17] name="o"
          body: BlockStatement[19,329]
            body[0]: ExpressionStatement[21,35]
              expression: BinaryExpression[21,34] operator="in"
                left: PrivateIdentifier[21,23] name="x"
                right: AssignmentExpression[28,33] operator="="
                  left: Identifier[28,29] name="a"
                  right: Identifier[32,33] name="b"
            body[1]: ExpressionStatement[36,54]
              expression: BinaryExpression[36,53] operator="in"
                left: PrivateIdentifier[36,38] name="x"
                right: ConditionalExpression[43,52]
                  test: Identifier[43,44] name="a"
                  consequent: Identifier[47,48] name="b"
                  alternate: Identifier[51,52] name="c"
            body[2]: ExpressionStatement[55,68]
              expression: BinaryExpression[55,67] operator="in"
                left: PrivateIdentifier[55,57] name="x"
                right: SequenceExpression[62,66]
                  expressions[0]: Identifier[62,63] name="a"
                  expressions[1]: Identifier[65,66] name="b"
            body[3]: ExpressionStatement[69,85]
              expression: BinaryExpression[69,84] operator="in"
                left: PrivateIdentifier[69,71] name="x"
                right: ArrowFunctionExpression[76,83] expression
                  body: Literal[82,83] value=1 raw="1"
            body[4]: ExpressionStatement[86,100]
              expression: BinaryExpression[86,99] operator="+"
                left: BinaryExpression[87,94] operator="in"
                  left: PrivateIdentifier[87,89] name="x"
                  right: Identifier[93,94] name="o"
                right: Literal[98,99] value=1 raw="1"
            body[5]: ExpressionStatement[101,112]
              expression: UnaryExpression[101,111] prefix operator="!"
                argument: BinaryExpression[103,110] operator="in"
                  left: PrivateIdentifier[103,105] name="x"
                  right: Identifier[109,110] name="o"
            body[6]: ExpressionStatement[113,125]
              expression: MemberExpression[113,124]
                object: BinaryExpression[114,121] operator="in"
                  left: PrivateIdentifier[114,116] name="x"
                  right: Identifier[120,121] name="o"
                property: Identifier[123,124] name="y"
            body[7]: ExpressionStatement[126,138]
              expression: CallExpression[126,137]
                callee: BinaryExpression[127,134] operator="in"
                  left: PrivateIdentifier[127,129] name="x"
                  right: Identifier[133,134] name="o"
            body[8]: ExpressionStatement[139,153]
              expression: BinaryExpression[139,152] operator="<"
                left: Identifier[139,140] name="a"
                right: BinaryExpression[144,151] operator="in"
                  left: PrivateIdentifier[144,146] name="x"
                  right: Identifier[150,151] name="o"
            body[9]: ExpressionStatement[154,168]
              expression: BinaryExpression[154,167] operator="<"
                left: BinaryExpression[155,162] operator="in"
                  left: PrivateIdentifier[155,157] name="x"
                  right: Identifier[161,162] name="o"
                right: Identifier[166,167] name="a"
            body[10]: ExpressionStatement[169,184]
              expression: LogicalExpression[169,183] operator="||"
                left: BinaryExpression[170,177] operator="in"
                  left: PrivateIdentifier[170,172] name="x"
                  right: Identifier[176,177] name="o"
                right: Identifier[182,183] name="a"
            body[11]: ExpressionStatement[185,200]
              expression: BinaryExpression[185,199] operator="in"
                left: Identifier[185,186] name="a"
                right: BinaryExpression[191,198] operator="in"
                  left: PrivateIdentifier[191,193] name="x"
                  right: Identifier[197,198] name="o"
            body[12]: ExpressionStatement[201,216]
              expression: BinaryExpression[201,215] operator="in"
                left: BinaryExpression[202,209] operator="in"
                  left: PrivateIdentifier[202,204] name="x"
                  right: Identifier[208,209] name="o"
                right: Identifier[214,215] name="a"
            body[13]: ExpressionStatement[217,232]
              expression: BinaryExpression[217,231] operator="**"
                left: BinaryExpression[218,225] operator="in"
                  left: PrivateIdentifier[218,220] name="x"
                  right: Identifier[224,225] name="o"
                right: Literal[230,231] value=2 raw="2"
            body[14]: ExpressionStatement[233,249]
              expression: BinaryExpression[233,248] operator="in"
                left: PrivateIdentifier[233,235] name="x"
                right: BinaryExpression[240,247] operator="in"
                  left: PrivateIdentifier[240,242] name="x"
                  right: Identifier[246,247] name="o"
            body[15]: ExpressionStatement[250,262]
              expression: BinaryExpression[250,261] operator="in"
                left: PrivateIdentifier[250,252] name="x"
                right: BinaryExpression[256,261] operator="+"
                  left: Identifier[256,257] name="a"
                  right: Identifier[260,261] name="b"
            body[16]: ExpressionStatement[263,278]
              expression: BinaryExpression[263,277] operator="in"
                left: PrivateIdentifier[263,265] name="x"
                right: BinaryExpression[270,276] operator="in"
                  left: Identifier[270,271] name="a"
                  right: Identifier[275,276] name="b"
            body[17]: ExpressionStatement[279,294]
              expression: BinaryExpression[279,293] operator="in"
                left: PrivateIdentifier[279,281] name="x"
                right: LogicalExpression[286,292] operator="||"
                  left: Identifier[286,287] name="a"
                  right: Identifier[291,292] name="b"
            body[18]: ExpressionStatement[295,313]
              expression: ConditionalExpression[295,312]
                test: BinaryExpression[296,303] operator="in"
                  left: PrivateIdentifier[296,298] name="x"
                  right: Identifier[302,303] name="o"
                consequent: Literal[307,308] value=1 raw="1"
                alternate: Literal[311,312] value=2 raw="2"
            body[19]: ExpressionStatement[314,327]
              expression: TaggedTemplateExpression[314,326]
                tag: BinaryExpression[315,322] operator="in"
                  left: PrivateIdentifier[315,317] name="x"
                  right: Identifier[321,322] name="o"
                quasi: TemplateLiteral[323,326]
                  quasis: TemplateElement[324,325] value={"raw":"t","cooked":"t"} tail
      body[2]: MethodDefinition[330,353] kind="method"
        key: Identifier[331,332] name="g"
        value: FunctionExpression[332,353] generator
          body: BlockStatement[335,353]
            body: ExpressionStatement[337,351]
              expression: BinaryExpression[337,350] operator="in"
                left: PrivateIdentifier[337,339] name="x"
                right: YieldExpression[344,349]
```

## prints {"mode":"beautify"}: code

```
class P {
  #x;
  m(o) {
    #x in (a = b);
    #x in (a ? b : c);
    #x in (a, b);
    #x in (() => 1);
    (#x in o) + 1;
    !(#x in o);
    (#x in o).y;
    (#x in o)();
    a < (#x in o);
    #x in o < a;
    #x in o || a;
    a in (#x in o);
    #x in o in a;
    (#x in o) ** 2;
    #x in (#x in o);
    #x in a + b;
    #x in (a in b);
    #x in (a || b);
    #x in o ? 1 : 2;
    (#x in o)`t`;
  }
  * g() {
    #x in (yield);
  }
}
```

## prints {"mode":"minify"}: code

```
class P{#x;m(o){#x in(a=b);#x in(a?b:c);#x in(a,b);#x in(()=>1);(#x in o)+1;!(#x in o);(#x in o).y;(#x in o)();a<(#x in o);#x in o<a;#x in o||a;a in(#x in o);#x in o in a;(#x in o)**2;#x in(#x in o);#x in a+b;#x in(a in b);#x in(a||b);#x in o?1:2;(#x in o)`t`}*g(){#x in(yield)}}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
class P{#i;m(i){#i in(a=b),#i in(a?b:c),#i in(a,b),#i in i,#i in i,(#i in i).y,(#i in i)(),a<(#i in i),#i in i<a,#i in i||a,a in(#i in i),#i in i in a,#i in i,#i in(#i in i),#i in a+b,#i in(a in b),#i in(a||b),#i in i,(#i in i)`t`}*g(){#i in(yield)}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
class P{#i;m(i){#i in(a=b),#i in(a?b:c),#i in(a,b),#i in i,#i in i,(#i in i).y,(#i in i)(),a<(#i in i),#i in i<a,#i in i||a,a in(#i in i),#i in i in a,#i in i,#i in(#i in i),#i in a+b,#i in(a in b),#i in(a||b),#i in i,(#i in i)`t`}*g(){#i in(yield)}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
class P{#x;m(o){#x in(a=b),#x in(a?b:c),#x in(a,b),#x in o,#x in o,(#x in o).y,(#x in o)(),a<(#x in o),#x in o<a,#x in o||a,a in(#x in o),#x in o in a,#x in o,#x in(#x in o),#x in a+b,#x in(a in b),#x in(a||b),#x in o,(#x in o)`t`}*g(){#x in(yield)}}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
class P{#i
m(i){#i in(a=b),#i in(a?b:c),#i in(a,b),#i in i,#i in i,(#i in i).y,(#i in i)(),a<(#i in i),#i in i<a,#i in i||a,a in(#i in i),#i in i in a,#i in i,#i in(#i in i),#i in a+b,#i in(a in b),#i in(a||b),#i in i,(#i in i)`t`}*g(){#i in(yield)}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
class P{#i;m(i){#i in(a=b),#i in(a?b:c),#i in(a,b),#i in i,#i in i,(#i in i).y,(#i in i)(),a<(#i in i),#i in i<a,#i in i||a,a in(#i in i),#i in i in a,#i in i,#i in(#i in i),#i in a+b,#i in(a in b),#i in(a||b),#i in i,(#i in i)`t`}*g(){#i in(yield)}}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
class P{#i;m(i){#i in(a=b),#i in(a?b:c),#i in(a,b),#i in i,#i in i,(#i in i).y,(#i in i)(),a<(#i in i),#i in i<a,#i in i||a,a in(#i in i),#i in i in a,#i in i,#i in(#i in i),#i in a+b,#i in(a in b),#i in(a||b),#i in i,(#i in i)`t`}*g(){#i in(yield)}}
```

## prints {"mode":"copy"}: code

```
class P { #x; m(o) { #x in (a = b); #x in (a ? b : c); #x in (a, b); #x in (() => 1); (#x in o) + 1; !(#x in o); (#x in o).y; (#x in o)(); a < (#x in o); (#x in o) < a; (#x in o) || a; a in (#x in o); (#x in o) in a; (#x in o) ** 2; #x in (#x in o); #x in a + b; #x in (a in b); #x in (a || b); (#x in o) ? 1 : 2; (#x in o)`t`; } *g() { #x in (yield); } }
```
