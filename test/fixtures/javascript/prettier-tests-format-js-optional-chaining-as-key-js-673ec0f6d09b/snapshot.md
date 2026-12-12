## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] [[14,15] name[15,16] ?.[16,18] name[18,19] ][19,20] :[20,21] num[22,23] ,[23,24] [[28,29] name[29,30] ?.[30,32] name[32,33] ][33,34] ([34,35] )[35,36] {[37,38] }[38,39] ,[39,40] [[43,44] name[44,45] ?.[45,47] name[47,48] ][48,49] :[49,50] function[50,58] ([58,59] )[59,60] {[61,62] }[62,63] ,[63,64] *[68,69] [[69,70] name[70,71] ?.[71,73] name[73,74] ][74,75] ([75,76] )[76,77] {[78,79] }[79,80] ,[80,81] [[84,85] name[85,86] ?.[86,88] name[88,89] ][89,90] :[90,91] function[91,99] *[99,100] ([100,101] )[101,102] {[103,104] }[104,105] ,[105,106] name[110,115] [[115,116] name[116,117] ?.[117,119] name[119,120] ][120,121] ([121,122] )[122,123] {[124,125] }[125,126] ,[126,127] [[130,131] name[131,132] ?.[132,134] name[134,135] ][135,136] :[136,137] name[137,142] function[143,151] ([151,152] )[152,153] {[154,155] }[155,156] ,[156,157] name[161,166] *[166,167] [[167,168] name[168,169] ?.[169,171] name[171,172] ][172,173] ([173,174] )[174,175] {[176,177] }[177,178] ,[178,179] [[182,183] name[183,184] ?.[184,186] name[186,187] ][187,188] :[188,189] name[189,194] function[195,203] *[203,204] ([204,205] )[205,206] {[207,208] }[208,209] ,[209,210] }[211,212] ;[212,213] class[215,220] name[221,222] {[223,224] [[227,228] name[228,229] ?.[229,231] name[231,232] ][232,233] =[233,234] num[235,236] ;[236,237] [[241,242] name[242,243] ?.[243,245] name[245,246] ][246,247] ([247,248] )[248,249] {[250,251] }[251,252] ;[252,253] [[256,257] name[257,258] ?.[258,260] name[260,261] ][261,262] =[262,263] function[263,271] ([271,272] )[272,273] {[274,275] }[275,276] ;[276,277] *[281,282] [[282,283] name[283,284] ?.[284,286] name[286,287] ][287,288] ([288,289] )[289,290] {[291,292] }[292,293] ;[293,294] [[297,298] name[298,299] ?.[299,301] name[301,302] ][302,303] =[303,304] function[304,312] *[312,313] ([313,314] )[314,315] {[316,317] }[317,318] ;[318,319] name[323,328] [[328,329] name[329,330] ?.[330,332] name[332,333] ][333,334] ([334,335] )[335,336] {[337,338] }[338,339] ;[339,340] [[343,344] name[344,345] ?.[345,347] name[347,348] ][348,349] =[349,350] name[350,355] function[356,364] ([364,365] )[365,366] {[367,368] }[368,369] ;[369,370] name[374,379] *[379,380] [[380,381] name[381,382] ?.[382,384] name[384,385] ][385,386] ([386,387] )[387,388] {[389,390] }[390,391] ;[391,392] [[395,396] name[396,397] ?.[397,399] name[399,400] ][400,401] =[401,402] name[402,407] function[408,416] *[416,417] ([417,418] )[418,419] {[420,421] }[421,422] ;[422,423] }[424,425] class[427,432] name[433,434] {[435,436] name[439,445] [[446,447] name[447,448] ?.[448,450] name[450,451] ][451,452] =[452,453] num[454,455] ;[455,456] name[460,466] [[467,468] name[468,469] ?.[469,471] name[471,472] ][472,473] ([473,474] )[474,475] {[476,477] }[477,478] ;[478,479] name[482,488] [[489,490] name[490,491] ?.[491,493] name[493,494] ][494,495] =[495,496] function[496,504] ([504,505] )[505,506] {[507,508] }[508,509] ;[509,510] name[514,520] *[521,522] [[522,523] name[523,524] ?.[524,526] name[526,527] ][527,528] ([528,529] )[529,530] {[531,532] }[532,533] ;[533,534] name[537,543] [[544,545] name[545,546] ?.[546,548] name[548,549] ][549,550] =[550,551] function[551,559] *[559,560] ([560,561] )[561,562] {[563,564] }[564,565] ;[565,566] name[570,576] name[577,582] [[582,583] name[583,584] ?.[584,586] name[586,587] ][587,588] ([588,589] )[589,590] {[591,592] }[592,593] ;[593,594] name[597,603] [[604,605] name[605,606] ?.[606,608] name[608,609] ][609,610] =[610,611] name[611,616] function[617,625] ([625,626] )[626,627] {[628,629] }[629,630] ;[630,631] name[635,641] name[642,647] *[647,648] [[648,649] name[649,650] ?.[650,652] name[652,653] ][653,654] ([654,655] )[655,656] {[657,658] }[658,659] ;[659,660] name[663,669] [[670,671] name[671,672] ?.[672,674] name[674,675] ][675,676] =[676,677] name[677,682] function[683,691] *[691,692] ([692,693] )[693,694] {[695,696] }[696,697] ;[697,698] }[699,700] end=701
```

## parses: tree

```
Program[0,701] sourceType="module"
  body[0]: VariableDeclaration[0,213] kind="const"
    declarations: VariableDeclarator[6,212]
      id: Identifier[6,7] name="a"
      init: ObjectExpression[10,212]
        properties[0]: Property[14,23] computed kind="init"
          key: ChainExpression[15,19]
            expression: MemberExpression[15,19] optional
              object: Identifier[15,16] name="a"
              property: Identifier[18,19] name="b"
          value: Literal[22,23] value=1 raw="1"
        properties[1]: Property[28,39] computed method kind="init"
          key: ChainExpression[29,33]
            expression: MemberExpression[29,33] optional
              object: Identifier[29,30] name="a"
              property: Identifier[32,33] name="b"
          value: FunctionExpression[34,39]
            body: BlockStatement[37,39]
        properties[2]: Property[43,63] computed kind="init"
          key: ChainExpression[44,48]
            expression: MemberExpression[44,48] optional
              object: Identifier[44,45] name="a"
              property: Identifier[47,48] name="b"
          value: FunctionExpression[50,63]
            body: BlockStatement[61,63]
        properties[3]: Property[68,80] computed method kind="init"
          key: ChainExpression[70,74]
            expression: MemberExpression[70,74] optional
              object: Identifier[70,71] name="a"
              property: Identifier[73,74] name="b"
          value: FunctionExpression[75,80] generator
            body: BlockStatement[78,80]
        properties[4]: Property[84,105] computed kind="init"
          key: ChainExpression[85,89]
            expression: MemberExpression[85,89] optional
              object: Identifier[85,86] name="a"
              property: Identifier[88,89] name="b"
          value: FunctionExpression[91,105] generator
            body: BlockStatement[103,105]
        properties[5]: Property[110,126] computed method kind="init"
          key: ChainExpression[116,120]
            expression: MemberExpression[116,120] optional
              object: Identifier[116,117] name="a"
              property: Identifier[119,120] name="b"
          value: FunctionExpression[121,126] async
            body: BlockStatement[124,126]
        properties[6]: Property[130,156] computed kind="init"
          key: ChainExpression[131,135]
            expression: MemberExpression[131,135] optional
              object: Identifier[131,132] name="a"
              property: Identifier[134,135] name="b"
          value: FunctionExpression[137,156] async
            body: BlockStatement[154,156]
        properties[7]: Property[161,178] computed method kind="init"
          key: ChainExpression[168,172]
            expression: MemberExpression[168,172] optional
              object: Identifier[168,169] name="a"
              property: Identifier[171,172] name="b"
          value: FunctionExpression[173,178] generator async
            body: BlockStatement[176,178]
        properties[8]: Property[182,209] computed kind="init"
          key: ChainExpression[183,187]
            expression: MemberExpression[183,187] optional
              object: Identifier[183,184] name="a"
              property: Identifier[186,187] name="b"
          value: FunctionExpression[189,209] generator async
            body: BlockStatement[207,209]
  body[1]: ClassDeclaration[215,425]
    id: Identifier[221,222] name="A"
    body: ClassBody[223,425]
      body[0]: PropertyDefinition[227,237] computed
        key: ChainExpression[228,232]
          expression: MemberExpression[228,232] optional
            object: Identifier[228,229] name="a"
            property: Identifier[231,232] name="b"
        value: Literal[235,236] value=1 raw="1"
      body[1]: MethodDefinition[241,252] computed kind="method"
        key: ChainExpression[242,246]
          expression: MemberExpression[242,246] optional
            object: Identifier[242,243] name="a"
            property: Identifier[245,246] name="b"
        value: FunctionExpression[247,252]
          body: BlockStatement[250,252]
      body[2]: PropertyDefinition[256,277] computed
        key: ChainExpression[257,261]
          expression: MemberExpression[257,261] optional
            object: Identifier[257,258] name="a"
            property: Identifier[260,261] name="b"
        value: FunctionExpression[263,276]
          body: BlockStatement[274,276]
      body[3]: MethodDefinition[281,293] computed kind="method"
        key: ChainExpression[283,287]
          expression: MemberExpression[283,287] optional
            object: Identifier[283,284] name="a"
            property: Identifier[286,287] name="b"
        value: FunctionExpression[288,293] generator
          body: BlockStatement[291,293]
      body[4]: PropertyDefinition[297,319] computed
        key: ChainExpression[298,302]
          expression: MemberExpression[298,302] optional
            object: Identifier[298,299] name="a"
            property: Identifier[301,302] name="b"
        value: FunctionExpression[304,318] generator
          body: BlockStatement[316,318]
      body[5]: MethodDefinition[323,339] computed kind="method"
        key: ChainExpression[329,333]
          expression: MemberExpression[329,333] optional
            object: Identifier[329,330] name="a"
            property: Identifier[332,333] name="b"
        value: FunctionExpression[334,339] async
          body: BlockStatement[337,339]
      body[6]: PropertyDefinition[343,370] computed
        key: ChainExpression[344,348]
          expression: MemberExpression[344,348] optional
            object: Identifier[344,345] name="a"
            property: Identifier[347,348] name="b"
        value: FunctionExpression[350,369] async
          body: BlockStatement[367,369]
      body[7]: MethodDefinition[374,391] computed kind="method"
        key: ChainExpression[381,385]
          expression: MemberExpression[381,385] optional
            object: Identifier[381,382] name="a"
            property: Identifier[384,385] name="b"
        value: FunctionExpression[386,391] generator async
          body: BlockStatement[389,391]
      body[8]: PropertyDefinition[395,423] computed
        key: ChainExpression[396,400]
          expression: MemberExpression[396,400] optional
            object: Identifier[396,397] name="a"
            property: Identifier[399,400] name="b"
        value: FunctionExpression[402,422] generator async
          body: BlockStatement[420,422]
  body[2]: ClassDeclaration[427,700]
    id: Identifier[433,434] name="B"
    body: ClassBody[435,700]
      body[0]: PropertyDefinition[439,456] computed static
        key: ChainExpression[447,451]
          expression: MemberExpression[447,451] optional
            object: Identifier[447,448] name="a"
            property: Identifier[450,451] name="b"
        value: Literal[454,455] value=1 raw="1"
      body[1]: MethodDefinition[460,478] computed static kind="method"
        key: ChainExpression[468,472]
          expression: MemberExpression[468,472] optional
            object: Identifier[468,469] name="a"
            property: Identifier[471,472] name="b"
        value: FunctionExpression[473,478]
          body: BlockStatement[476,478]
      body[2]: PropertyDefinition[482,510] computed static
        key: ChainExpression[490,494]
          expression: MemberExpression[490,494] optional
            object: Identifier[490,491] name="a"
            property: Identifier[493,494] name="b"
        value: FunctionExpression[496,509]
          body: BlockStatement[507,509]
      body[3]: MethodDefinition[514,533] computed static kind="method"
        key: ChainExpression[523,527]
          expression: MemberExpression[523,527] optional
            object: Identifier[523,524] name="a"
            property: Identifier[526,527] name="b"
        value: FunctionExpression[528,533] generator
          body: BlockStatement[531,533]
      body[4]: PropertyDefinition[537,566] computed static
        key: ChainExpression[545,549]
          expression: MemberExpression[545,549] optional
            object: Identifier[545,546] name="a"
            property: Identifier[548,549] name="b"
        value: FunctionExpression[551,565] generator
          body: BlockStatement[563,565]
      body[5]: MethodDefinition[570,593] computed static kind="method"
        key: ChainExpression[583,587]
          expression: MemberExpression[583,587] optional
            object: Identifier[583,584] name="a"
            property: Identifier[586,587] name="b"
        value: FunctionExpression[588,593] async
          body: BlockStatement[591,593]
      body[6]: PropertyDefinition[597,631] computed static
        key: ChainExpression[605,609]
          expression: MemberExpression[605,609] optional
            object: Identifier[605,606] name="a"
            property: Identifier[608,609] name="b"
        value: FunctionExpression[611,630] async
          body: BlockStatement[628,630]
      body[7]: MethodDefinition[635,659] computed static kind="method"
        key: ChainExpression[649,653]
          expression: MemberExpression[649,653] optional
            object: Identifier[649,650] name="a"
            property: Identifier[652,653] name="b"
        value: FunctionExpression[654,659] generator async
          body: BlockStatement[657,659]
      body[8]: PropertyDefinition[663,698] computed static
        key: ChainExpression[671,675]
          expression: MemberExpression[671,675] optional
            object: Identifier[671,672] name="a"
            property: Identifier[674,675] name="b"
        value: FunctionExpression[677,697] generator async
          body: BlockStatement[695,697]
```

## prints {"mode":"beautify"}: code

```
const a =
  {
    [a?.b]: 1,
    [a?.b]() {},
    [a?.b]: function() {},
    * [a?.b]() {},
    [a?.b]: function*() {},
    async [a?.b]() {},
    [a?.b]: async function() {},
    async* [a?.b]() {},
    [a?.b]: async function*() {}
  };
class A {
  [a?.b]=1;
  [a?.b]() {}
  [a?.b]=function() {};
  * [a?.b]() {}
  [a?.b]=function*() {};
  async [a?.b]() {}
  [a?.b]=async function() {};
  async* [a?.b]() {}
  [a?.b]=async function*() {};
}
class B {
  static [a?.b]=1;
  static [a?.b]() {}
  static [a?.b]=function() {};
  static * [a?.b]() {}
  static [a?.b]=function*() {};
  static async [a?.b]() {}
  static [a?.b]=async function() {};
  static async* [a?.b]() {}
  static [a?.b]=async function*() {};
}
```

## prints {"mode":"minify"}: code

```
const a={[a?.b]:1,[a?.b](){},[a?.b]:function(){},*[a?.b](){},[a?.b]:function*(){},async[a?.b](){},[a?.b]:async function(){},async*[a?.b](){},[a?.b]:async function*(){}};class A{[a?.b]=1;[a?.b](){}[a?.b]=function(){};*[a?.b](){}[a?.b]=function*(){};async[a?.b](){}[a?.b]=async function(){};async*[a?.b](){}[a?.b]=async function*(){}}class B{static[a?.b]=1;static[a?.b](){}static[a?.b]=function(){};static*[a?.b](){}static[a?.b]=function*(){};static async[a?.b](){}static[a?.b]=async function(){};static async*[a?.b](){}static[a?.b]=async function*(){}}
```

## prints {"mode":"copy"}: code

```
const a = {
  [a?.b]: 1,

  [a?.b]() {},
  [a?.b]:function() {},

  *[a?.b]() {},
  [a?.b]:function*() {},

  async[a?.b]() {},
  [a?.b]:async function() {},

  async*[a?.b]() {},
  [a?.b]:async function*() {},
};

class A {
  [a?.b]= 1;

  [a?.b]() {};
  [a?.b]=function() {};

  *[a?.b]() {};
  [a?.b]=function*() {};

  async[a?.b]() {};
  [a?.b]=async function() {};

  async*[a?.b]() {};
  [a?.b]=async function*() {};
}

class B {
  static [a?.b]= 1;

  static [a?.b]() {};
  static [a?.b]=function() {};

  static *[a?.b]() {};
  static [a?.b]=function*() {};

  static async[a?.b]() {};
  static [a?.b]=async function() {};

  static async*[a?.b]() {};
  static [a?.b]=async function*() {};
}

```
