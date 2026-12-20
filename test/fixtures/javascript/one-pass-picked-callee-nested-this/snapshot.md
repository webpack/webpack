## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="global" ;[16,17] name[18,28] .[28,29] name[29,30] =[31,32] string[33,41|34,40]="global" ;[41,42] name[43,50] .[50,51] name[51,54] ([54,55] {[55,56] name[57,58] :[58,59] function[60,68] ([69,70] )[70,71] {[72,73] return[74,80] function[81,89] ([90,91] )[91,92] {[93,94] return[95,101] typeof[102,108] this[109,113] ;[113,114] }[115,116] ([116,117] )[117,118] ;[118,119] }[120,121] }[122,123] .[123,124] name[124,125] ([125,126] )[126,127] )[127,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] {[142,143] name[144,145] :[145,146] function[147,155] ([156,157] )[157,158] {[159,160] return[161,167] [[168,169] num[169,170] ,[170,171] num[172,173] ][173,174] .[174,175] name[175,178] ([178,179] function[179,187] ([188,189] )[189,190] {[191,192] return[193,199] this[200,204] .[204,205] name[205,206] ;[206,207] }[208,209] ,[209,210] {[211,212] name[213,214] :[214,215] string[216,219|217,218]="K" }[220,221] )[221,222] .[222,223] name[223,227] ([227,228] )[228,229] ;[229,230] }[231,232] }[233,234] .[234,235] name[235,236] ([236,237] )[237,238] )[238,239] ;[239,240] name[241,248] .[248,249] name[249,252] ([252,253] {[253,254] name[255,256] :[256,257] string[258,263|259,262]="own" ,[263,264] name[265,266] :[266,267] function[268,276] ([277,278] )[278,279] {[280,281] return[282,288] ([289,290] ([290,291] )[291,292] =>[293,295] this[296,300] .[300,301] name[301,302] )[302,303] ([303,304] )[304,305] ;[305,306] }[307,308] }[309,310] .[310,311] name[311,312] ([312,313] )[313,314] )[314,315] ;[315,316] name[317,324] .[324,325] name[325,328] ([328,329] {[329,330] name[331,332] :[332,333] string[334,339|335,338]="own" ,[339,340] name[341,342] :[342,343] function[344,352] ([353,354] )[354,355] {[356,357] return[358,364] {[365,366] name[367,368] ([368,369] )[369,370] {[371,372] return[373,379] this[380,384] .[384,385] name[385,386] ;[386,387] }[388,389] ,[389,390] name[391,392] :[392,393] string[394,401|395,400]="inner" }[402,403] .[403,404] name[404,405] ([405,406] )[406,407] ;[407,408] }[409,410] }[411,412] .[412,413] name[413,414] ([414,415] )[415,416] )[416,417] ;[417,418] name[419,426] .[426,427] name[427,430] ([430,431] {[431,432] name[433,434] :[434,435] string[436,441|437,440]="own" ,[441,442] name[443,444] :[444,445] function[446,454] ([455,456] )[456,457] {[458,459] return[460,466] new[467,470] ([471,472] class[472,477] {[478,479] name[480,491] ([491,492] )[492,493] {[494,495] this[496,500] .[500,501] name[501,502] =[503,504] string[505,511|506,510]="made" ;[511,512] }[513,514] }[515,516] )[516,517] ([517,518] )[518,519] .[519,520] name[520,521] +/-[522,523] this[524,528] .[528,529] name[529,530] ;[530,531] }[532,533] }[534,535] .[535,536] name[536,537] ([537,538] )[538,539] )[539,540] ;[540,541] var[542,545] name[546,547] =[548,549] {[550,551] name[553,554] :[554,555] function[556,564] ([565,566] )[566,567] {[568,569] return[572,578] function[579,587] ([588,589] )[589,590] {[591,592] string[596,608|597,607]="use strict" ;[608,609] return[613,619] this[620,624] ;[624,625] }[628,629] ([629,630] )[630,631] ;[631,632] }[634,635] }[636,637] ;[637,638] name[639,646] .[646,647] name[647,650] ([650,651] name[651,652] .[652,653] name[653,654] ([654,655] )[655,656] )[656,657] ;[657,658] end=659
```

## parses: tree

```
Program[0,659] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="a"
      init: Literal[8,16] value="global" raw="\"global\""
  body[1]: ExpressionStatement[18,42]
    expression: AssignmentExpression[18,41] operator="="
      left: MemberExpression[18,30]
        object: Identifier[18,28] name="globalThis"
        property: Identifier[29,30] name="a"
      right: Literal[33,41] value="global" raw="\"global\""
  body[2]: ExpressionStatement[43,129]
    expression: CallExpression[43,128]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments: CallExpression[55,127]
        callee: MemberExpression[55,125]
          object: ObjectExpression[55,123]
            properties: Property[57,121] kind="init"
              key: Identifier[57,58] name="p"
              value: FunctionExpression[60,121]
                body: BlockStatement[72,121]
                  body: ReturnStatement[74,119]
                    argument: CallExpression[81,118]
                      callee: FunctionExpression[81,116]
                        body: BlockStatement[93,116]
                          body: ReturnStatement[95,114]
                            argument: UnaryExpression[102,113] prefix operator="typeof"
                              argument: ThisExpression[109,113]
          property: Identifier[124,125] name="p"
  body[3]: ExpressionStatement[130,240]
    expression: CallExpression[130,239]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,238]
        callee: MemberExpression[142,236]
          object: ObjectExpression[142,234]
            properties: Property[144,232] kind="init"
              key: Identifier[144,145] name="p"
              value: FunctionExpression[147,232]
                body: BlockStatement[159,232]
                  body: ReturnStatement[161,230]
                    argument: CallExpression[168,229]
                      callee: MemberExpression[168,227]
                        object: CallExpression[168,222]
                          callee: MemberExpression[168,178]
                            object: ArrayExpression[168,174]
                              elements[0]: Literal[169,170] value=1 raw="1"
                              elements[1]: Literal[172,173] value=2 raw="2"
                            property: Identifier[175,178] name="map"
                          arguments[0]: FunctionExpression[179,209]
                            body: BlockStatement[191,209]
                              body: ReturnStatement[193,207]
                                argument: MemberExpression[200,206]
                                  object: ThisExpression[200,204]
                                  property: Identifier[205,206] name="k"
                          arguments[1]: ObjectExpression[211,221]
                            properties: Property[213,219] kind="init"
                              key: Identifier[213,214] name="k"
                              value: Literal[216,219] value="K" raw="\"K\""
                        property: Identifier[223,227] name="join"
          property: Identifier[235,236] name="p"
  body[4]: ExpressionStatement[241,316]
    expression: CallExpression[241,315]
      callee: MemberExpression[241,252]
        object: Identifier[241,248] name="console"
        property: Identifier[249,252] name="log"
      arguments: CallExpression[253,314]
        callee: MemberExpression[253,312]
          object: ObjectExpression[253,310]
            properties[0]: Property[255,263] kind="init"
              key: Identifier[255,256] name="a"
              value: Literal[258,263] value="own" raw="\"own\""
            properties[1]: Property[265,308] kind="init"
              key: Identifier[265,266] name="p"
              value: FunctionExpression[268,308]
                body: BlockStatement[280,308]
                  body: ReturnStatement[282,306]
                    argument: CallExpression[289,305]
                      callee: ArrowFunctionExpression[290,302] expression
                        body: MemberExpression[296,302]
                          object: ThisExpression[296,300]
                          property: Identifier[301,302] name="a"
          property: Identifier[311,312] name="p"
  body[5]: ExpressionStatement[317,418]
    expression: CallExpression[317,417]
      callee: MemberExpression[317,328]
        object: Identifier[317,324] name="console"
        property: Identifier[325,328] name="log"
      arguments: CallExpression[329,416]
        callee: MemberExpression[329,414]
          object: ObjectExpression[329,412]
            properties[0]: Property[331,339] kind="init"
              key: Identifier[331,332] name="a"
              value: Literal[334,339] value="own" raw="\"own\""
            properties[1]: Property[341,410] kind="init"
              key: Identifier[341,342] name="p"
              value: FunctionExpression[344,410]
                body: BlockStatement[356,410]
                  body: ReturnStatement[358,408]
                    argument: CallExpression[365,407]
                      callee: MemberExpression[365,405]
                        object: ObjectExpression[365,403]
                          properties[0]: Property[367,389] method kind="init"
                            key: Identifier[367,368] name="m"
                            value: FunctionExpression[368,389]
                              body: BlockStatement[371,389]
                                body: ReturnStatement[373,387]
                                  argument: MemberExpression[380,386]
                                    object: ThisExpression[380,384]
                                    property: Identifier[385,386] name="a"
                          properties[1]: Property[391,401] kind="init"
                            key: Identifier[391,392] name="a"
                            value: Literal[394,401] value="inner" raw="\"inner\""
                        property: Identifier[404,405] name="m"
          property: Identifier[413,414] name="p"
  body[6]: ExpressionStatement[419,541]
    expression: CallExpression[419,540]
      callee: MemberExpression[419,430]
        object: Identifier[419,426] name="console"
        property: Identifier[427,430] name="log"
      arguments: CallExpression[431,539]
        callee: MemberExpression[431,537]
          object: ObjectExpression[431,535]
            properties[0]: Property[433,441] kind="init"
              key: Identifier[433,434] name="a"
              value: Literal[436,441] value="own" raw="\"own\""
            properties[1]: Property[443,533] kind="init"
              key: Identifier[443,444] name="p"
              value: FunctionExpression[446,533]
                body: BlockStatement[458,533]
                  body: ReturnStatement[460,531]
                    argument: BinaryExpression[467,530] operator="+"
                      left: MemberExpression[467,521]
                        object: NewExpression[467,519]
                          callee: ClassExpression[472,516]
                            body: ClassBody[478,516]
                              body: MethodDefinition[480,514] kind="constructor"
                                key: Identifier[480,491] name="constructor"
                                value: FunctionExpression[491,514]
                                  body: BlockStatement[494,514]
                                    body: ExpressionStatement[496,512]
                                      expression: AssignmentExpression[496,511] operator="="
                                        left: MemberExpression[496,502]
                                          object: ThisExpression[496,500]
                                          property: Identifier[501,502] name="a"
                                        right: Literal[505,511] value="made" raw="\"made\""
                        property: Identifier[520,521] name="a"
                      right: MemberExpression[524,530]
                        object: ThisExpression[524,528]
                        property: Identifier[529,530] name="a"
          property: Identifier[536,537] name="p"
  body[7]: VariableDeclaration[542,638] kind="var"
    declarations: VariableDeclarator[546,637]
      id: Identifier[546,547] name="o"
      init: ObjectExpression[550,637]
        properties: Property[553,635] kind="init"
          key: Identifier[553,554] name="p"
          value: FunctionExpression[556,635]
            body: BlockStatement[568,635]
              body: ReturnStatement[572,632]
                argument: CallExpression[579,631]
                  callee: FunctionExpression[579,629]
                    body: BlockStatement[591,629]
                      body[0]: ExpressionStatement[596,609] directive="use strict"
                        expression: Literal[596,608] value="use strict" raw="\"use strict\""
                      body[1]: ReturnStatement[613,625]
                        argument: ThisExpression[620,624]
  body[8]: ExpressionStatement[639,658]
    expression: CallExpression[639,657]
      callee: MemberExpression[639,650]
        object: Identifier[639,646] name="console"
        property: Identifier[647,650] name="log"
      arguments: CallExpression[651,656]
        callee: MemberExpression[651,654]
          object: Identifier[651,652] name="o"
          property: Identifier[653,654] name="p"
```

## prints {"mode":"beautify"}: code

```
var a = "global";
globalThis.a = "global";
console.log(
  {
    p: function () {
      return function () {
        return typeof this;
      }();
    },
  }.p()
);
console.log(
  {
    p: function () {
      return [1, 2].map(
        function () {
          return this.k;
        },
        { k: "K" }
      )
        .join();
    },
  }.p()
);
console.log(
  {
    a: "own",
    p: function () {
      return (() => this.a)();
    },
  }.p()
);
console.log(
  {
    a: "own",
    p: function () {
      return {
        m() {
          return this.a;
        },
        a: "inner",
      }.m();
    },
  }.p()
);
console.log(
  {
    a: "own",
    p: function () {
      return (
          new class {
            constructor() {
              this.a = "made";
            }
          }()
        ).a +
        this.a;
    },
  }.p()
);
var o = {
  p: function () {
    return function () {
      "use strict";
      return this;
    }();
  },
};
console.log(o.p());
```

## prints {"mode":"minify"}: code

```
var a="global";globalThis.a="global";console.log({p:function(){return function(){return typeof this}()}}.p());console.log({p:function(){return[1,2].map(function(){return this.k},{k:"K"}).join()}}.p());console.log({a:"own",p:function(){return(()=>this.a)()}}.p());console.log({a:"own",p:function(){return{m(){return this.a},a:"inner"}.m()}}.p());console.log({a:"own",p:function(){return(new class{constructor(){this.a="made"}}).a+this.a}}.p());var o={p:function(){return function(){"use strict";return this}()}};console.log(o.p());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a="global";globalThis.a="global",console.log(function(){return typeof this}()),console.log([1,2].map(function(){return this.k},{k:"K"}).join()),console.log({a:"own",p:function(){return this.a}}.p()),console.log({m(){return this.a},a:"inner"}.m()),console.log({a:"own",p:function(){return(new class{constructor(){this.a="made"}}).a+this.a}}.p()),console.log(function(){"use strict";return this}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a="global";globalThis.a="global",console.log(function(){return typeof this}()),console.log([1,2].map(function(){return this.k},{k:"K"}).join()),console.log({a:"own",p:function(){return this.a}}.p()),console.log({m(){return this.a},a:"inner"}.m()),console.log({a:"own",p:function(){return(new class{constructor(){this.a="made"}}).a+this.a}}.p());var o={p:function(){return function(){"use strict";return this}()}};console.log(o.p());
```

## prints {"mode":"copy"}: code

```
var a = "global";
globalThis.a = "global";
console.log({ p: function () { return function () { return typeof this; }(); } }.p());
console.log({ p: function () { return [1, 2].map(function () { return this.k; }, { k: "K" }).join(); } }.p());
console.log({ a: "own", p: function () { return (() => this.a)(); } }.p());
console.log({ a: "own", p: function () { return { m() { return this.a; }, a: "inner" }.m(); } }.p());
console.log({ a: "own", p: function () { return new (class { constructor() { this.a = "made"; } })().a + this.a; } }.p());
var o = {
	p: function () {
		return function () {
			"use strict";
			return this;
		}();
	}
};
console.log(o.p());

```
