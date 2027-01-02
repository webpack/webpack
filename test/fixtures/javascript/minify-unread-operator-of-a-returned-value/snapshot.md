## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,112|80,112|78,80]// const[113,118] name[119,124] =[125,126] [[127,128] ][128,129] ;[129,130] const[131,136] name[137,140] =[141,142] ([143,144] )[144,145] =>[146,148] {[149,150] name[152,157] .[157,158] name[158,162] ([162,163] string[163,168|164,167]="big" )[168,169] ;[169,170] return[172,178] name[179,185] ([185,186] num[186,187] )[187,188] ;[188,189] }[190,191] ;[191,192] function[193,201] name[202,209] ([209,210] name[210,213] )[213,214] {[215,216] try[218,221] {[222,223] name[226,229] ([229,230] )[230,231] ;[231,232] name[235,240] .[240,241] name[241,245] ([245,246] string[246,252|247,251]="none" )[252,253] ;[253,254] }[256,257] catch[258,263] ([264,265] name[265,270] )[270,271] {[272,273] name[276,281] .[281,282] name[282,286] ([286,287] name[287,292] .[292,293] name[293,297] )[297,298] ;[298,299] }[301,302] }[303,304] name[305,312] ([312,313] ([313,314] )[314,315] =>[316,318] {[319,320] +/-[322,323] ([323,324] function[324,332] ([333,334] name[334,339] )[339,340] {[341,342] return[343,349] name[350,355] ;[355,356] }[357,358] )[358,359] ([359,360] num[360,361] ,[361,362] name[363,366] ([366,367] )[367,368] )[368,369] ;[369,370] }[371,372] )[372,373] ;[373,374] name[375,382] ([382,383] ([383,384] )[384,385] =>[386,388] {[389,390] name[392,397] .[397,398] name[398,402] ([402,403] string[403,411|404,410]="before" )[411,412] ,[412,413] +/-[414,415] ([415,416] function[416,424] ([425,426] name[426,431] )[431,432] {[433,434] return[435,441] name[442,447] ;[447,448] }[449,450] )[450,451] ([451,452] num[452,453] ,[453,454] name[455,458] ([458,459] )[459,460] )[460,461] ;[461,462] }[463,464] )[464,465] ;[465,466] name[467,474] ([474,475] ([475,476] )[476,477] =>[478,480] {[481,482] +/-[484,485] ([485,486] function[486,494] ([495,496] )[496,497] {[498,499] return[500,506] name[507,510] ([510,511] )[511,512] ;[512,513] }[514,515] )[515,516] ([516,517] )[517,518] ;[518,519] }[520,521] )[521,522] ;[522,523] name[524,531] ([531,532] ([532,533] )[533,534] =>[535,537] {[538,539] +/-[541,542] ([542,543] function[543,551] ([552,553] )[553,554] {[555,556] return[557,563] num[564,565] ;[565,566] }[567,568] )[568,569] ([569,570] name[570,576] ([576,577] string[577,585|578,584]="passed" )[585,586] )[586,587] ;[587,588] }[589,590] )[590,591] ;[591,592] name[593,600] .[600,601] name[601,604] ([604,605] name[605,610] .[610,611] name[611,615] ([615,616] )[616,617] )[617,618] ;[618,619] end=620
```

## parses: tree

```
Program[0,620] sourceType="module"
  body[0]: VariableDeclaration[113,130] kind="const"
    declarations: VariableDeclarator[119,129]
      id: Identifier[119,124] name="names"
      init: ArrayExpression[127,129]
  body[1]: VariableDeclaration[131,192] kind="const"
    declarations: VariableDeclarator[137,191]
      id: Identifier[137,140] name="big"
      init: ArrowFunctionExpression[143,191]
        body: BlockStatement[149,191]
          body[0]: ExpressionStatement[152,170]
            expression: CallExpression[152,169]
              callee: MemberExpression[152,162]
                object: Identifier[152,157] name="names"
                property: Identifier[158,162] name="push"
              arguments: Literal[163,168] value="big" raw="\"big\""
          body[1]: ReturnStatement[172,189]
            argument: CallExpression[179,188]
              callee: Identifier[179,185] name="BigInt"
              arguments: Literal[186,187] value=1 raw="1"
  body[2]: FunctionDeclaration[193,304]
    id: Identifier[202,209] name="attempt"
    params: Identifier[210,213] name="run"
    body: BlockStatement[215,304]
      body: TryStatement[218,302]
        block: BlockStatement[222,257]
          body[0]: ExpressionStatement[226,232]
            expression: CallExpression[226,231]
              callee: Identifier[226,229] name="run"
          body[1]: ExpressionStatement[235,254]
            expression: CallExpression[235,253]
              callee: MemberExpression[235,245]
                object: Identifier[235,240] name="names"
                property: Identifier[241,245] name="push"
              arguments: Literal[246,252] value="none" raw="\"none\""
        handler: CatchClause[258,302]
          param: Identifier[265,270] name="error"
          body: BlockStatement[272,302]
            body: ExpressionStatement[276,299]
              expression: CallExpression[276,298]
                callee: MemberExpression[276,286]
                  object: Identifier[276,281] name="names"
                  property: Identifier[282,286] name="push"
                arguments: MemberExpression[287,297]
                  object: Identifier[287,292] name="error"
                  property: Identifier[293,297] name="name"
  body[3]: ExpressionStatement[305,374]
    expression: CallExpression[305,373]
      callee: Identifier[305,312] name="attempt"
      arguments: ArrowFunctionExpression[313,372]
        body: BlockStatement[319,372]
          body: ExpressionStatement[322,370]
            expression: UnaryExpression[322,369] prefix operator="+"
              argument: CallExpression[323,369]
                callee: FunctionExpression[324,358]
                  params: Identifier[334,339] name="first"
                  body: BlockStatement[341,358]
                    body: ReturnStatement[343,356]
                      argument: Identifier[350,355] name="first"
                arguments[0]: Literal[360,361] value=1 raw="1"
                arguments[1]: CallExpression[363,368]
                  callee: Identifier[363,366] name="big"
  body[4]: ExpressionStatement[375,466]
    expression: CallExpression[375,465]
      callee: Identifier[375,382] name="attempt"
      arguments: ArrowFunctionExpression[383,464]
        body: BlockStatement[389,464]
          body: ExpressionStatement[392,462]
            expression: SequenceExpression[392,461]
              expressions[0]: CallExpression[392,412]
                callee: MemberExpression[392,402]
                  object: Identifier[392,397] name="names"
                  property: Identifier[398,402] name="push"
                arguments: Literal[403,411] value="before" raw="\"before\""
              expressions[1]: UnaryExpression[414,461] prefix operator="+"
                argument: CallExpression[415,461]
                  callee: FunctionExpression[416,450]
                    params: Identifier[426,431] name="first"
                    body: BlockStatement[433,450]
                      body: ReturnStatement[435,448]
                        argument: Identifier[442,447] name="first"
                  arguments[0]: Literal[452,453] value=1 raw="1"
                  arguments[1]: CallExpression[455,460]
                    callee: Identifier[455,458] name="big"
  body[5]: ExpressionStatement[467,523]
    expression: CallExpression[467,522]
      callee: Identifier[467,474] name="attempt"
      arguments: ArrowFunctionExpression[475,521]
        body: BlockStatement[481,521]
          body: ExpressionStatement[484,519]
            expression: UnaryExpression[484,518] prefix operator="+"
              argument: CallExpression[485,518]
                callee: FunctionExpression[486,515]
                  body: BlockStatement[498,515]
                    body: ReturnStatement[500,513]
                      argument: CallExpression[507,512]
                        callee: Identifier[507,510] name="big"
  body[6]: ExpressionStatement[524,592]
    expression: CallExpression[524,591]
      callee: Identifier[524,531] name="attempt"
      arguments: ArrowFunctionExpression[532,590]
        body: BlockStatement[538,590]
          body: ExpressionStatement[541,588]
            expression: UnaryExpression[541,587] prefix operator="-"
              argument: CallExpression[542,587]
                callee: FunctionExpression[543,568]
                  body: BlockStatement[555,568]
                    body: ReturnStatement[557,566]
                      argument: Literal[564,565] value=1 raw="1"
                arguments: CallExpression[570,586]
                  callee: Identifier[570,576] name="Symbol"
                  arguments: Literal[577,585] value="passed" raw="\"passed\""
  body[7]: ExpressionStatement[593,619]
    expression: CallExpression[593,618]
      callee: MemberExpression[593,604]
        object: Identifier[593,600] name="console"
        property: Identifier[601,604] name="log"
      arguments: CallExpression[605,617]
        callee: MemberExpression[605,615]
          object: Identifier[605,610] name="names"
          property: Identifier[611,615] name="join"
```

## prints {"mode":"beautify"}: code

```
const names = [];
const big = () => {
  names.push("big");
  return BigInt(1);
};
function attempt(run) {
  try {
    run();
    names.push("none");
  } catch (error) {
    names.push(error.name);
  }
}
attempt(() => {
  +function (first) {
    return first;
  }(1, big());
});
attempt(() => {
  names.push("before"),
  +function (first) {
    return first;
  }(1, big());
});
attempt(() => {
  +function () {
    return big();
  }();
});
attempt(() => {
  -function () {
    return 1;
  }(Symbol("passed"));
});
console.log(names.join());
```

## prints {"mode":"minify"}: code

```
const names=[];const big=()=>{names.push("big");return BigInt(1)};function attempt(run){try{run();names.push("none")}catch(error){names.push(error.name)}}attempt(()=>{+function(first){return first}(1,big())});attempt(()=>{names.push("before"),+function(first){return first}(1,big())});attempt(()=>{+function(){return big()}()});attempt(()=>{-function(){return 1}(Symbol("passed"))});console.log(names.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
const names=[],big=()=>(names.push("big"),BigInt(1));function attempt(t){try{t(),names.push("none")}catch(t){names.push(t.name)}}attempt(()=>{big()}),attempt(()=>{names.push("before"),big()}),attempt(()=>{+big()}),attempt(()=>{Symbol("passed")}),console.log(names.join());
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
let n=[],t=()=>(n.push(`big`),BigInt(1));function o(t){try{t(),n.push(`none`)}catch(t){n.push(t.name)}}o(()=>{t()}),o(()=>{n.push(`before`),t()}),o(()=>{+t()}),o(()=>{}),console.log(n.join());
```

## prints {"mode":"copy"}: code

```
// An operator nobody reads goes with the call it converts: what the call was
// passed must not take its place.
const names = [];
const big = () => {
	names.push("big");
	return BigInt(1);
};
function attempt(run) {
	try {
		run();
		names.push("none");
	} catch (error) {
		names.push(error.name);
	}
}
attempt(() => {
	+(function (first) { return first; })(1, big());
});
attempt(() => {
	names.push("before"), +(function (first) { return first; })(1, big());
});
attempt(() => {
	+(function () { return big(); })();
});
attempt(() => {
	-(function () { return 1; })(Symbol("passed"));
});
console.log(names.join());

```
