## tokenizes: tokens

```
([0,1] name[1,2] =>[3,5] name[6,12] ([12,13] name[13,14] +/-[15,16] num[17,18] )[18,19] )[19,20] ([20,21] ([21,22] name[22,32] ([32,33] )[33,34] ,[34,35] num[36,37] )[37,38] )[38,39] ;[39,40] ([41,42] name[42,43] =>[44,46] name[47,53] ([53,54] name[54,55] )[55,56] )[56,57] ([57,58] {[58,59] name[60,68] :[68,69] name[70,80] ([80,81] )[81,82] }[83,84] )[84,85] ;[85,86] ([87,88] function[88,96] ([97,98] )[98,99] {[100,101] const[102,107] name[108,109] =[110,111] name[112,122] ([122,123] )[123,124] ;[124,125] name[126,132] `[132,133] template[133,133] ${[133,135] name[135,136] }[136,137] template[137,137] `[137,138] ;[138,139] }[140,141] )[141,142] ([142,143] )[143,144] ;[144,145] ([146,147] function[147,155] ([156,157] )[157,158] {[159,160] const[161,166] name[167,168] =[169,170] name[171,177] .[177,178] name[178,183] ;[183,184] name[185,191] ([191,192] name[192,193] )[193,194] ;[194,195] }[196,197] )[197,198] ([198,199] )[199,200] ;[200,201] ([202,203] function[203,211] ([212,213] )[213,214] {[215,216] const[217,222] name[223,224] =[225,226] [[227,228] ...[228,231] name[231,239] ][239,240] ;[240,241] name[242,248] ([248,249] name[249,250] )[250,251] ;[251,252] }[253,254] )[254,255] ([255,256] )[256,257] ;[257,258] ([259,260] function[260,268] ([269,270] )[270,271] {[272,273] const[274,279] name[280,281] =[282,283] name[284,294] ([294,295] )[295,296] ;[296,297] new[298,301] name[302,308] ([308,309] name[309,310] )[310,311] ;[311,312] }[313,314] )[314,315] ([315,316] )[316,317] ;[317,318] ([319,320] function[320,328] ([329,330] )[330,331] {[332,333] const[334,339] name[340,341] =[342,343] name[344,354] ([354,355] )[355,356] ;[356,357] name[358,363] ([363,364] name[364,365] )[365,366] ;[366,367] }[368,369] )[369,370] ([370,371] )[371,372] ;[372,373] ([374,375] function[375,383] ([384,385] )[385,386] {[387,388] const[389,394] name[395,396] =[397,398] function[399,407] ([408,409] )[409,410] {[411,412] return[413,419] name[420,430] ([430,431] )[431,432] ;[432,433] }[434,435] ;[435,436] name[437,443] ([443,444] name[444,445] )[445,446] ;[446,447] }[448,449] )[449,450] ([450,451] )[451,452] ;[452,453] ([454,455] function[455,463] ([464,465] )[465,466] {[467,468] const[469,474] name[475,476] =[477,478] ([479,480] )[480,481] =>[482,484] name[485,495] ([495,496] )[496,497] ;[497,498] name[499,505] ([505,506] name[506,507] )[507,508] ;[508,509] }[510,511] )[511,512] ([512,513] )[513,514] ;[514,515] ([516,517] name[517,522] function[523,531] ([532,533] )[533,534] {[535,536] const[537,542] name[543,544] =[545,546] name[547,552] name[553,563] ([563,564] )[564,565] ;[565,566] name[567,573] ([573,574] name[574,575] )[575,576] ;[576,577] }[578,579] )[579,580] ([580,581] )[581,582] ;[582,583] ([584,585] function[585,593] *[593,594] ([595,596] )[596,597] {[598,599] const[600,605] name[606,607] =[608,609] name[610,615] ;[615,616] name[617,623] ([623,624] name[624,625] )[625,626] ;[626,627] }[628,629] )[629,630] ([630,631] )[631,632] .[632,633] name[633,637] ([637,638] )[638,639] ;[639,640] ([641,642] function[642,650] ([651,652] )[652,653] {[654,655] name[656,659] name[660,661] ;[661,662] const[663,668] name[669,670] =[671,672] name[673,674] =[675,676] num[677,678] ;[678,679] name[680,686] ([686,687] name[687,688] ,[688,689] ([690,691] )[691,692] =>[693,695] name[696,697] )[697,698] ;[698,699] }[700,701] )[701,702] ([702,703] )[703,704] ;[704,705] ([706,707] function[707,715] ([716,717] name[717,720] )[720,721] {[722,723] const[724,729] name[730,731] =[732,733] name[734,744] ([744,745] )[745,746] ;[746,747] name[748,751] ([751,752] num[752,753] ,[753,754] [[755,756] name[756,757] ][757,758] )[758,759] ;[759,760] }[761,762] )[762,763] ([763,764] name[764,770] )[770,771] ;[771,772] ([773,774] name[774,779] function[780,788] ([789,790] name[790,793] )[793,794] {[795,796] const[797,802] name[803,804] =[805,806] name[807,812] name[813,823] ([823,824] )[824,825] ;[825,826] name[827,830] ([830,831] name[831,832] )[832,833] ;[833,834] }[835,836] )[836,837] ([837,838] name[838,844] )[844,845] ;[845,846] end=847
```

## parses: tree

```
Program[0,847] sourceType="module"
  body[0]: ExpressionStatement[0,40]
    expression: CallExpression[0,39]
      callee: ArrowFunctionExpression[1,19] expression
        params: Identifier[1,2] name="x"
        body: CallExpression[6,19]
          callee: Identifier[6,12] name="effect"
          arguments: BinaryExpression[13,18] operator="+"
            left: Identifier[13,14] name="x"
            right: Literal[17,18] value=1 raw="1"
      arguments: SequenceExpression[22,37]
        expressions[0]: CallExpression[22,34]
          callee: Identifier[22,32] name="sideEffect"
        expressions[1]: Literal[36,37] value=1 raw="1"
  body[1]: ExpressionStatement[41,86]
    expression: CallExpression[41,85]
      callee: ArrowFunctionExpression[42,56] expression
        params: Identifier[42,43] name="x"
        body: CallExpression[47,56]
          callee: Identifier[47,53] name="effect"
          arguments: Identifier[54,55] name="x"
      arguments: ObjectExpression[58,84]
        properties: Property[60,82] kind="init"
          key: Identifier[60,68] name="toString"
          value: CallExpression[70,82]
            callee: Identifier[70,80] name="sideEffect"
  body[2]: ExpressionStatement[87,145]
    expression: CallExpression[87,144]
      callee: FunctionExpression[88,141]
        body: BlockStatement[100,141]
          body[0]: VariableDeclaration[102,125] kind="const"
            declarations: VariableDeclarator[108,124]
              id: Identifier[108,109] name="x"
              init: CallExpression[112,124]
                callee: Identifier[112,122] name="sideEffect"
          body[1]: ExpressionStatement[126,139]
            expression: TaggedTemplateExpression[126,138]
              tag: Identifier[126,132] name="effect"
              quasi: TemplateLiteral[132,138]
                quasis[0]: TemplateElement[133,133] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[137,137] value={"raw":"","cooked":""} tail
                expressions: Identifier[135,136] name="x"
  body[3]: ExpressionStatement[146,201]
    expression: CallExpression[146,200]
      callee: FunctionExpression[147,197]
        body: BlockStatement[159,197]
          body[0]: VariableDeclaration[161,184] kind="const"
            declarations: VariableDeclarator[167,183]
              id: Identifier[167,168] name="x"
              init: MemberExpression[171,183]
                object: Identifier[171,177] name="getter"
                property: Identifier[178,183] name="value"
          body[1]: ExpressionStatement[185,195]
            expression: CallExpression[185,194]
              callee: Identifier[185,191] name="effect"
              arguments: Identifier[192,193] name="x"
  body[4]: ExpressionStatement[202,258]
    expression: CallExpression[202,257]
      callee: FunctionExpression[203,254]
        body: BlockStatement[215,254]
          body[0]: VariableDeclaration[217,241] kind="const"
            declarations: VariableDeclarator[223,240]
              id: Identifier[223,224] name="x"
              init: ArrayExpression[227,240]
                elements: SpreadElement[228,239]
                  argument: Identifier[231,239] name="iterable"
          body[1]: ExpressionStatement[242,252]
            expression: CallExpression[242,251]
              callee: Identifier[242,248] name="effect"
              arguments: Identifier[249,250] name="x"
  body[5]: ExpressionStatement[259,318]
    expression: CallExpression[259,317]
      callee: FunctionExpression[260,314]
        body: BlockStatement[272,314]
          body[0]: VariableDeclaration[274,297] kind="const"
            declarations: VariableDeclarator[280,296]
              id: Identifier[280,281] name="x"
              init: CallExpression[284,296]
                callee: Identifier[284,294] name="sideEffect"
          body[1]: ExpressionStatement[298,312]
            expression: NewExpression[298,311]
              callee: Identifier[302,308] name="Effect"
              arguments: Identifier[309,310] name="x"
  body[6]: ExpressionStatement[319,373]
    expression: CallExpression[319,372]
      callee: FunctionExpression[320,369]
        body: BlockStatement[332,369]
          body[0]: VariableDeclaration[334,357] kind="const"
            declarations: VariableDeclarator[340,356]
              id: Identifier[340,341] name="x"
              init: CallExpression[344,356]
                callee: Identifier[344,354] name="sideEffect"
          body[1]: ExpressionStatement[358,367]
            expression: CallExpression[358,366]
              callee: Identifier[358,363] name="Error"
              arguments: Identifier[364,365] name="x"
  body[7]: ExpressionStatement[374,453]
    expression: CallExpression[374,452]
      callee: FunctionExpression[375,449]
        body: BlockStatement[387,449]
          body[0]: VariableDeclaration[389,436] kind="const"
            declarations: VariableDeclarator[395,435]
              id: Identifier[395,396] name="x"
              init: FunctionExpression[399,435]
                body: BlockStatement[411,435]
                  body: ReturnStatement[413,433]
                    argument: CallExpression[420,432]
                      callee: Identifier[420,430] name="sideEffect"
          body[1]: ExpressionStatement[437,447]
            expression: CallExpression[437,446]
              callee: Identifier[437,443] name="effect"
              arguments: Identifier[444,445] name="x"
  body[8]: ExpressionStatement[454,515]
    expression: CallExpression[454,514]
      callee: FunctionExpression[455,511]
        body: BlockStatement[467,511]
          body[0]: VariableDeclaration[469,498] kind="const"
            declarations: VariableDeclarator[475,497]
              id: Identifier[475,476] name="x"
              init: ArrowFunctionExpression[479,497] expression
                body: CallExpression[485,497]
                  callee: Identifier[485,495] name="sideEffect"
          body[1]: ExpressionStatement[499,509]
            expression: CallExpression[499,508]
              callee: Identifier[499,505] name="effect"
              arguments: Identifier[506,507] name="x"
  body[9]: ExpressionStatement[516,583]
    expression: CallExpression[516,582]
      callee: FunctionExpression[517,579] async
        body: BlockStatement[535,579]
          body[0]: VariableDeclaration[537,566] kind="const"
            declarations: VariableDeclarator[543,565]
              id: Identifier[543,544] name="x"
              init: AwaitExpression[547,565]
                argument: CallExpression[553,565]
                  callee: Identifier[553,563] name="sideEffect"
          body[1]: ExpressionStatement[567,577]
            expression: CallExpression[567,576]
              callee: Identifier[567,573] name="effect"
              arguments: Identifier[574,575] name="x"
  body[10]: ExpressionStatement[584,640]
    expression: CallExpression[584,639]
      callee: MemberExpression[584,637]
        object: CallExpression[584,632]
          callee: FunctionExpression[585,629] generator
            body: BlockStatement[598,629]
              body[0]: VariableDeclaration[600,616] kind="const"
                declarations: VariableDeclarator[606,615]
                  id: Identifier[606,607] name="x"
                  init: YieldExpression[610,615]
              body[1]: ExpressionStatement[617,627]
                expression: CallExpression[617,626]
                  callee: Identifier[617,623] name="effect"
                  arguments: Identifier[624,625] name="x"
        property: Identifier[633,637] name="next"
  body[11]: ExpressionStatement[641,705]
    expression: CallExpression[641,704]
      callee: FunctionExpression[642,701]
        body: BlockStatement[654,701]
          body[0]: VariableDeclaration[656,662] kind="let"
            declarations: VariableDeclarator[660,661]
              id: Identifier[660,661] name="y"
          body[1]: VariableDeclaration[663,679] kind="const"
            declarations: VariableDeclarator[669,678]
              id: Identifier[669,670] name="x"
              init: AssignmentExpression[673,678] operator="="
                left: Identifier[673,674] name="y"
                right: Literal[677,678] value=1 raw="1"
          body[2]: ExpressionStatement[680,699]
            expression: CallExpression[680,698]
              callee: Identifier[680,686] name="effect"
              arguments[0]: Identifier[687,688] name="x"
              arguments[1]: ArrowFunctionExpression[690,697] expression
                body: Identifier[696,697] name="y"
  body[12]: ExpressionStatement[706,772]
    expression: CallExpression[706,771]
      callee: FunctionExpression[707,762]
        params: Identifier[717,720] name="use"
        body: BlockStatement[722,762]
          body[0]: VariableDeclaration[724,747] kind="const"
            declarations: VariableDeclarator[730,746]
              id: Identifier[730,731] name="x"
              init: CallExpression[734,746]
                callee: Identifier[734,744] name="sideEffect"
          body[1]: ExpressionStatement[748,760]
            expression: CallExpression[748,759]
              callee: Identifier[748,751] name="use"
              arguments[0]: Literal[752,753] value=1 raw="1"
              arguments[1]: ArrayExpression[755,758]
                elements: Identifier[756,757] name="x"
      arguments: Identifier[764,770] name="effect"
  body[13]: ExpressionStatement[773,846]
    expression: CallExpression[773,845]
      callee: FunctionExpression[774,836] async
        params: Identifier[790,793] name="use"
        body: BlockStatement[795,836]
          body[0]: VariableDeclaration[797,826] kind="const"
            declarations: VariableDeclarator[803,825]
              id: Identifier[803,804] name="x"
              init: AwaitExpression[807,825]
                argument: CallExpression[813,825]
                  callee: Identifier[813,823] name="sideEffect"
          body[1]: ExpressionStatement[827,834]
            expression: CallExpression[827,833]
              callee: Identifier[827,830] name="use"
              arguments: Identifier[831,832] name="x"
      arguments: Identifier[838,844] name="effect"
```

## prints {"mode":"beautify"}: code

```
((x) => effect(x + 1))((sideEffect(), 1));
((x) => effect(x))({ toString: sideEffect() });
(
  function () {
    const x = sideEffect();
    effect`${x}`;
  }
)();
(
  function () {
    const x = getter.value;
    effect(x);
  }
)();
(
  function () {
    const x = [...iterable];
    effect(x);
  }
)();
(
  function () {
    const x = sideEffect();
    new Effect(x);
  }
)();
(
  function () {
    const x = sideEffect();
    Error(x);
  }
)();
(
  function () {
    const x = function () {
      return sideEffect();
    };
    effect(x);
  }
)();
(
  function () {
    const x = () => sideEffect();
    effect(x);
  }
)();
(
  async function () {
    const x = await sideEffect();
    effect(x);
  }
)();
(
  function* () {
    const x = yield;
    effect(x);
  }
)()
  .next();
(
  function () {
    let y;
    const x = y = 1;
    effect(x, () => y);
  }
)();
(
  function (use) {
    const x = sideEffect();
    use(1, [x]);
  }
)(effect);
(
  async function (use) {
    const x = await sideEffect();
    use(x);
  }
)(effect);
```

## prints {"mode":"minify"}: code

```
(x=>effect(x+1))((sideEffect(),1));(x=>effect(x))({toString:sideEffect()});(function(){const x=sideEffect();effect`${x}`})();(function(){const x=getter.value;effect(x)})();(function(){const x=[...iterable];effect(x)})();(function(){const x=sideEffect();new Effect(x)})();(function(){const x=sideEffect();Error(x)})();(function(){const x=function(){return sideEffect()};effect(x)})();(function(){const x=()=>sideEffect();effect(x)})();(async function(){const x=await sideEffect();effect(x)})();(function*(){const x=yield;effect(x)})().next();(function(){let y;const x=y=1;effect(x,()=>y)})();(function(use){const x=sideEffect();use(1,[x])})(effect);(async function(use){const x=await sideEffect();use(x)})(effect);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(x=>effect(x+1))((sideEffect(),1)),(x=>effect(x))({toString:sideEffect()});{let x=sideEffect();effect`${x}`}{let x=getter.value;effect(x)}{let x=[...iterable];effect(x)}{let x=sideEffect();new Effect(x)}Error(sideEffect()),effect(function(){return sideEffect()}),effect(()=>sideEffect()),async function(){let x=await sideEffect();effect(x)}(),function*(){let x=yield;effect(x)}().next();{let y;effect(y=1,()=>y)}!function(use){use(1,[sideEffect()])}(effect),async function(use){use(await sideEffect())}(effect);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
(e=>effect(e+1))((sideEffect(),1)),(e=>effect(e))({toString:sideEffect()});{let e=sideEffect();effect`${e}`}{let e=getter.value;effect(e)}{let e=[...iterable];effect(e)}{let e=sideEffect();new Effect(e)}Error(sideEffect()),effect(function(){return sideEffect()}),effect(()=>sideEffect()),async function(){let e=await sideEffect();effect(e)}(),function*(){let e=yield;effect(e)}().next();{let e;effect(e=1,()=>e)}!function(e){e(1,[sideEffect()])}(effect),async function(e){e(await sideEffect())}(effect);
```

## prints {"mode":"copy"}: code

```
(x => effect(x + 1))((sideEffect(), 1));
(x => effect(x))({ toString: sideEffect() });
(function () { const x = sideEffect(); effect`${x}`; })();
(function () { const x = getter.value; effect(x); })();
(function () { const x = [...iterable]; effect(x); })();
(function () { const x = sideEffect(); new Effect(x); })();
(function () { const x = sideEffect(); Error(x); })();
(function () { const x = function () { return sideEffect(); }; effect(x); })();
(function () { const x = () => sideEffect(); effect(x); })();
(async function () { const x = await sideEffect(); effect(x); })();
(function* () { const x = yield; effect(x); })().next();
(function () { let y; const x = y = 1; effect(x, () => y); })();
(function (use) { const x = sideEffect(); use(1, [x]); })(effect);
(async function (use) { const x = await sideEffect(); use(x); })(effect);

```
