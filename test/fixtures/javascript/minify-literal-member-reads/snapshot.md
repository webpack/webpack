## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,19] .[19,20] name[20,23] ;[23,24] const[25,30] name[31,35] =[36,37] ([38,39] name[39,44] )[44,45] =>[46,48] ([49,50] name[50,53] ([53,54] string[54,60|55,59]="made" )[60,61] ,[61,62] name[63,68] )[68,69] ;[69,70] name[71,74] ([74,75] {[75,76] name[77,86] :[86,87] null[88,92] ,[92,93] name[94,95] :[95,96] num[97,98] }[99,100] .[100,101] name[101,102] ,[102,103] {[104,105] name[106,115] :[115,116] name[117,121] ([121,122] null[122,126] )[126,127] ,[127,128] name[129,130] :[130,131] num[132,133] }[134,135] .[135,136] name[136,137] ,[137,138] {[139,140] string[141,152|142,151]="__proto__" :[152,153] {[154,155] name[156,157] :[157,158] num[159,160] }[161,162] ,[162,163] name[164,165] :[165,166] num[167,168] }[169,170] .[170,171] name[171,172] )[172,173] ;[173,174] name[175,178] ([178,179] {[179,180] [[181,182] string[182,193|183,192]="__proto__" ][193,194] :[194,195] num[196,197] ,[197,198] name[199,200] :[200,201] num[202,203] }[204,205] .[205,206] name[206,207] ,[207,208] {[209,210] name[211,212] :[212,213] num[214,215] ,[215,216] name[217,226] ([226,227] )[227,228] {[229,230] }[230,231] }[232,233] .[233,234] name[234,235] ,[235,236] {[237,238] name[239,242] name[243,252] ([252,253] )[253,254] {[255,256] return[257,263] num[264,265] ;[265,266] }[267,268] ,[268,269] name[270,271] :[271,272] num[273,274] }[275,276] .[276,277] name[277,278] )[278,279] ;[279,280] name[281,284] ([284,285] {[285,286] name[287,290] name[291,292] ([292,293] )[293,294] {[295,296] return[297,303] num[304,305] ;[305,306] }[307,308] ,[308,309] name[310,313] name[314,315] ([315,316] name[316,317] )[317,318] {[319,320] }[320,321] ,[321,322] name[323,324] :[324,325] num[326,327] }[328,329] .[329,330] name[330,331] ,[331,332] {[333,334] name[335,336] :[336,337] num[338,339] ,[339,340] name[341,344] name[345,346] ([346,347] )[347,348] {[349,350] return[351,357] num[358,359] ;[359,360] }[361,362] }[363,364] .[364,365] name[365,366] ,[366,367] {[368,369] name[370,371] :[371,372] num[373,374] ,[374,375] name[376,379] name[380,381] ([381,382] name[382,383] )[383,384] {[385,386] }[386,387] }[388,389] .[389,390] name[390,391] )[391,392] ;[392,393] name[394,397] ([397,398] {[398,399] name[400,401] :[401,402] num[403,404] ,[404,405] name[406,409] name[410,411] ([411,412] )[412,413] {[414,415] return[416,422] num[423,424] ;[424,425] }[426,427] ,[427,428] name[429,430] :[430,431] num[432,433] }[434,435] .[435,436] name[436,437] ,[437,438] {[439,440] name[441,444] [[445,446] name[446,450] ([450,451] string[451,454|452,453]="k" )[454,455] ][455,456] ([456,457] )[457,458] {[459,460] return[461,467] num[468,469] ;[469,470] }[471,472] ,[472,473] name[474,475] :[475,476] num[477,478] }[479,480] .[480,481] name[481,482] ,[482,483] {[484,485] name[486,495] :[495,496] null[497,501] ,[501,502] name[503,504] ([504,505] )[505,506] {[507,508] return[509,515] this[516,520] .[520,521] name[521,522] ;[522,523] }[524,525] }[526,527] .[527,528] name[528,529] ([529,530] )[530,531] )[531,532] ;[532,533] end=534
```

## parses: tree

```
Program[0,534] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,9] name="log"
      init: MemberExpression[12,23]
        object: Identifier[12,19] name="console"
        property: Identifier[20,23] name="log"
  body[1]: VariableDeclaration[25,70] kind="const"
    declarations: VariableDeclarator[31,69]
      id: Identifier[31,35] name="made"
      init: ArrowFunctionExpression[38,69] expression
        params: Identifier[39,44] name="value"
        body: SequenceExpression[50,68]
          expressions[0]: CallExpression[50,61]
            callee: Identifier[50,53] name="log"
            arguments: Literal[54,60] value="made" raw="\"made\""
          expressions[1]: Identifier[63,68] name="value"
  body[2]: ExpressionStatement[71,174]
    expression: CallExpression[71,173]
      callee: Identifier[71,74] name="log"
      arguments[0]: MemberExpression[75,102]
        object: ObjectExpression[75,100]
          properties[0]: Property[77,92] kind="init"
            key: Identifier[77,86] name="__proto__"
            value: Literal[88,92] raw="null"
          properties[1]: Property[94,98] kind="init"
            key: Identifier[94,95] name="y"
            value: Literal[97,98] value=1 raw="1"
        property: Identifier[101,102] name="y"
      arguments[1]: MemberExpression[104,137]
        object: ObjectExpression[104,135]
          properties[0]: Property[106,127] kind="init"
            key: Identifier[106,115] name="__proto__"
            value: CallExpression[117,127]
              callee: Identifier[117,121] name="made"
              arguments: Literal[122,126] raw="null"
          properties[1]: Property[129,133] kind="init"
            key: Identifier[129,130] name="y"
            value: Literal[132,133] value=1 raw="1"
        property: Identifier[136,137] name="y"
      arguments[2]: MemberExpression[139,172]
        object: ObjectExpression[139,170]
          properties[0]: Property[141,162] kind="init"
            key: Literal[141,152] value="__proto__" raw="\"__proto__\""
            value: ObjectExpression[154,162]
              properties: Property[156,160] kind="init"
                key: Identifier[156,157] name="z"
                value: Literal[159,160] value=2 raw="2"
          properties[1]: Property[164,168] kind="init"
            key: Identifier[164,165] name="y"
            value: Literal[167,168] value=1 raw="1"
        property: Identifier[171,172] name="z"
  body[3]: ExpressionStatement[175,280]
    expression: CallExpression[175,279]
      callee: Identifier[175,178] name="log"
      arguments[0]: MemberExpression[179,207]
        object: ObjectExpression[179,205]
          properties[0]: Property[181,197] computed kind="init"
            key: Literal[182,193] value="__proto__" raw="\"__proto__\""
            value: Literal[196,197] value=5 raw="5"
          properties[1]: Property[199,203] kind="init"
            key: Identifier[199,200] name="y"
            value: Literal[202,203] value=1 raw="1"
        property: Identifier[206,207] name="y"
      arguments[1]: MemberExpression[209,235]
        object: ObjectExpression[209,233]
          properties[0]: Property[211,215] kind="init"
            key: Identifier[211,212] name="y"
            value: Literal[214,215] value=1 raw="1"
          properties[1]: Property[217,231] method kind="init"
            key: Identifier[217,226] name="__proto__"
            value: FunctionExpression[226,231]
              body: BlockStatement[229,231]
        property: Identifier[234,235] name="y"
      arguments[2]: MemberExpression[237,278]
        object: ObjectExpression[237,276]
          properties[0]: Property[239,268] kind="get"
            key: Identifier[243,252] name="__proto__"
            value: FunctionExpression[252,268]
              body: BlockStatement[255,268]
                body: ReturnStatement[257,266]
                  argument: Literal[264,265] value=5 raw="5"
          properties[1]: Property[270,274] kind="init"
            key: Identifier[270,271] name="y"
            value: Literal[273,274] value=1 raw="1"
        property: Identifier[277,278] name="y"
  body[4]: ExpressionStatement[281,393]
    expression: CallExpression[281,392]
      callee: Identifier[281,284] name="log"
      arguments[0]: MemberExpression[285,331]
        object: ObjectExpression[285,329]
          properties[0]: Property[287,308] kind="get"
            key: Identifier[291,292] name="a"
            value: FunctionExpression[292,308]
              body: BlockStatement[295,308]
                body: ReturnStatement[297,306]
                  argument: Literal[304,305] value=1 raw="1"
          properties[1]: Property[310,321] kind="set"
            key: Identifier[314,315] name="a"
            value: FunctionExpression[315,321]
              params: Identifier[316,317] name="v"
              body: BlockStatement[319,321]
          properties[2]: Property[323,327] kind="init"
            key: Identifier[323,324] name="a"
            value: Literal[326,327] value=2 raw="2"
        property: Identifier[330,331] name="a"
      arguments[1]: MemberExpression[333,366]
        object: ObjectExpression[333,364]
          properties[0]: Property[335,339] kind="init"
            key: Identifier[335,336] name="a"
            value: Literal[338,339] value=2 raw="2"
          properties[1]: Property[341,362] kind="get"
            key: Identifier[345,346] name="a"
            value: FunctionExpression[346,362]
              body: BlockStatement[349,362]
                body: ReturnStatement[351,360]
                  argument: Literal[358,359] value=1 raw="1"
        property: Identifier[365,366] name="a"
      arguments[2]: MemberExpression[368,391]
        object: ObjectExpression[368,389]
          properties[0]: Property[370,374] kind="init"
            key: Identifier[370,371] name="a"
            value: Literal[373,374] value=2 raw="2"
          properties[1]: Property[376,387] kind="set"
            key: Identifier[380,381] name="a"
            value: FunctionExpression[381,387]
              params: Identifier[382,383] name="v"
              body: BlockStatement[385,387]
        property: Identifier[390,391] name="a"
  body[5]: ExpressionStatement[394,533]
    expression: CallExpression[394,532]
      callee: Identifier[394,397] name="log"
      arguments[0]: MemberExpression[398,437]
        object: ObjectExpression[398,435]
          properties[0]: Property[400,404] kind="init"
            key: Identifier[400,401] name="a"
            value: Literal[403,404] value=2 raw="2"
          properties[1]: Property[406,427] kind="get"
            key: Identifier[410,411] name="a"
            value: FunctionExpression[411,427]
              body: BlockStatement[414,427]
                body: ReturnStatement[416,425]
                  argument: Literal[423,424] value=1 raw="1"
          properties[2]: Property[429,433] kind="init"
            key: Identifier[429,430] name="a"
            value: Literal[432,433] value=3 raw="3"
        property: Identifier[436,437] name="a"
      arguments[1]: MemberExpression[439,482]
        object: ObjectExpression[439,480]
          properties[0]: Property[441,472] computed kind="get"
            key: CallExpression[446,455]
              callee: Identifier[446,450] name="made"
              arguments: Literal[451,454] value="k" raw="\"k\""
            value: FunctionExpression[456,472]
              body: BlockStatement[459,472]
                body: ReturnStatement[461,470]
                  argument: Literal[468,469] value=1 raw="1"
          properties[1]: Property[474,478] kind="init"
            key: Identifier[474,475] name="y"
            value: Literal[477,478] value=1 raw="1"
        property: Identifier[481,482] name="y"
      arguments[2]: CallExpression[484,531]
        callee: MemberExpression[484,529]
          object: ObjectExpression[484,527]
            properties[0]: Property[486,501] kind="init"
              key: Identifier[486,495] name="__proto__"
              value: Literal[497,501] raw="null"
            properties[1]: Property[503,525] method kind="init"
              key: Identifier[503,504] name="y"
              value: FunctionExpression[504,525]
                body: BlockStatement[507,525]
                  body: ReturnStatement[509,523]
                    argument: MemberExpression[516,522]
                      object: ThisExpression[516,520]
                      property: Identifier[521,522] name="q"
          property: Identifier[528,529] name="y"
```

## prints {"mode":"beautify"}: code

```
const log = console.log;
const made = (value) => (log("made"), value);
log(
  { __proto__: null, y: 1 }.y,
  { __proto__: made(null), y: 1 }.y,
  { __proto__: { z: 2 }, y: 1 }.z
);
log(
  { ["__proto__"]: 5, y: 1 }.y,
  { y: 1, __proto__() {} }.y,
  {
    get __proto__() {
      return 5;
    },
    y: 1,
  }.y
);
log(
  {
    get a() {
      return 1;
    },
    set a(v) {},
    a: 2,
  }.a,
  {
    a: 2,
    get a() {
      return 1;
    },
  }.a,
  { a: 2, set a(v) {} }.a
);
log(
  {
    a: 2,
    get a() {
      return 1;
    },
    a: 3,
  }.a,
  {
    get [made("k")]() {
      return 1;
    },
    y: 1,
  }.y,
  {
    __proto__: null,
    y() {
      return this.q;
    },
  }.y()
);
```

## prints {"mode":"minify"}: code

```
const log=console.log;const made=value=>(log("made"),value);log({__proto__:null,y:1}.y,{__proto__:made(null),y:1}.y,{__proto__:{z:2},y:1}.z);log({["__proto__"]:5,y:1}.y,{y:1,__proto__(){}}.y,{get __proto__(){return 5},y:1}.y);log({get a(){return 1},set a(v){},a:2}.a,{a:2,get a(){return 1}}.a,{a:2,set a(v){}}.a);log({a:2,get a(){return 1},a:3}.a,{get[made("k")](){return 1},y:1}.y,{__proto__:null,y(){return this.q}}.y());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
const log=console.log,made=value=>(log("made"),value);log(1,{__proto__:made(null),y:1}.y,{__proto__:{z:2},y:1}.z),log(1,{y:1,__proto__(){}}.y,{get __proto__(){return 5},y:1}.y),log(2,{a:2,get a(){return 1}}.a,{a:2,set a(v){}}.a),log(3,{get[made("k")](){return 1},y:1}.y,{__proto__:null,y(){return this.q}}.y());
```

## prints {"mode":"copy"}: code

```
const log = console.log;
const made = (value) => (log("made"), value);
log({ __proto__: null, y: 1 }.y, { __proto__: made(null), y: 1 }.y, { "__proto__": { z: 2 }, y: 1 }.z);
log({ ["__proto__"]: 5, y: 1 }.y, { y: 1, __proto__() {} }.y, { get __proto__() { return 5; }, y: 1 }.y);
log({ get a() { return 1; }, set a(v) {}, a: 2 }.a, { a: 2, get a() { return 1; } }.a, { a: 2, set a(v) {} }.a);
log({ a: 2, get a() { return 1; }, a: 3 }.a, { get [made("k")]() { return 1; }, y: 1 }.y, { __proto__: null, y() { return this.q; } }.y());

```
