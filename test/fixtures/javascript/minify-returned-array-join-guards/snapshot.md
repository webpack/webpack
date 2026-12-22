## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] name[19,25] .[25,26] name[26,30] ([30,31] function[31,39] ([40,41] )[41,42] {[43,44] return[45,51] [[52,53] string[53,60|54,59]="plain" ,[60,61] num[62,63] ][63,64] ;[64,65] }[66,67] ([67,68] )[68,69] .[69,70] name[70,74] ([74,75] string[75,78|76,77]="|" )[78,79] )[79,80] ;[80,81] name[82,88] .[88,89] name[89,93] ([93,94] function[94,102] ([103,104] )[104,105] {[106,107] name[109,115] .[115,116] name[116,120] ([120,121] string[121,129|122,128]="prefix" )[129,130] ;[130,131] return[133,139] [[140,141] string[141,151|142,150]="prefixed" ][151,152] ;[152,153] }[154,155] ([155,156] )[156,157] .[157,158] name[158,162] ([162,163] )[163,164] )[164,165] ;[165,166] name[167,173] .[173,174] name[174,178] ([178,179] function[179,187] ([188,189] name[189,195] )[195,196] {[197,198] return[199,205] [[206,207] string[207,224|208,223]="argument-result" ][224,225] ;[225,226] }[227,228] ([228,229] name[231,237] .[237,238] name[238,242] ([242,243] string[243,253|244,252]="argument" )[253,254] )[255,256] .[256,257] name[257,261] ([261,262] )[262,263] )[263,264] ;[264,265] try[266,269] {[270,271] name[273,279] .[279,280] name[280,284] ([284,285] function[285,293] ([294,295] name[295,301] )[301,302] {[303,304] return[305,311] [[312,313] string[313,324|314,323]="unreached" ][324,325] ;[325,326] }[327,328] ([328,329] name[329,336] )[336,337] .[337,338] name[338,342] ([342,343] )[343,344] )[344,345] ;[345,346] }[347,348] catch[349,354] ([355,356] name[356,361] )[361,362] {[363,364] name[366,372] .[372,373] name[373,377] ([377,378] name[378,383] .[383,384] name[384,388] )[388,389] ;[389,390] }[391,392] function[393,401] *[401,402] name[403,409] ([409,410] )[410,411] {[412,413] name[415,421] .[421,422] name[422,426] ([426,427] string[427,435|428,434]="spread" )[435,436] ;[436,437] name[439,444] num[445,446] ;[446,447] }[448,449] name[450,456] .[456,457] name[457,461] ([461,462] function[462,470] ([471,472] name[472,478] )[478,479] {[480,481] return[482,488] [[489,490] string[490,505|491,504]="spread-result" ][505,506] ;[506,507] }[508,509] ([509,510] ...[510,513] name[513,519] ([519,520] )[520,521] )[521,522] .[522,523] name[523,527] ([527,528] )[528,529] )[529,530] ;[530,531] name[532,538] .[538,539] name[539,543] ([543,544] function[544,552] ([553,554] )[554,555] {[556,557] return[559,565] [[566,567] {[567,568] name[569,577] ([577,578] )[578,579] {[580,581] name[582,588] .[588,589] name[589,593] ([593,594] string[594,602|595,601]="coerce" )[602,603] ;[603,604] return[605,611] string[612,623|613,622]="converted" ;[623,624] }[625,626] }[627,628] ][628,629] ;[629,630] }[631,632] ([632,633] )[633,634] .[634,635] name[635,639] ([639,640] )[640,641] )[641,642] ;[642,643] try[644,647] {[648,649] name[651,657] .[657,658] name[658,662] ([662,663] function[663,671] ([672,673] )[673,674] {[675,676] return[679,685] [[686,687] {[687,688] name[689,697] ([697,698] )[698,699] {[700,701] throw[702,707] num[708,710] ;[710,711] }[712,713] }[714,715] ][715,716] ;[716,717] }[719,720] ([720,721] )[721,722] .[722,723] name[723,727] ([727,728] )[728,729] )[729,730] ;[730,731] }[732,733] catch[734,739] ([740,741] name[741,746] )[746,747] {[748,749] name[751,757] .[757,758] name[758,762] ([762,763] name[763,768] )[768,769] ;[769,770] }[771,772] name[773,780] .[780,781] name[781,784] ([784,785] name[785,791] .[791,792] name[792,796] ([796,797] string[797,800|798,799]="|" )[800,801] )[801,802] ;[802,803] end=804
```

## parses: tree

```
Program[0,804] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: ExpressionStatement[19,81]
    expression: CallExpression[19,80]
      callee: MemberExpression[19,30]
        object: Identifier[19,25] name="events"
        property: Identifier[26,30] name="push"
      arguments: CallExpression[31,79]
        callee: MemberExpression[31,74]
          object: CallExpression[31,69]
            callee: FunctionExpression[31,67]
              body: BlockStatement[43,67]
                body: ReturnStatement[45,65]
                  argument: ArrayExpression[52,64]
                    elements[0]: Literal[53,60] value="plain" raw="\"plain\""
                    elements[1]: Literal[62,63] value=2 raw="2"
          property: Identifier[70,74] name="join"
        arguments: Literal[75,78] value="|" raw="\"|\""
  body[2]: ExpressionStatement[82,166]
    expression: CallExpression[82,165]
      callee: MemberExpression[82,93]
        object: Identifier[82,88] name="events"
        property: Identifier[89,93] name="push"
      arguments: CallExpression[94,164]
        callee: MemberExpression[94,162]
          object: CallExpression[94,157]
            callee: FunctionExpression[94,155]
              body: BlockStatement[106,155]
                body[0]: ExpressionStatement[109,131]
                  expression: CallExpression[109,130]
                    callee: MemberExpression[109,120]
                      object: Identifier[109,115] name="events"
                      property: Identifier[116,120] name="push"
                    arguments: Literal[121,129] value="prefix" raw="\"prefix\""
                body[1]: ReturnStatement[133,153]
                  argument: ArrayExpression[140,152]
                    elements: Literal[141,151] value="prefixed" raw="\"prefixed\""
          property: Identifier[158,162] name="join"
  body[3]: ExpressionStatement[167,265]
    expression: CallExpression[167,264]
      callee: MemberExpression[167,178]
        object: Identifier[167,173] name="events"
        property: Identifier[174,178] name="push"
      arguments: CallExpression[179,263]
        callee: MemberExpression[179,261]
          object: CallExpression[179,256]
            callee: FunctionExpression[179,228]
              params: Identifier[189,195] name="unused"
              body: BlockStatement[197,228]
                body: ReturnStatement[199,226]
                  argument: ArrayExpression[206,225]
                    elements: Literal[207,224] value="argument-result" raw="\"argument-result\""
            arguments: CallExpression[231,254]
              callee: MemberExpression[231,242]
                object: Identifier[231,237] name="events"
                property: Identifier[238,242] name="push"
              arguments: Literal[243,253] value="argument" raw="\"argument\""
          property: Identifier[257,261] name="join"
  body[4]: TryStatement[266,392]
    block: BlockStatement[270,348]
      body: ExpressionStatement[273,346]
        expression: CallExpression[273,345]
          callee: MemberExpression[273,284]
            object: Identifier[273,279] name="events"
            property: Identifier[280,284] name="push"
          arguments: CallExpression[285,344]
            callee: MemberExpression[285,342]
              object: CallExpression[285,337]
                callee: FunctionExpression[285,328]
                  params: Identifier[295,301] name="unused"
                  body: BlockStatement[303,328]
                    body: ReturnStatement[305,326]
                      argument: ArrayExpression[312,325]
                        elements: Literal[313,324] value="unreached" raw="\"unreached\""
                arguments: Identifier[329,336] name="missing"
              property: Identifier[338,342] name="join"
    handler: CatchClause[349,392]
      param: Identifier[356,361] name="error"
      body: BlockStatement[363,392]
        body: ExpressionStatement[366,390]
          expression: CallExpression[366,389]
            callee: MemberExpression[366,377]
              object: Identifier[366,372] name="events"
              property: Identifier[373,377] name="push"
            arguments: MemberExpression[378,388]
              object: Identifier[378,383] name="error"
              property: Identifier[384,388] name="name"
  body[5]: FunctionDeclaration[393,449] generator
    id: Identifier[403,409] name="values"
    body: BlockStatement[412,449]
      body[0]: ExpressionStatement[415,437]
        expression: CallExpression[415,436]
          callee: MemberExpression[415,426]
            object: Identifier[415,421] name="events"
            property: Identifier[422,426] name="push"
          arguments: Literal[427,435] value="spread" raw="\"spread\""
      body[1]: ExpressionStatement[439,447]
        expression: YieldExpression[439,446]
          argument: Literal[445,446] value=0 raw="0"
  body[6]: ExpressionStatement[450,531]
    expression: CallExpression[450,530]
      callee: MemberExpression[450,461]
        object: Identifier[450,456] name="events"
        property: Identifier[457,461] name="push"
      arguments: CallExpression[462,529]
        callee: MemberExpression[462,527]
          object: CallExpression[462,522]
            callee: FunctionExpression[462,509]
              params: Identifier[472,478] name="unused"
              body: BlockStatement[480,509]
                body: ReturnStatement[482,507]
                  argument: ArrayExpression[489,506]
                    elements: Literal[490,505] value="spread-result" raw="\"spread-result\""
            arguments: SpreadElement[510,521]
              argument: CallExpression[513,521]
                callee: Identifier[513,519] name="values"
          property: Identifier[523,527] name="join"
  body[7]: ExpressionStatement[532,643]
    expression: CallExpression[532,642]
      callee: MemberExpression[532,543]
        object: Identifier[532,538] name="events"
        property: Identifier[539,543] name="push"
      arguments: CallExpression[544,641]
        callee: MemberExpression[544,639]
          object: CallExpression[544,634]
            callee: FunctionExpression[544,632]
              body: BlockStatement[556,632]
                body: ReturnStatement[559,630]
                  argument: ArrayExpression[566,629]
                    elements: ObjectExpression[567,628]
                      properties: Property[569,626] method kind="init"
                        key: Identifier[569,577] name="toString"
                        value: FunctionExpression[577,626]
                          body: BlockStatement[580,626]
                            body[0]: ExpressionStatement[582,604]
                              expression: CallExpression[582,603]
                                callee: MemberExpression[582,593]
                                  object: Identifier[582,588] name="events"
                                  property: Identifier[589,593] name="push"
                                arguments: Literal[594,602] value="coerce" raw="\"coerce\""
                            body[1]: ReturnStatement[605,624]
                              argument: Literal[612,623] value="converted" raw="\"converted\""
          property: Identifier[635,639] name="join"
  body[8]: TryStatement[644,772]
    block: BlockStatement[648,733]
      body: ExpressionStatement[651,731]
        expression: CallExpression[651,730]
          callee: MemberExpression[651,662]
            object: Identifier[651,657] name="events"
            property: Identifier[658,662] name="push"
          arguments: CallExpression[663,729]
            callee: MemberExpression[663,727]
              object: CallExpression[663,722]
                callee: FunctionExpression[663,720]
                  body: BlockStatement[675,720]
                    body: ReturnStatement[679,717]
                      argument: ArrayExpression[686,716]
                        elements: ObjectExpression[687,715]
                          properties: Property[689,713] method kind="init"
                            key: Identifier[689,697] name="toString"
                            value: FunctionExpression[697,713]
                              body: BlockStatement[700,713]
                                body: ThrowStatement[702,711]
                                  argument: Literal[708,710] value=42 raw="42"
              property: Identifier[723,727] name="join"
    handler: CatchClause[734,772]
      param: Identifier[741,746] name="error"
      body: BlockStatement[748,772]
        body: ExpressionStatement[751,770]
          expression: CallExpression[751,769]
            callee: MemberExpression[751,762]
              object: Identifier[751,757] name="events"
              property: Identifier[758,762] name="push"
            arguments: Identifier[763,768] name="error"
  body[9]: ExpressionStatement[773,803]
    expression: CallExpression[773,802]
      callee: MemberExpression[773,784]
        object: Identifier[773,780] name="console"
        property: Identifier[781,784] name="log"
      arguments: CallExpression[785,801]
        callee: MemberExpression[785,796]
          object: Identifier[785,791] name="events"
          property: Identifier[792,796] name="join"
        arguments: Literal[797,800] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
events.push(
  function () {
    return ["plain", 2];
  }()
    .join("|")
);
events.push(
  function () {
    events.push("prefix");
    return ["prefixed"];
  }()
    .join()
);
events.push(
  function (unused) {
    return ["argument-result"];
  }(events.push("argument"))
    .join()
);
try {
  events.push(
    function (unused) {
      return ["unreached"];
    }(missing)
      .join()
  );
} catch (error) {
  events.push(error.name);
}
function* values() {
  events.push("spread");
  yield 0;
}
events.push(
  function (unused) {
    return ["spread-result"];
  }(...values())
    .join()
);
events.push(
  function () {
    return [
      {
        toString() {
          events.push("coerce");
          return "converted";
        },
      }
    ];
  }()
    .join()
);
try {
  events.push(
    function () {
      return [
        {
          toString() {
            throw 42;
          },
        }
      ];
    }()
      .join()
  );
} catch (error) {
  events.push(error);
}
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
const events=[];events.push(function(){return["plain",2]}().join("|"));events.push(function(){events.push("prefix");return["prefixed"]}().join());events.push(function(unused){return["argument-result"]}(events.push("argument")).join());try{events.push(function(unused){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}function*values(){events.push("spread");yield 0}events.push(function(unused){return["spread-result"]}(...values()).join());events.push(function(){return[{toString(){events.push("coerce");return"converted"}}]}().join());try{events.push(function(){return[{toString(){throw 42}}]}().join())}catch(error){events.push(error)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
const events=[];events.push("plain|2"),events.push((events.push("prefix"),["prefixed"]).join()),events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}function*values(){events.push("spread"),yield 0}events.push(function(){return["spread-result"]}(...values()).join()),events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(error){events.push(error)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
const events=[];events.push("plain|2"),events.push((events.push("prefix"),["prefixed"]).join()),events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(e){events.push(e.name)}function*values(){events.push("spread"),yield 0}events.push(function(){return["spread-result"]}(...values()).join()),events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(e){events.push(e)}console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
const events = [];
events.push(function () { return ["plain", 2]; }().join("|"));
events.push(function () {
	events.push("prefix");
	return ["prefixed"];
}().join());
events.push(function (unused) { return ["argument-result"]; }(
	events.push("argument")
).join());
try {
	events.push(function (unused) { return ["unreached"]; }(missing).join());
} catch (error) {
	events.push(error.name);
}
function* values() {
	events.push("spread");
	yield 0;
}
events.push(function (unused) { return ["spread-result"]; }(...values()).join());
events.push(function () {
	return [{ toString() { events.push("coerce"); return "converted"; } }];
}().join());
try {
	events.push(function () {
		return [{ toString() { throw 42; } }];
	}().join());
} catch (error) {
	events.push(error);
}
console.log(events.join("|"));

```

## prints {"mode":"minify","compress":{"toplevel":true,"unsafe":false,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
let events=[];events.push("plain|2"),events.push((events.push("prefix"),["prefixed"]).join()),events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}events.push(function(){return["spread-result"]}(...function*(){events.push("spread"),yield 0}()).join()),events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(error){events.push(error)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"pristineGlobals":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
let events=[];events.push(["plain",2].join("|")),events.push((events.push("prefix"),["prefixed"]).join()),events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}events.push(function(){return["spread-result"]}(...function*(){events.push("spread"),yield 0}()).join()),events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(error){events.push(error)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
const events=[];events.push("plain|2");events.push((events.push("prefix"),["prefixed"]).join());events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}function*values(){events.push("spread");yield 0}events.push(function(){return["spread-result"]}(...values()).join());events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(error){events.push(error)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"module"}: code

```
let events=[];events.push("plain|2");events.push((events.push("prefix"),["prefixed"]).join());events.push(function(){return["argument-result"]}(events.push("argument")).join());try{events.push(function(){return["unreached"]}(missing).join())}catch(error){events.push(error.name)}events.push(function(){return["spread-result"]}(...function*(){events.push("spread");yield 0}()).join());events.push([{toString:()=>(events.push("coerce"),"converted")}].join());try{events.push([{toString(){throw 42}}].join())}catch(error){events.push(error)}console.log(events.join("|"));
```
