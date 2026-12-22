## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,26] =[27,28] this[29,33] ;[33,34] if[36,38] ([39,40] name[40,44] .[44,45] name[45,50] ++/--[50,52] )[52,53] name[54,58] .[58,59] name[59,62] ([62,63] )[63,64] ;[64,65] else[67,71] name[72,76] .[76,77] name[77,80] ([80,81] )[81,82] ;[82,83] }[84,85] function[86,94] name[95,101] ([101,102] )[102,103] {[104,105] var[107,110] name[111,115] =[116,117] this[118,122] ;[122,123] return[125,131] [[132,133] num[133,134] ,[134,135] num[136,137] ][137,138] .[138,139] name[139,142] ([142,143] function[143,151] ([152,153] )[153,154] {[155,156] return[159,165] name[166,170] .[170,171] name[171,175] ;[175,176] }[178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,200] ([200,201] )[201,202] {[203,204] var[206,209] name[210,214] =[215,216] this[217,221] ;[221,222] return[224,230] [[231,232] num[232,233] ,[233,234] num[235,236] ][236,237] .[237,238] name[238,241] ([241,242] ([242,243] name[243,244] )[244,245] =>[246,248] name[249,253] .[253,254] name[254,258] +/-[259,260] name[261,262] )[262,263] ;[263,264] }[265,266] function[267,275] name[276,285] ([285,286] )[286,287] {[288,289] var[291,294] name[295,299] =[300,301] this[302,306] ;[306,307] return[309,315] {[316,317] name[318,322] :[322,323] name[324,328] ,[328,329] name[330,335] :[335,336] {[337,338] name[339,343] }[344,345] }[346,347] ;[347,348] }[349,350] function[351,359] name[360,367] ([367,368] )[368,369] {[370,371] var[373,376] name[377,381] =[382,383] this[384,388] ;[388,389] return[391,397] [[398,399] delete[399,405] name[406,410] ,[410,411] name[412,416] .[416,417] name[417,421] ][421,422] ;[422,423] }[424,425] function[426,434] name[435,441] ([441,442] )[442,443] {[444,445] return[447,453] ([454,455] function[455,463] ([464,465] )[465,466] {[467,468] var[471,474] name[475,479] =[480,481] this[482,486] ;[486,487] return[490,496] name[497,501] ;[501,502] }[504,505] )[505,506] ([506,507] )[507,508] ;[508,509] }[510,511] var[512,515] name[516,517] =[518,519] {[520,521] name[523,528] :[528,529] num[530,531] ,[531,532] name[534,538] :[538,539] num[540,542] ,[542,543] name[545,548] :[548,549] function[550,558] ([559,560] )[560,561] {[562,563] name[566,573] .[573,574] name[574,577] ([577,578] string[578,583|579,582]="foo" )[583,584] ;[584,585] }[587,588] ,[588,589] name[591,594] :[594,595] function[596,604] ([605,606] )[606,607] {[608,609] name[612,619] .[619,620] name[620,623] ([623,624] string[624,629|625,628]="bar" )[629,630] ;[630,631] }[633,634] }[635,636] ;[636,637] name[638,641] .[641,642] name[642,646] ([646,647] name[647,648] )[648,649] ;[649,650] name[651,654] .[654,655] name[655,659] ([659,660] name[660,661] )[661,662] ;[662,663] name[664,671] .[671,672] name[672,675] ([675,676] name[676,682] .[682,683] name[683,687] ([687,688] name[688,689] )[689,690] ,[690,691] name[692,699] .[699,700] name[700,704] ([704,705] name[705,706] )[706,707] )[707,708] ;[708,709] name[710,717] .[717,718] name[718,721] ([721,722] name[722,731] .[731,732] name[732,736] ([736,737] name[737,738] )[738,739] .[739,740] name[740,745] .[745,746] name[746,750] ==/!=/===/!==[751,754] name[755,756] ,[756,757] name[758,765] .[765,766] name[766,770] ([770,771] name[771,772] )[772,773] )[773,774] ;[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,794] .[794,795] name[795,799] ([799,800] name[800,801] )[801,802] ==/!=/===/!==[803,806] name[807,808] )[808,809] ;[809,810] end=811
```

## parses: tree

```
Program[0,811] sourceType="script"
  body[0]: FunctionDeclaration[0,85]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,85]
      body[0]: VariableDeclaration[18,34] kind="var"
        declarations: VariableDeclarator[22,33]
          id: Identifier[22,26] name="self"
          init: ThisExpression[29,33]
      body[1]: IfStatement[36,83]
        test: UpdateExpression[40,52] operator="++"
          argument: MemberExpression[40,50]
            object: Identifier[40,44] name="self"
            property: Identifier[45,50] name="count"
        consequent: ExpressionStatement[54,65]
          expression: CallExpression[54,64]
            callee: MemberExpression[54,62]
              object: Identifier[54,58] name="self"
              property: Identifier[59,62] name="foo"
        alternate: ExpressionStatement[72,83]
          expression: CallExpression[72,82]
            callee: MemberExpression[72,80]
              object: Identifier[72,76] name="self"
              property: Identifier[77,80] name="bar"
  body[1]: FunctionDeclaration[86,183]
    id: Identifier[95,101] name="arrows"
    body: BlockStatement[104,183]
      body[0]: VariableDeclaration[107,123] kind="var"
        declarations: VariableDeclarator[111,122]
          id: Identifier[111,115] name="that"
          init: ThisExpression[118,122]
      body[1]: ReturnStatement[125,181]
        argument: CallExpression[132,180]
          callee: MemberExpression[132,142]
            object: ArrayExpression[132,138]
              elements[0]: Literal[133,134] value=1 raw="1"
              elements[1]: Literal[136,137] value=2 raw="2"
            property: Identifier[139,142] name="map"
          arguments: FunctionExpression[143,179]
            body: BlockStatement[155,179]
              body: ReturnStatement[159,176]
                argument: MemberExpression[166,175]
                  object: Identifier[166,170] name="that"
                  property: Identifier[171,175] name="base"
  body[2]: FunctionDeclaration[184,266]
    id: Identifier[193,200] name="lexical"
    body: BlockStatement[203,266]
      body[0]: VariableDeclaration[206,222] kind="var"
        declarations: VariableDeclarator[210,221]
          id: Identifier[210,214] name="that"
          init: ThisExpression[217,221]
      body[1]: ReturnStatement[224,264]
        argument: CallExpression[231,263]
          callee: MemberExpression[231,241]
            object: ArrayExpression[231,237]
              elements[0]: Literal[232,233] value=1 raw="1"
              elements[1]: Literal[235,236] value=2 raw="2"
            property: Identifier[238,241] name="map"
          arguments: ArrowFunctionExpression[242,262] expression
            params: Identifier[243,244] name="n"
            body: BinaryExpression[249,262] operator="+"
              left: MemberExpression[249,258]
                object: Identifier[249,253] name="that"
                property: Identifier[254,258] name="base"
              right: Identifier[261,262] name="n"
  body[3]: FunctionDeclaration[267,350]
    id: Identifier[276,285] name="shorthand"
    body: BlockStatement[288,350]
      body[0]: VariableDeclaration[291,307] kind="var"
        declarations: VariableDeclarator[295,306]
          id: Identifier[295,299] name="self"
          init: ThisExpression[302,306]
      body[1]: ReturnStatement[309,348]
        argument: ObjectExpression[316,347]
          properties[0]: Property[318,328] kind="init"
            key: Identifier[318,322] name="self"
            value: Identifier[324,328] name="self"
          properties[1]: Property[330,345] kind="init"
            key: Identifier[330,335] name="again"
            value: ObjectExpression[337,345]
              properties: Property[339,343] shorthand kind="init"
                key: Identifier[339,343] name="self"
                value: Identifier[339,343] name="self"
  body[4]: FunctionDeclaration[351,425]
    id: Identifier[360,367] name="deleted"
    body: BlockStatement[370,425]
      body[0]: VariableDeclaration[373,389] kind="var"
        declarations: VariableDeclarator[377,388]
          id: Identifier[377,381] name="self"
          init: ThisExpression[384,388]
      body[1]: ReturnStatement[391,423]
        argument: ArrayExpression[398,422]
          elements[0]: UnaryExpression[399,410] prefix operator="delete"
            argument: Identifier[406,410] name="self"
          elements[1]: MemberExpression[412,421]
            object: Identifier[412,416] name="self"
            property: Identifier[417,421] name="base"
  body[5]: FunctionDeclaration[426,511]
    id: Identifier[435,441] name="called"
    body: BlockStatement[444,511]
      body: ReturnStatement[447,509]
        argument: CallExpression[454,508]
          callee: FunctionExpression[455,505]
            body: BlockStatement[467,505]
              body[0]: VariableDeclaration[471,487] kind="var"
                declarations: VariableDeclarator[475,486]
                  id: Identifier[475,479] name="self"
                  init: ThisExpression[482,486]
              body[1]: ReturnStatement[490,502]
                argument: Identifier[497,501] name="self"
  body[6]: VariableDeclaration[512,637] kind="var"
    declarations: VariableDeclarator[516,636]
      id: Identifier[516,517] name="o"
      init: ObjectExpression[520,636]
        properties[0]: Property[523,531] kind="init"
          key: Identifier[523,528] name="count"
          value: Literal[530,531] value=0 raw="0"
        properties[1]: Property[534,542] kind="init"
          key: Identifier[534,538] name="base"
          value: Literal[540,542] value=10 raw="10"
        properties[2]: Property[545,588] kind="init"
          key: Identifier[545,548] name="foo"
          value: FunctionExpression[550,588]
            body: BlockStatement[562,588]
              body: ExpressionStatement[566,585]
                expression: CallExpression[566,584]
                  callee: MemberExpression[566,577]
                    object: Identifier[566,573] name="console"
                    property: Identifier[574,577] name="log"
                  arguments: Literal[578,583] value="foo" raw="\"foo\""
        properties[3]: Property[591,634] kind="init"
          key: Identifier[591,594] name="bar"
          value: FunctionExpression[596,634]
            body: BlockStatement[608,634]
              body: ExpressionStatement[612,631]
                expression: CallExpression[612,630]
                  callee: MemberExpression[612,623]
                    object: Identifier[612,619] name="console"
                    property: Identifier[620,623] name="log"
                  arguments: Literal[624,629] value="bar" raw="\"bar\""
  body[7]: ExpressionStatement[638,650]
    expression: CallExpression[638,649]
      callee: MemberExpression[638,646]
        object: Identifier[638,641] name="run"
        property: Identifier[642,646] name="call"
      arguments: Identifier[647,648] name="o"
  body[8]: ExpressionStatement[651,663]
    expression: CallExpression[651,662]
      callee: MemberExpression[651,659]
        object: Identifier[651,654] name="run"
        property: Identifier[655,659] name="call"
      arguments: Identifier[660,661] name="o"
  body[9]: ExpressionStatement[664,709]
    expression: CallExpression[664,708]
      callee: MemberExpression[664,675]
        object: Identifier[664,671] name="console"
        property: Identifier[672,675] name="log"
      arguments[0]: CallExpression[676,690]
        callee: MemberExpression[676,687]
          object: Identifier[676,682] name="arrows"
          property: Identifier[683,687] name="call"
        arguments: Identifier[688,689] name="o"
      arguments[1]: CallExpression[692,707]
        callee: MemberExpression[692,704]
          object: Identifier[692,699] name="lexical"
          property: Identifier[700,704] name="call"
        arguments: Identifier[705,706] name="o"
  body[10]: ExpressionStatement[710,775]
    expression: CallExpression[710,774]
      callee: MemberExpression[710,721]
        object: Identifier[710,717] name="console"
        property: Identifier[718,721] name="log"
      arguments[0]: BinaryExpression[722,756] operator="==="
        left: MemberExpression[722,750]
          object: MemberExpression[722,745]
            object: CallExpression[722,739]
              callee: MemberExpression[722,736]
                object: Identifier[722,731] name="shorthand"
                property: Identifier[732,736] name="call"
              arguments: Identifier[737,738] name="o"
            property: Identifier[740,745] name="again"
          property: Identifier[746,750] name="self"
        right: Identifier[755,756] name="o"
      arguments[1]: CallExpression[758,773]
        callee: MemberExpression[758,770]
          object: Identifier[758,765] name="deleted"
          property: Identifier[766,770] name="call"
        arguments: Identifier[771,772] name="o"
  body[11]: ExpressionStatement[776,810]
    expression: CallExpression[776,809]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments: BinaryExpression[788,808] operator="==="
        left: CallExpression[788,802]
          callee: MemberExpression[788,799]
            object: Identifier[788,794] name="called"
            property: Identifier[795,799] name="call"
          arguments: Identifier[800,801] name="o"
        right: Identifier[807,808] name="o"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (22:9)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(){this.count++?this.foo():this.bar()}var o={count:0,base:10,foo:function(){console.log("foo")},bar:function(){console.log("bar")}};run.call(o),run.call(o),console.log(function(){var that=this;return[1,2].map(function(){return that.base})}.call(o),function(){return[1,2].map(n=>this.base+n)}.call(o)),console.log(function(){return{self:this,again:{self:this}}}.call(o).again.self===o,function(){return[!1,this.base]}.call(o)),console.log(function(){return function(){return this}()}.call(o)===o);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(){this.count++?this.foo():this.bar()}function arrows(){var that=this;return[1,2].map(function(){return that.base})}function lexical(){return[1,2].map(n=>this.base+n)}function shorthand(){return{self:this,again:{self:this}}}function deleted(){return[!1,this.base]}function called(){return function(){return this}()}var o={count:0,base:10,foo:function(){console.log("foo")},bar:function(){console.log("bar")}};run.call(o),run.call(o),console.log(arrows.call(o),lexical.call(o)),console.log(shorthand.call(o).again.self===o,deleted.call(o)),console.log(called.call(o)===o);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":true}}: code

```
function l(){this.count++?this.foo():this.bar()}function o(){var l=this;return[1,2].map(function(){return l.base})}function e(){return[1,2].map(l=>this.base+l)}function n(){return{self:this,again:{self:this}}}function a(){return[!1,this.base]}function t(){return function(){return this}()}var s={count:0,base:10,foo:function(){console.log("foo")},bar:function(){console.log("bar")}};l.call(s),l.call(s),console.log(o.call(s),e.call(s)),console.log(n.call(s).again.self===s,a.call(s)),console.log(t.call(s)===s);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
function run(){this.count++?this.foo():this.bar()}function arrows(){var l=this;return[1,2].map(function(){return l.base})}function lexical(){return[1,2].map(l=>this.base+l)}function shorthand(){return{self:this,again:{self:this}}}function deleted(){return[!1,this.base]}function called(){return function(){return this}()}var o={count:0,base:10,foo:function(){console.log("foo")},bar:function(){console.log("bar")}};run.call(o),run.call(o),console.log(arrows.call(o),lexical.call(o)),console.log(shorthand.call(o).again.self===o,deleted.call(o)),console.log(called.call(o)===o);
```
