## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] name[14,15] ([15,16] )[16,17] {[18,19] return[20,26] num[27,29] ;[29,30] }[31,32] }[33,34] .[34,35] name[35,36] ([36,37] )[37,38] )[38,39] ;[39,40] name[41,48] .[48,49] name[49,52] ([52,53] {[53,54] name[55,56] ([56,57] name[57,58] )[58,59] {[60,61] return[62,68] name[69,70] *[71,72] num[73,74] ;[74,75] }[76,77] ,[77,78] name[79,80] :[80,81] num[82,83] }[84,85] .[85,86] name[86,87] ([87,88] num[88,89] )[89,90] )[90,91] ;[91,92] var[93,96] name[97,98] =[99,100] {[101,102] name[103,104] ([104,105] )[105,106] {[107,108] name[109,116] .[116,117] name[117,120] ([120,121] string[121,127|122,126]="side" )[127,128] ;[128,129] return[130,136] string[137,145|138,144]="effect" ;[145,146] }[147,148] }[149,150] .[150,151] name[151,152] ([152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[168,169] )[169,170] ;[170,171] ([172,173] {[173,174] name[175,178] ([178,179] )[179,180] {[181,182] name[183,190] .[190,191] name[191,194] ([194,195] string[195,207|196,206]="statements" )[207,208] ;[208,209] }[210,211] }[212,213] )[213,214] .[214,215] name[215,218] ([218,219] )[219,220] ;[220,221] var[222,225] name[226,231] =[232,233] {[234,235] name[236,241] ([241,242] name[242,243] )[243,244] {[245,246] return[247,253] name[254,255] +/-[256,257] name[258,259] ;[259,260] }[261,262] }[263,264] ;[264,265] name[266,273] .[273,274] name[274,277] ([277,278] name[278,283] .[283,284] name[284,289] ([289,290] num[290,291] )[291,292] )[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] {[307,308] name[309,310] ([310,311] )[311,312] {[313,314] return[315,321] typeof[322,328] this[329,333] ;[333,334] }[335,336] }[337,338] .[338,339] name[339,340] ([340,341] )[341,342] )[342,343] ;[343,344] name[345,352] .[352,353] name[353,356] ([356,357] {[357,358] name[359,360] ([360,361] )[361,362] {[363,364] return[365,371] name[372,381] .[381,382] name[382,388] ;[388,389] }[390,391] }[392,393] .[393,394] name[394,395] ([395,396] num[396,397] ,[397,398] num[399,400] )[400,401] )[401,402] ;[402,403] var[404,407] name[408,412] =[413,414] {[415,416] name[417,418] :[418,419] string[420,426|421,425]="base" }[427,428] ;[428,429] var[430,433] name[434,439] =[440,441] {[442,443] name[444,453] :[453,454] name[455,459] ,[459,460] name[461,462] ([462,463] )[463,464] {[465,466] return[467,473] super[474,479] .[479,480] name[480,481] ;[481,482] }[483,484] }[485,486] ;[486,487] name[488,495] .[495,496] name[496,499] ([499,500] name[500,505] .[505,506] name[506,507] ([507,508] )[508,509] )[509,510] ;[510,511] var[512,515] name[516,520] =[521,522] {[523,524] name[525,526] ([526,527] )[527,528] {[529,530] return[531,537] num[538,539] ;[539,540] }[541,542] }[543,544] ;[544,545] name[546,553] .[553,554] name[554,557] ([557,558] name[558,562] .[562,563] name[563,564] ([564,565] )[565,566] ,[566,567] name[568,572] .[572,573] name[573,574] ([574,575] )[575,576] )[576,577] ;[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: ExpressionStatement[0,40]
    expression: CallExpression[0,39]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,38]
        callee: MemberExpression[12,36]
          object: ObjectExpression[12,34]
            properties: Property[14,32] method kind="init"
              key: Identifier[14,15] name="p"
              value: FunctionExpression[15,32]
                body: BlockStatement[18,32]
                  body: ReturnStatement[20,30]
                    argument: Literal[27,29] value=42 raw="42"
          property: Identifier[35,36] name="p"
  body[1]: ExpressionStatement[41,92]
    expression: CallExpression[41,91]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments: CallExpression[53,90]
        callee: MemberExpression[53,87]
          object: ObjectExpression[53,85]
            properties[0]: Property[55,77] method kind="init"
              key: Identifier[55,56] name="a"
              value: FunctionExpression[56,77]
                params: Identifier[57,58] name="x"
                body: BlockStatement[60,77]
                  body: ReturnStatement[62,75]
                    argument: BinaryExpression[69,74] operator="*"
                      left: Identifier[69,70] name="x"
                      right: Literal[73,74] value=2 raw="2"
            properties[1]: Property[79,83] kind="init"
              key: Identifier[79,80] name="b"
              value: Literal[82,83] value=1 raw="1"
          property: Identifier[86,87] name="a"
        arguments: Literal[88,89] value=3 raw="3"
  body[2]: VariableDeclaration[93,155] kind="var"
    declarations: VariableDeclarator[97,154]
      id: Identifier[97,98] name="x"
      init: CallExpression[101,154]
        callee: MemberExpression[101,152]
          object: ObjectExpression[101,150]
            properties: Property[103,148] method kind="init"
              key: Identifier[103,104] name="a"
              value: FunctionExpression[104,148]
                body: BlockStatement[107,148]
                  body[0]: ExpressionStatement[109,129]
                    expression: CallExpression[109,128]
                      callee: MemberExpression[109,120]
                        object: Identifier[109,116] name="console"
                        property: Identifier[117,120] name="log"
                      arguments: Literal[121,127] value="side" raw="\"side\""
                  body[1]: ReturnStatement[130,146]
                    argument: Literal[137,145] value="effect" raw="\"effect\""
          property: Identifier[151,152] name="a"
  body[3]: ExpressionStatement[156,171]
    expression: CallExpression[156,170]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments: Identifier[168,169] name="x"
  body[4]: ExpressionStatement[172,221]
    expression: CallExpression[172,220]
      callee: MemberExpression[172,218]
        object: ObjectExpression[173,213]
          properties: Property[175,211] method kind="init"
            key: Identifier[175,178] name="run"
            value: FunctionExpression[178,211]
              body: BlockStatement[181,211]
                body: ExpressionStatement[183,209]
                  expression: CallExpression[183,208]
                    callee: MemberExpression[183,194]
                      object: Identifier[183,190] name="console"
                      property: Identifier[191,194] name="log"
                    arguments: Literal[195,207] value="statements" raw="\"statements\""
        property: Identifier[215,218] name="run"
  body[5]: VariableDeclaration[222,265] kind="var"
    declarations: VariableDeclarator[226,264]
      id: Identifier[226,231] name="moved"
      init: ObjectExpression[234,264]
        properties: Property[236,262] method kind="init"
          key: Identifier[236,241] name="twice"
          value: FunctionExpression[241,262]
            params: Identifier[242,243] name="n"
            body: BlockStatement[245,262]
              body: ReturnStatement[247,260]
                argument: BinaryExpression[254,259] operator="+"
                  left: Identifier[254,255] name="n"
                  right: Identifier[258,259] name="n"
  body[6]: ExpressionStatement[266,294]
    expression: CallExpression[266,293]
      callee: MemberExpression[266,277]
        object: Identifier[266,273] name="console"
        property: Identifier[274,277] name="log"
      arguments: CallExpression[278,292]
        callee: MemberExpression[278,289]
          object: Identifier[278,283] name="moved"
          property: Identifier[284,289] name="twice"
        arguments: Literal[290,291] value=4 raw="4"
  body[7]: ExpressionStatement[295,344]
    expression: CallExpression[295,343]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments: CallExpression[307,342]
        callee: MemberExpression[307,340]
          object: ObjectExpression[307,338]
            properties: Property[309,336] method kind="init"
              key: Identifier[309,310] name="a"
              value: FunctionExpression[310,336]
                body: BlockStatement[313,336]
                  body: ReturnStatement[315,334]
                    argument: UnaryExpression[322,333] prefix operator="typeof"
                      argument: ThisExpression[329,333]
          property: Identifier[339,340] name="a"
  body[8]: ExpressionStatement[345,403]
    expression: CallExpression[345,402]
      callee: MemberExpression[345,356]
        object: Identifier[345,352] name="console"
        property: Identifier[353,356] name="log"
      arguments: CallExpression[357,401]
        callee: MemberExpression[357,395]
          object: ObjectExpression[357,393]
            properties: Property[359,391] method kind="init"
              key: Identifier[359,360] name="a"
              value: FunctionExpression[360,391]
                body: BlockStatement[363,391]
                  body: ReturnStatement[365,389]
                    argument: MemberExpression[372,388]
                      object: Identifier[372,381] name="arguments"
                      property: Identifier[382,388] name="length"
          property: Identifier[394,395] name="a"
        arguments[0]: Literal[396,397] value=1 raw="1"
        arguments[1]: Literal[399,400] value=2 raw="2"
  body[9]: VariableDeclaration[404,429] kind="var"
    declarations: VariableDeclarator[408,428]
      id: Identifier[408,412] name="base"
      init: ObjectExpression[415,428]
        properties: Property[417,426] kind="init"
          key: Identifier[417,418] name="x"
          value: Literal[420,426] value="base" raw="\"base\""
  body[10]: VariableDeclaration[430,487] kind="var"
    declarations: VariableDeclarator[434,486]
      id: Identifier[434,439] name="child"
      init: ObjectExpression[442,486]
        properties[0]: Property[444,459] kind="init"
          key: Identifier[444,453] name="__proto__"
          value: Identifier[455,459] name="base"
        properties[1]: Property[461,484] method kind="init"
          key: Identifier[461,462] name="a"
          value: FunctionExpression[462,484]
            body: BlockStatement[465,484]
              body: ReturnStatement[467,482]
                argument: MemberExpression[474,481]
                  object: Super[474,479]
                  property: Identifier[480,481] name="x"
  body[11]: ExpressionStatement[488,511]
    expression: CallExpression[488,510]
      callee: MemberExpression[488,499]
        object: Identifier[488,495] name="console"
        property: Identifier[496,499] name="log"
      arguments: CallExpression[500,509]
        callee: MemberExpression[500,507]
          object: Identifier[500,505] name="child"
          property: Identifier[506,507] name="a"
  body[12]: VariableDeclaration[512,545] kind="var"
    declarations: VariableDeclarator[516,544]
      id: Identifier[516,520] name="kept"
      init: ObjectExpression[523,544]
        properties: Property[525,542] method kind="init"
          key: Identifier[525,526] name="a"
          value: FunctionExpression[526,542]
            body: BlockStatement[529,542]
              body: ReturnStatement[531,540]
                argument: Literal[538,539] value=1 raw="1"
  body[13]: ExpressionStatement[546,578]
    expression: CallExpression[546,577]
      callee: MemberExpression[546,557]
        object: Identifier[546,553] name="console"
        property: Identifier[554,557] name="log"
      arguments[0]: CallExpression[558,566]
        callee: MemberExpression[558,564]
          object: Identifier[558,562] name="kept"
          property: Identifier[563,564] name="a"
      arguments[1]: CallExpression[568,576]
        callee: MemberExpression[568,574]
          object: Identifier[568,572] name="kept"
          property: Identifier[573,574] name="a"
```

## prints {"mode":"beautify"}: code

```
console.log(
  {
    p() {
      return 42;
    }
  }.p()
);
console.log(
  {
    a(x) {
      return x * 2;
    },
    b: 1
  }.a(3)
);
var x =
  {
    a() {
      console.log("side");
      return "effect";
    }
  }.a();
console.log(x);
(
  {
    run() {
      console.log("statements");
    }
  }
).run();
var moved =
  {
    twice(n) {
      return n + n;
    }
  };
console.log(moved.twice(4));
console.log(
  {
    a() {
      return typeof this;
    }
  }.a()
);
console.log(
  {
    a() {
      return arguments.length;
    }
  }.a(1, 2)
);
var base = { x: "base" };
var child =
  {
    __proto__: base,
    a() {
      return super.x;
    }
  };
console.log(child.a());
var kept =
  {
    a() {
      return 1;
    }
  };
console.log(kept.a(), kept.a());
```

## prints {"mode":"minify"}: code

```
console.log({p(){return 42}}.p());console.log({a(x){return x*2},b:1}.a(3));var x={a(){console.log("side");return"effect"}}.a();console.log(x);({run(){console.log("statements")}}).run();var moved={twice(n){return n+n}};console.log(moved.twice(4));console.log({a(){return typeof this}}.a());console.log({a(){return arguments.length}}.a(1,2));var base={x:"base"};var child={__proto__:base,a(){return super.x}};console.log(child.a());var kept={a(){return 1}};console.log(kept.a(),kept.a());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(42),console.log(6);var x=(console.log("side"),"effect");console.log(x),console.log("statements"),console.log(8),console.log({a(){return typeof this}}.a()),console.log({a(){return arguments.length}}.a(1,2)),console.log({__proto__:{x:"base"},a(){return super.x}}.a());var kept={a:()=>1};console.log(kept.a(),kept.a());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(42),console.log(6);var x=(console.log("side"),"effect");console.log(x),console.log("statements");var moved={twice:n=>n+n};console.log(moved.twice(4)),console.log({a(){return typeof this}}.a()),console.log({a(){return arguments.length}}.a(1,2));var base={x:"base"},child={__proto__:base,a(){return super.x}};console.log(child.a());var kept={a:()=>1};console.log(kept.a(),kept.a());
```

## prints {"mode":"copy"}: code

```
console.log({ p() { return 42; } }.p());
console.log({ a(x) { return x * 2; }, b: 1 }.a(3));
var x = { a() { console.log("side"); return "effect"; } }.a();
console.log(x);
({ run() { console.log("statements"); } }).run();
var moved = { twice(n) { return n + n; } };
console.log(moved.twice(4));
console.log({ a() { return typeof this; } }.a());
console.log({ a() { return arguments.length; } }.a(1, 2));
var base = { x: "base" };
var child = { __proto__: base, a() { return super.x; } };
console.log(child.a());
var kept = { a() { return 1; } };
console.log(kept.a(), kept.a());

```
