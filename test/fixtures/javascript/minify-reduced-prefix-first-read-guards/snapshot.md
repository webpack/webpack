## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,24] )[24,25] {[26,27] var[28,31] name[32,37] =[38,39] name[40,49] .[49,50] name[50,59] ;[59,60] return[61,67] !/~[68,69] !/~[69,70] ([70,71] name[71,76] &&[77,79] name[80,85] .[85,86] name[86,90] )[90,91] ;[91,92] }[93,94] name[95,98] name[99,105] =[106,107] [[108,109] ][109,110] ;[110,111] function[112,120] name[121,127] ([127,128] name[128,133] )[133,134] {[135,136] return[137,143] {[144,145] name[146,149] name[150,159] ([159,160] )[160,161] {[162,163] name[164,170] .[170,171] name[171,175] ([175,176] string[176,187|177,186]="prototype" )[187,188] ;[188,189] return[190,196] name[197,202] ;[202,203] }[204,205] }[206,207] ;[207,208] }[209,210] name[211,218] .[218,219] name[219,222] ([222,223] name[223,228] ([228,229] name[229,235] ([235,236] null[236,240] )[240,241] )[241,242] )[242,243] ;[243,244] name[245,252] .[252,253] name[253,256] ([256,257] name[257,262] ([262,263] name[263,269] ([269,270] {[270,271] name[272,275] name[276,280] ([280,281] )[281,282] {[283,284] name[285,291] .[291,292] name[292,296] ([296,297] string[297,303|298,302]="flag" )[303,304] ;[304,305] return[306,312] num[313,314] ;[314,315] }[316,317] }[318,319] )[319,320] )[320,321] )[321,322] ;[322,323] try[324,327] {[328,329] name[330,335] ([335,336] {[336,337] name[338,341] name[342,351] ([351,352] )[352,353] {[354,355] name[356,362] .[362,363] name[363,367] ([367,368] string[368,375|369,374]="throw" )[375,376] ;[376,377] throw[378,383] name[384,389] ([389,390] string[390,398|391,397]="getter" )[398,399] ;[399,400] }[401,402] }[403,404] )[404,405] ;[405,406] }[407,408] catch[409,414] ([415,416] name[416,421] )[421,422] {[423,424] name[425,432] .[432,433] name[433,436] ([436,437] name[437,442] .[442,443] name[443,450] )[450,451] ;[451,452] }[453,454] name[455,462] .[462,463] name[463,466] ([466,467] name[467,473] .[473,474] name[474,478] ([478,479] string[479,482|480,481]="," )[482,483] )[483,484] ;[484,485] function[486,494] name[495,503] ([503,504] name[504,513] )[513,514] {[515,516] var[517,520] name[521,526] =[527,528] name[529,538] .[538,539] name[539,548] ;[548,549] name[550,560] .[560,561] name[561,565] =[566,567] ([568,569] )[569,570] =>[571,573] name[574,579] ;[579,580] return[581,587] !/~[588,589] !/~[589,590] ([590,591] name[591,596] &&[597,599] name[600,605] .[605,606] name[606,610] )[610,611] ;[611,612] }[613,614] name[615,622] .[622,623] name[623,626] ([626,627] name[627,635] ([635,636] name[636,642] ([642,643] {[643,644] name[644,648] :[648,649] num[650,651] }[651,652] )[652,653] )[653,654] ,[654,655] name[656,666] .[666,667] name[667,671] ([671,672] )[672,673] .[673,674] name[674,678] )[678,679] ;[679,680] function[681,689] name[690,695] ([695,696] name[696,705] )[705,706] {[707,708] var[709,712] name[713,718] =[719,720] name[721,730] .[730,731] name[731,740] ;[740,741] return[742,748] !/~[749,750] !/~[750,751] ([751,752] name[752,757] &&[758,760] name[761,766] .[766,767] name[767,771] )[771,772] ;[772,773] }[774,775] name[776,783] .[783,784] name[784,787] ([787,788] name[788,793] ([793,794] name[794,800] ([800,801] {[801,802] name[802,806] :[806,807] num[808,809] }[809,810] )[810,811] )[811,812] ,[812,813] name[814,819] ([819,820] name[820,826] ([826,827] {[827,828] name[828,832] :[832,833] num[834,835] }[835,836] )[836,837] )[837,838] )[838,839] ;[839,840] end=841
```

## parses: tree

```
Program[0,841] sourceType="module"
  body[0]: FunctionDeclaration[0,94]
    id: Identifier[9,14] name="check"
    params: Identifier[15,24] name="Component"
    body: BlockStatement[26,94]
      body[0]: VariableDeclaration[28,60] kind="var"
        declarations: VariableDeclarator[32,59]
          id: Identifier[32,37] name="value"
          init: MemberExpression[40,59]
            object: Identifier[40,49] name="Component"
            property: Identifier[50,59] name="prototype"
      body[1]: ReturnStatement[61,92]
        argument: UnaryExpression[68,91] prefix operator="!"
          argument: UnaryExpression[69,91] prefix operator="!"
            argument: LogicalExpression[71,90] operator="&&"
              left: Identifier[71,76] name="value"
              right: MemberExpression[80,90]
                object: Identifier[80,85] name="value"
                property: Identifier[86,90] name="flag"
  body[1]: VariableDeclaration[95,111] kind="let"
    declarations: VariableDeclarator[99,110]
      id: Identifier[99,105] name="events"
      init: ArrayExpression[108,110]
  body[2]: FunctionDeclaration[112,210]
    id: Identifier[121,127] name="source"
    params: Identifier[128,133] name="value"
    body: BlockStatement[135,210]
      body: ReturnStatement[137,208]
        argument: ObjectExpression[144,207]
          properties: Property[146,205] kind="get"
            key: Identifier[150,159] name="prototype"
            value: FunctionExpression[159,205]
              body: BlockStatement[162,205]
                body[0]: ExpressionStatement[164,189]
                  expression: CallExpression[164,188]
                    callee: MemberExpression[164,175]
                      object: Identifier[164,170] name="events"
                      property: Identifier[171,175] name="push"
                    arguments: Literal[176,187] value="prototype" raw="\"prototype\""
                body[1]: ReturnStatement[190,203]
                  argument: Identifier[197,202] name="value"
  body[3]: ExpressionStatement[211,244]
    expression: CallExpression[211,243]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments: CallExpression[223,242]
        callee: Identifier[223,228] name="check"
        arguments: CallExpression[229,241]
          callee: Identifier[229,235] name="source"
          arguments: Literal[236,240] raw="null"
  body[4]: ExpressionStatement[245,323]
    expression: CallExpression[245,322]
      callee: MemberExpression[245,256]
        object: Identifier[245,252] name="console"
        property: Identifier[253,256] name="log"
      arguments: CallExpression[257,321]
        callee: Identifier[257,262] name="check"
        arguments: CallExpression[263,320]
          callee: Identifier[263,269] name="source"
          arguments: ObjectExpression[270,319]
            properties: Property[272,317] kind="get"
              key: Identifier[276,280] name="flag"
              value: FunctionExpression[280,317]
                body: BlockStatement[283,317]
                  body[0]: ExpressionStatement[285,305]
                    expression: CallExpression[285,304]
                      callee: MemberExpression[285,296]
                        object: Identifier[285,291] name="events"
                        property: Identifier[292,296] name="push"
                      arguments: Literal[297,303] value="flag" raw="\"flag\""
                  body[1]: ReturnStatement[306,315]
                    argument: Literal[313,314] value=7 raw="7"
  body[5]: TryStatement[324,454]
    block: BlockStatement[328,408]
      body: ExpressionStatement[330,406]
        expression: CallExpression[330,405]
          callee: Identifier[330,335] name="check"
          arguments: ObjectExpression[336,404]
            properties: Property[338,402] kind="get"
              key: Identifier[342,351] name="prototype"
              value: FunctionExpression[351,402]
                body: BlockStatement[354,402]
                  body[0]: ExpressionStatement[356,377]
                    expression: CallExpression[356,376]
                      callee: MemberExpression[356,367]
                        object: Identifier[356,362] name="events"
                        property: Identifier[363,367] name="push"
                      arguments: Literal[368,375] value="throw" raw="\"throw\""
                  body[1]: ThrowStatement[378,400]
                    argument: CallExpression[384,399]
                      callee: Identifier[384,389] name="Error"
                      arguments: Literal[390,398] value="getter" raw="\"getter\""
    handler: CatchClause[409,454]
      param: Identifier[416,421] name="error"
      body: BlockStatement[423,454]
        body: ExpressionStatement[425,452]
          expression: CallExpression[425,451]
            callee: MemberExpression[425,436]
              object: Identifier[425,432] name="console"
              property: Identifier[433,436] name="log"
            arguments: MemberExpression[437,450]
              object: Identifier[437,442] name="error"
              property: Identifier[443,450] name="message"
  body[6]: ExpressionStatement[455,485]
    expression: CallExpression[455,484]
      callee: MemberExpression[455,466]
        object: Identifier[455,462] name="console"
        property: Identifier[463,466] name="log"
      arguments: CallExpression[467,483]
        callee: MemberExpression[467,478]
          object: Identifier[467,473] name="events"
          property: Identifier[474,478] name="join"
        arguments: Literal[479,482] value="," raw="\",\""
  body[7]: FunctionDeclaration[486,614]
    id: Identifier[495,503] name="observed"
    params: Identifier[504,513] name="Component"
    body: BlockStatement[515,614]
      body[0]: VariableDeclaration[517,549] kind="var"
        declarations: VariableDeclarator[521,548]
          id: Identifier[521,526] name="value"
          init: MemberExpression[529,548]
            object: Identifier[529,538] name="Component"
            property: Identifier[539,548] name="prototype"
      body[1]: ExpressionStatement[550,580]
        expression: AssignmentExpression[550,579] operator="="
          left: MemberExpression[550,565]
            object: Identifier[550,560] name="globalThis"
            property: Identifier[561,565] name="read"
          right: ArrowFunctionExpression[568,579] expression
            body: Identifier[574,579] name="value"
      body[2]: ReturnStatement[581,612]
        argument: UnaryExpression[588,611] prefix operator="!"
          argument: UnaryExpression[589,611] prefix operator="!"
            argument: LogicalExpression[591,610] operator="&&"
              left: Identifier[591,596] name="value"
              right: MemberExpression[600,610]
                object: Identifier[600,605] name="value"
                property: Identifier[606,610] name="flag"
  body[8]: ExpressionStatement[615,680]
    expression: CallExpression[615,679]
      callee: MemberExpression[615,626]
        object: Identifier[615,622] name="console"
        property: Identifier[623,626] name="log"
      arguments[0]: CallExpression[627,654]
        callee: Identifier[627,635] name="observed"
        arguments: CallExpression[636,653]
          callee: Identifier[636,642] name="source"
          arguments: ObjectExpression[643,652]
            properties: Property[644,651] kind="init"
              key: Identifier[644,648] name="flag"
              value: Literal[650,651] value=1 raw="1"
      arguments[1]: MemberExpression[656,678]
        object: CallExpression[656,673]
          callee: MemberExpression[656,671]
            object: Identifier[656,666] name="globalThis"
            property: Identifier[667,671] name="read"
        property: Identifier[674,678] name="flag"
  body[9]: FunctionDeclaration[681,775]
    id: Identifier[690,695] name="twice"
    params: Identifier[696,705] name="Component"
    body: BlockStatement[707,775]
      body[0]: VariableDeclaration[709,741] kind="var"
        declarations: VariableDeclarator[713,740]
          id: Identifier[713,718] name="value"
          init: MemberExpression[721,740]
            object: Identifier[721,730] name="Component"
            property: Identifier[731,740] name="prototype"
      body[1]: ReturnStatement[742,773]
        argument: UnaryExpression[749,772] prefix operator="!"
          argument: UnaryExpression[750,772] prefix operator="!"
            argument: LogicalExpression[752,771] operator="&&"
              left: Identifier[752,757] name="value"
              right: MemberExpression[761,771]
                object: Identifier[761,766] name="value"
                property: Identifier[767,771] name="flag"
  body[10]: ExpressionStatement[776,840]
    expression: CallExpression[776,839]
      callee: MemberExpression[776,787]
        object: Identifier[776,783] name="console"
        property: Identifier[784,787] name="log"
      arguments[0]: CallExpression[788,812]
        callee: Identifier[788,793] name="twice"
        arguments: CallExpression[794,811]
          callee: Identifier[794,800] name="source"
          arguments: ObjectExpression[801,810]
            properties: Property[802,809] kind="init"
              key: Identifier[802,806] name="flag"
              value: Literal[808,809] value=2 raw="2"
      arguments[1]: CallExpression[814,838]
        callee: Identifier[814,819] name="twice"
        arguments: CallExpression[820,837]
          callee: Identifier[820,826] name="source"
          arguments: ObjectExpression[827,836]
            properties: Property[828,835] kind="init"
              key: Identifier[828,832] name="flag"
              value: Literal[834,835] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function check(Component) {
  var value = Component.prototype;
  return !!(value && value.flag);
}
let events = [];
function source(value) {
  return {
    get prototype() {
      events.push("prototype");
      return value;
    },
  };
}
console.log(check(source(null)));
console.log(
  check(
    source({
      get flag() {
        events.push("flag");
        return 7;
      },
    })
  )
);
try {
  check({
    get prototype() {
      events.push("throw");
      throw Error("getter");
    },
  });
} catch (error) {
  console.log(error.message);
}
console.log(events.join(","));
function observed(Component) {
  var value = Component.prototype;
  globalThis.read = () => value;
  return !!(value && value.flag);
}
console.log(observed(source({ flag: 1 })), globalThis.read().flag);
function twice(Component) {
  var value = Component.prototype;
  return !!(value && value.flag);
}
console.log(twice(source({ flag: 2 })), twice(source({ flag: 0 })));
```

## prints {"mode":"minify"}: code

```
function check(Component){var value=Component.prototype;return!!(value&&value.flag)}let events=[];function source(value){return{get prototype(){events.push("prototype");return value}}}console.log(check(source(null)));console.log(check(source({get flag(){events.push("flag");return 7}})));try{check({get prototype(){events.push("throw");throw Error("getter")}})}catch(error){console.log(error.message)}console.log(events.join(","));function observed(Component){var value=Component.prototype;globalThis.read=()=>value;return!!(value&&value.flag)}console.log(observed(source({flag:1})),globalThis.read().flag);function twice(Component){var value=Component.prototype;return!!(value&&value.flag)}console.log(twice(source({flag:2})),twice(source({flag:0})));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function check(Component){var value=Component.prototype;return!!(value&&value.flag)}let events=[];function source(value){return{get prototype(){return events.push("prototype"),value}}}console.log(check(source(null))),console.log(check(source({get flag(){return events.push("flag"),7}})));try{check({get prototype(){events.push("throw");throw Error("getter")}})}catch(error){console.log(error.message)}console.log(events.join(",")),console.log(function(Component){var value=Component.prototype;return globalThis.read=()=>value,!!(value&&value.flag)}(source({flag:1})),globalThis.read().flag);function twice(Component){var value=Component.prototype;return!!(value&&value.flag)}console.log(twice(source({flag:2})),twice(source({flag:0})));
```

## prints {"mode":"copy"}: code

```
function check(Component) { var value = Component.prototype; return !!(value && value.flag); }
let events = [];
function source(value) { return { get prototype() { events.push("prototype"); return value; } }; }
console.log(check(source(null)));
console.log(check(source({ get flag() { events.push("flag"); return 7; } })));
try { check({ get prototype() { events.push("throw"); throw Error("getter"); } }); } catch (error) { console.log(error.message); }
console.log(events.join(","));
function observed(Component) { var value = Component.prototype; globalThis.read = () => value; return !!(value && value.flag); }
console.log(observed(source({flag: 1})), globalThis.read().flag);
function twice(Component) { var value = Component.prototype; return !!(value && value.flag); }
console.log(twice(source({flag: 2})), twice(source({flag: 0})));

```
