## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,12] :[12,13] {[14,15] name[16,18] :[18,19] num[20,21] }[22,23] }[24,25] ;[25,26] function[27,35] *[35,36] name[37,38] ([38,39] )[39,40] {[41,42] name[43,48] name[49,50] .[50,51] name[51,53] ;[53,54] name[55,60] ([61,62] name[62,67] )[67,68] .[68,69] name[69,71] ;[71,72] }[73,74] var[75,78] name[79,81] =[82,83] name[84,85] ([85,86] )[86,87] ;[87,88] var[89,92] name[93,94] =[95,96] function[97,105] ([106,107] )[107,108] {[109,110] return[111,117] name[118,119] ;[119,120] }[121,122] ;[122,123] class[124,129] name[130,131] {[132,133] privateId[134,137|135,137]="zP" =[138,139] num[140,141] ;[141,142] name[143,149] name[150,154] ([154,155] name[155,156] )[156,157] {[158,159] return[160,166] privateId[167,170|168,170]="zP" in[171,173] name[174,175] ;[175,176] }[177,178] }[179,180] var[181,184] name[185,186] =[187,188] num[189,190] ;[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,205] .[205,206] name[206,208] ?.[208,210] name[210,212] ,[212,213] ([214,215] name[215,216] )[216,217] .[217,218] name[218,220] .[220,221] name[221,223] ,[223,224] name[225,227] .[227,228] name[228,232] ([232,233] )[233,234] .[234,235] name[235,240] .[240,241] name[241,243] ,[243,244] typeof[245,251] name[252,253] .[253,254] name[254,256] ,[256,257] name[258,259] `[259,260] template[260,261] `[261,262] .[262,263] name[263,265] .[265,266] name[266,268] ,[268,269] void[270,274] name[275,276] .[276,277] name[277,279] ,[279,280] +/-[281,282] name[282,283] .[283,284] name[284,286] .[286,287] name[287,289] ,[289,290] ++/--[291,293] name[293,294] .[294,295] name[295,297] ,[297,298] [[299,300] name[300,301] ][301,302] [[302,303] num[303,304] ][304,305] .[305,306] name[306,308] .[308,309] name[309,311] ,[311,312] new[313,316] name[317,318] ([318,319] )[319,320] .[320,321] name[321,323] ,[323,324] ([325,326] num[326,327] ,[327,328] name[329,330] )[330,331] .[331,332] name[332,334] .[334,335] name[335,337] ,[337,338] comment[339,359|341,357|339,341]/* name[360,361] .[361,362] name[362,364] .[364,365] name[365,367] ,[367,368] comment[369,389|371,387|369,371]/* name[390,391] ([391,392] )[392,393] .[393,394] name[394,396] ,[396,397] comment[398,418|400,416|398,400]/* name[419,420] [[420,421] string[421,425|422,424]="zA" ][425,426] ,[426,427] name[428,429] .[429,430] name[430,434] ([434,435] new[435,438] name[439,440] ([440,441] )[441,442] )[442,443] ,[443,444] string[445,449|446,448]="zA" in[450,452] name[453,454] ,[454,455] name[456,457] [[457,458] comment[458,470|460,468|458,460]/* string[471,475|472,474]="zA" ][475,476] .[476,477] name[477,479] ,[479,480] typeof[481,487] name[488,498] .[498,499] name[499,501] ,[501,502] name[503,504] .[504,505] name[505,507] [[507,508] string[508,512|509,511]="zB" ][512,513] ,[513,514] comment[515,526|517,524|515,517]/* name[527,528] .[528,529] name[529,531] .[531,532] name[532,534] ,[534,535] ([536,537] name[537,538] ?.[538,540] name[540,542] )[542,543] .[543,544] name[544,546] ,[546,547] [[548,549] ,[549,550] name[551,552] .[552,553] name[553,555] ][555,556] [[556,557] num[557,558] ][558,559] .[559,560] name[560,562] ,[562,563] name[564,565] [[565,566] ([566,567] num[567,568] ,[568,569] string[570,574|571,573]="zA" )[574,575] ][575,576] .[576,577] name[577,579] ,[579,580] name[581,582] .[582,583] name[583,585] )[585,586] ;[586,587] switch[588,594] ([595,596] name[596,597] )[597,598] {[599,600] case[601,605] name[606,607] .[607,608] name[608,610] :[610,611] break[612,617] ;[617,618] }[619,620] class[621,626] name[627,628] {[629,630] name[631,637] [[638,639] string[639,643|640,642]="zS" +/-[644,645] string[646,649|647,648]="t" ][649,650] =[651,652] num[653,654] ;[654,655] name[656,662] name[663,666] name[667,669] ([669,670] )[670,671] {[672,673] return[674,680] name[681,682] .[682,683] name[683,686] ;[686,687] }[688,689] }[690,691] end=691
```

## parses: tree

```
Program[0,691] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="var"
    declarations: VariableDeclarator[4,25]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,25]
        properties: Property[10,23] kind="init"
          key: Identifier[10,12] name="zA"
          value: ObjectExpression[14,23]
            properties: Property[16,21] kind="init"
              key: Identifier[16,18] name="zB"
              value: Literal[20,21] value=1 raw="1"
  body[1]: FunctionDeclaration[27,74] generator
    id: Identifier[37,38] name="g"
    body: BlockStatement[41,74]
      body[0]: ExpressionStatement[43,54]
        expression: YieldExpression[43,53]
          argument: MemberExpression[49,53]
            object: Identifier[49,50] name="o"
            property: Identifier[51,53] name="zA"
      body[1]: ExpressionStatement[55,72]
        expression: YieldExpression[55,71]
          argument: MemberExpression[61,71]
            object: YieldExpression[62,67]
            property: Identifier[69,71] name="zA"
  body[2]: VariableDeclaration[75,88] kind="var"
    declarations: VariableDeclarator[79,87]
      id: Identifier[79,81] name="it"
      init: CallExpression[84,87]
        callee: Identifier[84,85] name="g"
  body[3]: VariableDeclaration[89,123] kind="var"
    declarations: VariableDeclarator[93,122]
      id: Identifier[93,94] name="t"
      init: FunctionExpression[97,122]
        body: BlockStatement[109,122]
          body: ReturnStatement[111,120]
            argument: Identifier[118,119] name="o"
  body[4]: ClassDeclaration[124,180]
    id: Identifier[130,131] name="P"
    body: ClassBody[132,180]
      body[0]: PropertyDefinition[134,142]
        key: PrivateIdentifier[134,137] name="zP"
        value: Literal[140,141] value=1 raw="1"
      body[1]: MethodDefinition[143,178] static kind="method"
        key: Identifier[150,154] name="zHas"
        value: FunctionExpression[154,178]
          params: Identifier[155,156] name="x"
          body: BlockStatement[158,178]
            body: ReturnStatement[160,176]
              argument: BinaryExpression[167,175] operator="in"
                left: PrivateIdentifier[167,170] name="zP"
                right: Identifier[174,175] name="x"
  body[5]: VariableDeclaration[181,191] kind="var"
    declarations: VariableDeclarator[185,190]
      id: Identifier[185,186] name="x"
      init: Literal[189,190] value=0 raw="0"
  body[6]: ExpressionStatement[192,587]
    expression: CallExpression[192,586]
      callee: MemberExpression[192,203]
        object: Identifier[192,199] name="console"
        property: Identifier[200,203] name="log"
      arguments[0]: ChainExpression[204,212]
        expression: MemberExpression[204,212] optional
          object: MemberExpression[204,208]
            object: Identifier[204,205] name="o"
            property: Identifier[206,208] name="zA"
          property: Identifier[210,212] name="zB"
      arguments[1]: MemberExpression[214,223]
        object: MemberExpression[214,220]
          object: Identifier[215,216] name="o"
          property: Identifier[218,220] name="zA"
        property: Identifier[221,223] name="zB"
      arguments[2]: MemberExpression[225,243]
        object: MemberExpression[225,240]
          object: CallExpression[225,234]
            callee: MemberExpression[225,232]
              object: Identifier[225,227] name="it"
              property: Identifier[228,232] name="next"
          property: Identifier[235,240] name="value"
        property: Identifier[241,243] name="zB"
      arguments[3]: UnaryExpression[245,256] prefix operator="typeof"
        argument: MemberExpression[252,256]
          object: Identifier[252,253] name="o"
          property: Identifier[254,256] name="zA"
      arguments[4]: MemberExpression[258,268]
        object: MemberExpression[258,265]
          object: TaggedTemplateExpression[258,262]
            tag: Identifier[258,259] name="t"
            quasi: TemplateLiteral[259,262]
              quasis: TemplateElement[260,261] value={"raw":"a","cooked":"a"} tail
          property: Identifier[263,265] name="zA"
        property: Identifier[266,268] name="zB"
      arguments[5]: UnaryExpression[270,279] prefix operator="void"
        argument: MemberExpression[275,279]
          object: Identifier[275,276] name="o"
          property: Identifier[277,279] name="zA"
      arguments[6]: UnaryExpression[281,289] prefix operator="-"
        argument: MemberExpression[282,289]
          object: MemberExpression[282,286]
            object: Identifier[282,283] name="o"
            property: Identifier[284,286] name="zA"
          property: Identifier[287,289] name="zB"
      arguments[7]: UpdateExpression[291,297] prefix operator="++"
        argument: MemberExpression[293,297]
          object: Identifier[293,294] name="x"
          property: Identifier[295,297] name="zN"
      arguments[8]: MemberExpression[299,311]
        object: MemberExpression[299,308]
          object: MemberExpression[299,305] computed
            object: ArrayExpression[299,302]
              elements: Identifier[300,301] name="o"
            property: Literal[303,304] value=0 raw="0"
          property: Identifier[306,308] name="zA"
        property: Identifier[309,311] name="zB"
      arguments[9]: MemberExpression[313,323]
        object: NewExpression[313,320]
          callee: Identifier[317,318] name="P"
        property: Identifier[321,323] name="zP"
      arguments[10]: MemberExpression[325,337]
        object: MemberExpression[325,334]
          object: SequenceExpression[326,330]
            expressions[0]: Literal[326,327] value=1 raw="1"
            expressions[1]: Identifier[329,330] name="o"
          property: Identifier[332,334] name="zA"
        property: Identifier[335,337] name="zB"
      arguments[11]: MemberExpression[360,367]
        object: MemberExpression[360,364]
          object: Identifier[360,361] name="o"
          property: Identifier[362,364] name="zA"
        property: Identifier[365,367] name="zB"
      arguments[12]: MemberExpression[390,396]
        object: CallExpression[390,393]
          callee: Identifier[390,391] name="t"
        property: Identifier[394,396] name="zA"
      arguments[13]: MemberExpression[419,426] computed
        object: Identifier[419,420] name="o"
        property: Literal[421,425] value="zA" raw="\"zA\""
      arguments[14]: CallExpression[428,443]
        callee: MemberExpression[428,434]
          object: Identifier[428,429] name="P"
          property: Identifier[430,434] name="zHas"
        arguments: NewExpression[435,442]
          callee: Identifier[439,440] name="P"
      arguments[15]: BinaryExpression[445,454] operator="in"
        left: Literal[445,449] value="zA" raw="\"zA\""
        right: Identifier[453,454] name="o"
      arguments[16]: MemberExpression[456,479]
        object: MemberExpression[456,476] computed
          object: Identifier[456,457] name="o"
          property: Literal[471,475] value="zA" raw="\"zA\""
        property: Identifier[477,479] name="zB"
      arguments[17]: UnaryExpression[481,501] prefix operator="typeof"
        argument: MemberExpression[488,501]
          object: Identifier[488,498] name="globalThis"
          property: Identifier[499,501] name="zG"
      arguments[18]: MemberExpression[503,513] computed
        object: MemberExpression[503,507]
          object: Identifier[503,504] name="o"
          property: Identifier[505,507] name="zA"
        property: Literal[508,512] value="zB" raw="\"zB\""
      arguments[19]: MemberExpression[527,534]
        object: MemberExpression[527,531]
          object: Identifier[527,528] name="o"
          property: Identifier[529,531] name="zA"
        property: Identifier[532,534] name="zB"
      arguments[20]: MemberExpression[536,546]
        object: ChainExpression[537,542]
          expression: MemberExpression[537,542] optional
            object: Identifier[537,538] name="o"
            property: Identifier[540,542] name="zA"
        property: Identifier[544,546] name="zB"
      arguments[21]: MemberExpression[548,562]
        object: MemberExpression[548,559] computed
          object: ArrayExpression[548,556]
            elements[0]: null
            elements[1]: MemberExpression[551,555]
              object: Identifier[551,552] name="o"
              property: Identifier[553,555] name="zA"
          property: Literal[557,558] value=1 raw="1"
        property: Identifier[560,562] name="zB"
      arguments[22]: MemberExpression[564,579]
        object: MemberExpression[564,576] computed
          object: Identifier[564,565] name="o"
          property: SequenceExpression[567,574]
            expressions[0]: Literal[567,568] value=0 raw="0"
            expressions[1]: Literal[570,574] value="zA" raw="\"zA\""
        property: Identifier[577,579] name="zB"
      arguments[23]: MemberExpression[581,585]
        object: Identifier[581,582] name="Q"
        property: Identifier[583,585] name="zS"
  body[7]: SwitchStatement[588,620]
    discriminant: Identifier[596,597] name="x"
    cases: SwitchCase[601,618]
      test: MemberExpression[606,610]
        object: Identifier[606,607] name="o"
        property: Identifier[608,610] name="zA"
      consequent: BreakStatement[612,618]
  body[8]: ClassDeclaration[621,691]
    id: Identifier[627,628] name="Q"
    body: ClassBody[629,691]
      body[0]: PropertyDefinition[631,655] computed static
        key: BinaryExpression[639,649] operator="+"
          left: Literal[639,643] value="zS" raw="\"zS\""
          right: Literal[646,649] value="t" raw="\"t\""
        value: Literal[653,654] value=1 raw="1"
      body[1]: MethodDefinition[656,689] static kind="get"
        key: Identifier[667,669] name="zS"
        value: FunctionExpression[669,689]
          body: BlockStatement[672,689]
            body: ReturnStatement[674,687]
              argument: MemberExpression[681,686]
                object: Identifier[681,682] name="Q"
                property: Identifier[683,686] name="zSt"
```

## prints {"mode":"beautify"}: code

```
var o = { zA: { zB: 1 } };
function* g() {
  yield o.zA;
  yield (yield).zA;
}
var it = g();
var t = function () {
  return o;
};
class P {
  #zP=1;
  static zHas(x) {
    return #zP in x;
  }
}
var x = 0;
console.log(
  o.zA?.zB,
  o.zA.zB,
  it.next().value.zB,
  typeof o.zA,
  t`a`.zA.zB,
  void o.zA,
  -o.zA.zB,
  ++x.zN,
  [o][0].zA.zB,
  (new P()).zP,
  (1, o).zA.zB,
  o.zA.zB,
  t().zA,
  o["zA"],
  P.zHas(new P()),
  "zA" in o,
  o["zA"].zB,
  typeof globalThis.zG,
  o.zA["zB"],
  o.zA.zB,
  (o?.zA).zB,
  [, o.zA][1].zB,
  o[0, "zA"].zB,
  Q.zS
);
switch (x) {
  case o.zA:
    break;
}
class Q {
  static ["zS" + "t"]=1;
  static get zS() {
    return Q.zSt;
  }
}
```

## prints {"mode":"minify"}: code

```
var o={zA:{zB:1}};function*g(){yield o.zA;yield(yield).zA}var it=g();var t=function(){return o};class P{#zP=1;static zHas(x){return#zP in x}}var x=0;console.log(o.zA?.zB,o.zA.zB,it.next().value.zB,typeof o.zA,t`a`.zA.zB,void o.zA,-o.zA.zB,++x.zN,[o][0].zA.zB,(new P).zP,(1,o).zA.zB,o.zA.zB,t().zA,o["zA"],P.zHas(new P),"zA"in o,o["zA"].zB,typeof globalThis.zG,o.zA["zB"],o.zA.zB,(o?.zA).zB,[,o.zA][1].zB,o[0,"zA"].zB,Q.zS);switch(x){case o.zA:break}class Q{static["zS"+"t"]=1;static get zS(){return Q.zSt}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.o,P.i(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.u),o.o;class Q{static["v"]=1;static get u(){return Q.v}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var o={zA:{zB:1}};function*g(){yield o.zA,yield(yield).zA}var it=g(),t=function(){return o};class P{#z=1;static o(z){return#z in z}}var x=0;console.log(o.zA?.zB,o.zA.zB,it.next().value.zB,typeof o.zA,t`a`.zA.zB,void o.zA,-o.zA.zB,++x.A,o.zA.zB,(new P).i,o.zA.zB,o.zA.zB,t().zA,o.zA,P.o(new P),"zA"in o,o.zA.zB,typeof globalThis.zG,o.zA.zB,o.zA.zB,(o?.zA).zB,o.zA.zB,o.zA.zB,Q.B),o.zA;class Q{static["P"]=1;static get B(){return Q.P}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.o,P.i(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.u),o.o;class Q{static["v"]=1;static get u(){return Q.v}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static zHas(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.zN,o.o.A,(new P).zP,o.o.A,o.o.A,t().o,o.o,P.zHas(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.zS),o.o;class Q{static["zSt"]=1;static get zS(){return Q.zSt}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var o={_$zA$_:{_$zB$_:1}};function*g(){yield o._$zA$_,yield(yield)._$zA$_}var it=g(),t=function(){return o};class P{#z=1;static _$zHas$_(z){return#z in z}}var x=0;console.log(o._$zA$_?._$zB$_,o._$zA$_._$zB$_,it.next().value._$zB$_,typeof o._$zA$_,t`a`._$zA$_._$zB$_,void o._$zA$_,-o._$zA$_._$zB$_,++x._$zN$_,o._$zA$_._$zB$_,(new P)._$zP$_,o._$zA$_._$zB$_,o._$zA$_._$zB$_,t()._$zA$_,o._$zA$_,P._$zHas$_(new P),"_$zA$_"in o,o._$zA$_._$zB$_,typeof globalThis.zG,o._$zA$_._$zB$_,o._$zA$_._$zB$_,(o?._$zA$_)._$zB$_,o._$zA$_._$zB$_,o._$zA$_._$zB$_,Q._$zS$_),o._$zA$_;class Q{static["_$zSt$_"]=1;static get _$zS$_(){return Q._$zSt$_}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var o={_$zA$S_:{_$zB$S_:1}};function*g(){yield o._$zA$S_,yield(yield)._$zA$S_}var it=g(),t=function(){return o};class P{#z=1;static _$zHas$S_(z){return#z in z}}var x=0;console.log(o._$zA$S_?._$zB$S_,o._$zA$S_._$zB$S_,it.next().value._$zB$S_,typeof o._$zA$S_,t`a`._$zA$S_._$zB$S_,void o._$zA$S_,-o._$zA$S_._$zB$S_,++x._$zN$S_,o._$zA$S_._$zB$S_,(new P)._$zP$S_,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,t()._$zA$S_,o._$zA$S_,P._$zHas$S_(new P),"_$zA$S_"in o,o._$zA$S_._$zB$S_,typeof globalThis.zG,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,(o?._$zA$S_)._$zB$S_,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,Q._$zS$S_),o._$zA$S_;class Q{static["_$zSt$S_"]=1;static get _$zS$S_(){return Q._$zSt$S_}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.o,P.i(new P),"o"in o,o.o.A,typeof globalThis.u,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.v),o.o;class Q{static["S"]=1;static get v(){return Q.S}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static zHas(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.zN,o.o.A,(new P).zP,o.o.A,o.o.A,t().o,o.o,P.zHas(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.zS),o.o;class Q{static["zSt"]=1;static get zS(){return Q.zSt}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.zA,P.i(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.zB,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.u),o.o;class Q{static["v"]=1;static get u(){return Q.v}}
```

## prints {"mode":"copy"}: code

```
var o = { zA: { zB: 1 } }; function* g() { yield o.zA; yield (yield).zA; } var it = g(); var t = function () { return o; }; class P { #zP = 1; static zHas(x) { return #zP in x; } } var x = 0; console.log(o.zA?.zB, (o).zA.zB, it.next().value.zB, typeof o.zA, t`a`.zA.zB, void o.zA, -o.zA.zB, ++x.zN, [o][0].zA.zB, new P().zP, (1, o).zA.zB, /*@__MANGLE_PROP__*/ o.zA.zB, /*@__MANGLE_PROP__*/ t().zA, /*@__MANGLE_PROP__*/ o["zA"], P.zHas(new P()), "zA" in o, o[/*@__KEY__*/ "zA"].zB, typeof globalThis.zG, o.zA["zB"], /* plain */ o.zA.zB, (o?.zA).zB, [, o.zA][1].zB, o[(0, "zA")].zB, Q.zS); switch (x) { case o.zA: break; } class Q { static ["zS" + "t"] = 1; static get zS() { return Q.zSt; } }
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.o,P.i(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.u),o.o;class Q{static["v"]=1;static get u(){return Q.v}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var o={zA:{zB:1}};function*g(){yield o.zA,yield(yield).zA}var it=g(),t=function(){return o};class P{#z=1;static o(z){return#z in z}}var x=0;console.log(o.zA?.zB,o.zA.zB,it.next().value.zB,typeof o.zA,t`a`.zA.zB,void o.zA,-o.zA.zB,++x.A,o.zA.zB,(new P).i,o.zA.zB,o.zA.zB,t().zA,o.zA,P.o(new P),"zA"in o,o.zA.zB,typeof globalThis.zG,o.zA.zB,o.zA.zB,(o?.zA).zB,o.zA.zB,o.zA.zB,Q.B),o.zA;class Q{static["P"]=1;static get B(){return Q.P}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.zA,P.i(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.zB,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.u),o.o;class Q{static["v"]=1;static get u(){return Q.v}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static zHas(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.zN,o.o.A,(new P).zP,o.o.A,o.o.A,t().o,o.o,P.zHas(new P),"o"in o,o.o.A,typeof globalThis.zG,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.zS),o.o;class Q{static["zSt"]=1;static get zS(){return Q.zSt}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var o={_$zA$_:{_$zB$_:1}};function*g(){yield o._$zA$_,yield(yield)._$zA$_}var it=g(),t=function(){return o};class P{#z=1;static _$zHas$_(z){return#z in z}}var x=0;console.log(o._$zA$_?._$zB$_,o._$zA$_._$zB$_,it.next().value._$zB$_,typeof o._$zA$_,t`a`._$zA$_._$zB$_,void o._$zA$_,-o._$zA$_._$zB$_,++x._$zN$_,o._$zA$_._$zB$_,(new P)._$zP$_,o._$zA$_._$zB$_,o._$zA$_._$zB$_,t()._$zA$_,o._$zA$_,P._$zHas$_(new P),"_$zA$_"in o,o._$zA$_._$zB$_,typeof globalThis.zG,o._$zA$_._$zB$_,o._$zA$_._$zB$_,(o?._$zA$_)._$zB$_,o._$zA$_._$zB$_,o._$zA$_._$zB$_,Q._$zS$_),o._$zA$_;class Q{static["_$zSt$_"]=1;static get _$zS$_(){return Q._$zSt$_}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var o={_$zA$S_:{_$zB$S_:1}};function*g(){yield o._$zA$S_,yield(yield)._$zA$S_}var it=g(),t=function(){return o};class P{#z=1;static _$zHas$S_(z){return#z in z}}var x=0;console.log(o._$zA$S_?._$zB$S_,o._$zA$S_._$zB$S_,it.next().value._$zB$S_,typeof o._$zA$S_,t`a`._$zA$S_._$zB$S_,void o._$zA$S_,-o._$zA$S_._$zB$S_,++x._$zN$S_,o._$zA$S_._$zB$S_,(new P)._$zP$S_,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,t()._$zA$S_,o._$zA$S_,P._$zHas$S_(new P),"_$zA$S_"in o,o._$zA$S_._$zB$S_,typeof globalThis.zG,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,(o?._$zA$S_)._$zB$S_,o._$zA$S_._$zB$S_,o._$zA$S_._$zB$S_,Q._$zS$S_),o._$zA$S_;class Q{static["_$zSt$S_"]=1;static get _$zS$S_(){return Q._$zSt$S_}}
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{}}}}: code

```
var o={o:{A:1}};function*g(){yield o.o,yield(yield).o}var it=g(),t=function(){return o};class P{#z=1;static i(z){return#z in z}}var x=0;console.log(o.o?.A,o.o.A,it.next().value.A,typeof o.o,t`a`.o.A,void o.o,-o.o.A,++x.B,o.o.A,(new P).P,o.o.A,o.o.A,t().o,o.o,P.i(new P),"o"in o,o.o.A,typeof globalThis.u,o.o.A,o.o.A,(o?.o).A,o.o.A,o.o.A,Q.v),o.o;class Q{static["S"]=1;static get v(){return Q.S}}
```
