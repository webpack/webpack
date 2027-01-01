## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] *[27,28] name[29,34] ([34,35] )[35,36] {[37,38] try[40,43] {[44,45] name[46,51] num[52,53] ;[53,54] name[55,60] num[61,62] ;[62,63] return[64,70] string[71,78|72,77]="inner" ;[78,79] }[80,81] finally[83,90] {[91,92] name[93,99] .[99,100] name[100,104] ([104,105] string[105,120|106,119]="inner finally" )[120,121] ;[121,122] name[123,128] string[129,138|130,137]="cleanup" ;[138,139] }[140,141] }[142,143] function[144,152] *[152,153] name[154,159] ([159,160] )[160,161] {[162,163] try[165,168] {[169,170] return[171,177] name[178,183] *[183,184] name[185,190] ([190,191] )[191,192] ;[192,193] }[194,195] finally[197,204] {[205,206] name[207,213] .[213,214] name[214,218] ([218,219] string[219,234|220,233]="outer finally" )[234,235] ;[235,236] }[237,238] }[239,240] name[241,244] name[245,253] =[254,255] name[256,261] ([261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,281] .[281,282] name[282,291] ([291,292] name[292,300] .[300,301] name[301,305] ([305,306] )[306,307] )[307,308] ,[308,309] name[310,314] .[314,315] name[315,324] ([324,325] name[325,333] .[333,334] return[334,340] ([340,341] string[341,347|342,346]="done" )[347,348] )[348,349] )[349,350] ;[350,351] name[352,359] .[359,360] name[360,363] ([363,364] name[364,368] .[368,369] name[369,378] ([378,379] name[379,387] .[387,388] name[388,392] ([392,393] )[393,394] )[394,395] ,[395,396] name[397,401] .[401,402] name[402,411] ([411,412] name[412,420] .[420,421] name[421,425] ([425,426] )[426,427] )[427,428] ,[428,429] name[430,436] .[436,437] name[437,441] ([441,442] string[442,445|443,444]="|" )[445,446] )[446,447] ;[447,448] name[449,455] .[455,456] name[456,462] =[463,464] num[465,466] ;[466,467] name[468,476] =[477,478] name[479,484] ([484,485] )[485,486] ;[486,487] name[488,495] .[495,496] name[496,499] ([499,500] name[500,504] .[504,505] name[505,514] ([514,515] name[515,523] .[523,524] name[524,528] ([528,529] )[529,530] )[530,531] ,[531,532] name[533,537] .[537,538] name[538,547] ([547,548] name[548,556] .[556,557] throw[557,562] ([562,563] new[563,566] name[567,576] ([576,577] string[577,583|578,582]="body" )[583,584] )[584,585] )[585,586] )[586,587] ;[587,588] try[589,592] {[593,594] name[595,602] .[602,603] name[603,606] ([606,607] name[607,611] .[611,612] name[612,621] ([621,622] name[622,630] .[630,631] name[631,635] ([635,636] )[636,637] )[637,638] )[638,639] ;[639,640] }[641,642] catch[643,648] ([649,650] name[650,655] )[655,656] {[657,658] name[659,666] .[666,667] name[667,670] ([670,671] name[671,676] .[676,677] name[677,681] )[681,682] ;[682,683] }[684,685] name[686,693] .[693,694] name[694,697] ([697,698] name[698,704] .[704,705] name[705,709] ([709,710] string[710,713|711,712]="|" )[713,714] ,[714,715] name[716,720] .[720,721] name[721,730] ([730,731] name[731,739] .[739,740] name[740,744] ([744,745] )[745,746] )[746,747] )[747,748] ;[748,749] end=750
```

## parses: tree

```
Program[0,750] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,143] generator
    id: Identifier[29,34] name="inner"
    body: BlockStatement[37,143]
      body: TryStatement[40,141]
        block: BlockStatement[44,81]
          body[0]: ExpressionStatement[46,54]
            expression: YieldExpression[46,53]
              argument: Literal[52,53] value=1 raw="1"
          body[1]: ExpressionStatement[55,63]
            expression: YieldExpression[55,62]
              argument: Literal[61,62] value=2 raw="2"
          body[2]: ReturnStatement[64,79]
            argument: Literal[71,78] value="inner" raw="\"inner\""
        finalizer: BlockStatement[91,141]
          body[0]: ExpressionStatement[93,122]
            expression: CallExpression[93,121]
              callee: MemberExpression[93,104]
                object: Identifier[93,99] name="events"
                property: Identifier[100,104] name="push"
              arguments: Literal[105,120] value="inner finally" raw="\"inner finally\""
          body[1]: ExpressionStatement[123,139]
            expression: YieldExpression[123,138]
              argument: Literal[129,138] value="cleanup" raw="\"cleanup\""
  body[2]: FunctionDeclaration[144,240] generator
    id: Identifier[154,159] name="outer"
    body: BlockStatement[162,240]
      body: TryStatement[165,238]
        block: BlockStatement[169,195]
          body: ReturnStatement[171,193]
            argument: YieldExpression[178,192] delegate
              argument: CallExpression[185,192]
                callee: Identifier[185,190] name="inner"
        finalizer: BlockStatement[205,238]
          body: ExpressionStatement[207,236]
            expression: CallExpression[207,235]
              callee: MemberExpression[207,218]
                object: Identifier[207,213] name="events"
                property: Identifier[214,218] name="push"
              arguments: Literal[219,234] value="outer finally" raw="\"outer finally\""
  body[3]: VariableDeclaration[241,264] kind="let"
    declarations: VariableDeclarator[245,263]
      id: Identifier[245,253] name="iterator"
      init: CallExpression[256,263]
        callee: Identifier[256,261] name="outer"
  body[4]: ExpressionStatement[265,351]
    expression: CallExpression[265,350]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments[0]: CallExpression[277,308]
        callee: MemberExpression[277,291]
          object: Identifier[277,281] name="JSON"
          property: Identifier[282,291] name="stringify"
        arguments: CallExpression[292,307]
          callee: MemberExpression[292,305]
            object: Identifier[292,300] name="iterator"
            property: Identifier[301,305] name="next"
      arguments[1]: CallExpression[310,349]
        callee: MemberExpression[310,324]
          object: Identifier[310,314] name="JSON"
          property: Identifier[315,324] name="stringify"
        arguments: CallExpression[325,348]
          callee: MemberExpression[325,340]
            object: Identifier[325,333] name="iterator"
            property: Identifier[334,340] name="return"
          arguments: Literal[341,347] value="done" raw="\"done\""
  body[5]: ExpressionStatement[352,448]
    expression: CallExpression[352,447]
      callee: MemberExpression[352,363]
        object: Identifier[352,359] name="console"
        property: Identifier[360,363] name="log"
      arguments[0]: CallExpression[364,395]
        callee: MemberExpression[364,378]
          object: Identifier[364,368] name="JSON"
          property: Identifier[369,378] name="stringify"
        arguments: CallExpression[379,394]
          callee: MemberExpression[379,392]
            object: Identifier[379,387] name="iterator"
            property: Identifier[388,392] name="next"
      arguments[1]: CallExpression[397,428]
        callee: MemberExpression[397,411]
          object: Identifier[397,401] name="JSON"
          property: Identifier[402,411] name="stringify"
        arguments: CallExpression[412,427]
          callee: MemberExpression[412,425]
            object: Identifier[412,420] name="iterator"
            property: Identifier[421,425] name="next"
      arguments[2]: CallExpression[430,446]
        callee: MemberExpression[430,441]
          object: Identifier[430,436] name="events"
          property: Identifier[437,441] name="join"
        arguments: Literal[442,445] value="|" raw="\"|\""
  body[6]: ExpressionStatement[449,467]
    expression: AssignmentExpression[449,466] operator="="
      left: MemberExpression[449,462]
        object: Identifier[449,455] name="events"
        property: Identifier[456,462] name="length"
      right: Literal[465,466] value=0 raw="0"
  body[7]: ExpressionStatement[468,487]
    expression: AssignmentExpression[468,486] operator="="
      left: Identifier[468,476] name="iterator"
      right: CallExpression[479,486]
        callee: Identifier[479,484] name="outer"
  body[8]: ExpressionStatement[488,588]
    expression: CallExpression[488,587]
      callee: MemberExpression[488,499]
        object: Identifier[488,495] name="console"
        property: Identifier[496,499] name="log"
      arguments[0]: CallExpression[500,531]
        callee: MemberExpression[500,514]
          object: Identifier[500,504] name="JSON"
          property: Identifier[505,514] name="stringify"
        arguments: CallExpression[515,530]
          callee: MemberExpression[515,528]
            object: Identifier[515,523] name="iterator"
            property: Identifier[524,528] name="next"
      arguments[1]: CallExpression[533,586]
        callee: MemberExpression[533,547]
          object: Identifier[533,537] name="JSON"
          property: Identifier[538,547] name="stringify"
        arguments: CallExpression[548,585]
          callee: MemberExpression[548,562]
            object: Identifier[548,556] name="iterator"
            property: Identifier[557,562] name="throw"
          arguments: NewExpression[563,584]
            callee: Identifier[567,576] name="TypeError"
            arguments: Literal[577,583] value="body" raw="\"body\""
  body[9]: TryStatement[589,685]
    block: BlockStatement[593,642]
      body: ExpressionStatement[595,640]
        expression: CallExpression[595,639]
          callee: MemberExpression[595,606]
            object: Identifier[595,602] name="console"
            property: Identifier[603,606] name="log"
          arguments: CallExpression[607,638]
            callee: MemberExpression[607,621]
              object: Identifier[607,611] name="JSON"
              property: Identifier[612,621] name="stringify"
            arguments: CallExpression[622,637]
              callee: MemberExpression[622,635]
                object: Identifier[622,630] name="iterator"
                property: Identifier[631,635] name="next"
    handler: CatchClause[643,685]
      param: Identifier[650,655] name="error"
      body: BlockStatement[657,685]
        body: ExpressionStatement[659,683]
          expression: CallExpression[659,682]
            callee: MemberExpression[659,670]
              object: Identifier[659,666] name="console"
              property: Identifier[667,670] name="log"
            arguments: MemberExpression[671,681]
              object: Identifier[671,676] name="error"
              property: Identifier[677,681] name="name"
  body[10]: ExpressionStatement[686,749]
    expression: CallExpression[686,748]
      callee: MemberExpression[686,697]
        object: Identifier[686,693] name="console"
        property: Identifier[694,697] name="log"
      arguments[0]: CallExpression[698,714]
        callee: MemberExpression[698,709]
          object: Identifier[698,704] name="events"
          property: Identifier[705,709] name="join"
        arguments: Literal[710,713] value="|" raw="\"|\""
      arguments[1]: CallExpression[716,747]
        callee: MemberExpression[716,730]
          object: Identifier[716,720] name="JSON"
          property: Identifier[721,730] name="stringify"
        arguments: CallExpression[731,746]
          callee: MemberExpression[731,744]
            object: Identifier[731,739] name="iterator"
            property: Identifier[740,744] name="next"
```

## prints {"mode":"beautify"}: code

```
const events = [];
function* inner() {
  try {
    yield 1;
    yield 2;
    return "inner";
  } finally {
    events.push("inner finally");
    yield "cleanup";
  }
}
function* outer() {
  try {
    return yield* inner();
  } finally {
    events.push("outer finally");
  }
}
let iterator = outer();
console.log(
  JSON.stringify(iterator.next()),
  JSON.stringify(iterator.return("done"))
);
console.log(
  JSON.stringify(iterator.next()),
  JSON.stringify(iterator.next()),
  events.join("|")
);
events.length = 0;
iterator = outer();
console.log(
  JSON.stringify(iterator.next()),
  JSON.stringify(iterator.throw(new TypeError("body")))
);
try {
  console.log(JSON.stringify(iterator.next()));
} catch (error) {
  console.log(error.name);
}
console.log(events.join("|"), JSON.stringify(iterator.next()));
```

## prints {"mode":"minify"}: code

```
const events=[];function*inner(){try{yield 1;yield 2;return"inner"}finally{events.push("inner finally");yield"cleanup"}}function*outer(){try{return yield*inner()}finally{events.push("outer finally")}}let iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.return("done")));console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.next()),events.join("|"));events.length=0;iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.throw(new TypeError("body"))));try{console.log(JSON.stringify(iterator.next()))}catch(error){console.log(error.name)}console.log(events.join("|"),JSON.stringify(iterator.next()));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
const events=[];function*inner(){try{yield 1;yield 2;return"inner"}finally{events.push("inner finally");yield"cleanup"}}function*outer(){try{return yield*inner()}finally{events.push("outer finally")}}let iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.return("done")));console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.next()),events.join("|"));events.length=0;iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.throw(new TypeError("body"))));try{console.log(JSON.stringify(iterator.next()))}catch(error){console.log(error.name)}console.log(events.join("|"),JSON.stringify(iterator.next()));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
const events=[];function*inner(){try{return yield 1,yield 2,"inner"}finally{events.push("inner finally"),yield"cleanup"}}function*outer(){try{return yield*inner()}finally{events.push("outer finally")}}let iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.return("done")));console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.next()),events.join("|"));events.length=0;iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.throw(TypeError("body"))));try{console.log(JSON.stringify(iterator.next()))}catch(error){console.log(error.name)}console.log(events.join("|"),JSON.stringify(iterator.next()));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let o=[];function*r(){try{return yield*function*(){try{return yield 1,yield 2,"inner"}finally{o.push("inner finally"),yield"cleanup"}}()}finally{o.push("outer finally")}}let t=r();console.log(JSON.stringify(t.next()),JSON.stringify(t.return("done")));console.log(JSON.stringify(t.next()),JSON.stringify(t.next()),o.join("|"));o.length=0;t=r();console.log(JSON.stringify(t.next()),JSON.stringify(t.throw(TypeError("body"))));try{console.log(JSON.stringify(t.next()))}catch(o){console.log(o.name)}console.log(o.join("|"),JSON.stringify(t.next()));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
const events=[];function*inner(){try{return yield 1,yield 2,"inner"}finally{events.push("inner finally"),yield"cleanup"}}function*outer(){try{return yield*inner()}finally{events.push("outer finally")}}let iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.return("done")));console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.next()),events.join("|"));events.length=0;iterator=outer();console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.throw(TypeError("body"))));try{console.log(JSON.stringify(iterator.next()))}catch(error){console.log(error.name)}console.log(events.join("|"),JSON.stringify(iterator.next()));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
const events=[]
function*inner(){try{yield 1
yield 2
return"inner"}finally{events.push("inner finally")
yield"cleanup"}}function*outer(){try{return yield*inner()}finally{events.push("outer finally")}}let iterator=outer()
console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.return("done")))
console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.next()),events.join("|"))
events.length=0
iterator=outer()
console.log(JSON.stringify(iterator.next()),JSON.stringify(iterator.throw(TypeError("body"))))
try{console.log(JSON.stringify(iterator.next()))}catch(t){console.log(t.name)}console.log(events.join("|"),JSON.stringify(iterator.next()))

```

## prints {"mode":"copy"}: code

```
const events = [];
function* inner() {
	try { yield 1; yield 2; return "inner"; }
	finally { events.push("inner finally"); yield "cleanup"; }
}
function* outer() {
	try { return yield* inner(); }
	finally { events.push("outer finally"); }
}
let iterator = outer();
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.return("done")));
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.next()), events.join("|"));
events.length = 0;
iterator = outer();
console.log(JSON.stringify(iterator.next()), JSON.stringify(iterator.throw(new TypeError("body"))));
try { console.log(JSON.stringify(iterator.next())); } catch (error) { console.log(error.name); }
console.log(events.join("|"), JSON.stringify(iterator.next()));

```
