## tokenizes: tokens

```
var[0,3] name[4,13] =[13,14] [[14,15] ][15,16] ;[16,17] function[18,26] name[27,32] ([32,33] name[33,38] )[38,39] {[39,40] for[40,43] ([43,44] var[44,47] name[48,52] name[53,55] name[56,61] )[61,62] {[62,63] }[63,64] for[64,67] ([67,68] name[68,71] name[72,77] name[78,80] name[81,86] )[86,87] {[87,88] }[88,89] for[89,92] ([92,93] const[93,98] name[99,105] name[106,108] name[109,114] )[114,115] {[115,116] }[116,117] }[117,118] function[119,127] name[128,136] ([136,137] name[137,142] )[142,143] {[143,144] for[144,147] ([147,148] var[148,151] name[152,156] name[157,159] name[160,165] )[165,166] {[166,167] }[167,168] for[168,171] ([171,172] name[172,175] name[176,181] name[182,184] name[185,190] )[190,191] {[191,192] }[192,193] return[193,199] name[200,204] }[204,205] function[206,214] name[215,223] ([223,224] name[224,229] )[229,230] {[230,231] for[231,234] ([234,235] var[235,238] name[239,243] name[244,246] name[247,252] )[252,253] {[253,254] }[254,255] for[255,258] ([258,259] name[259,262] name[263,268] name[269,271] name[272,277] )[277,278] {[278,279] name[279,288] .[288,289] name[289,293] ([293,294] ([294,295] )[295,296] =>[296,298] name[298,303] )[303,304] }[304,305] }[305,306] function[307,315] name[316,324] ([324,325] name[325,330] ,[330,331] name[331,336] )[336,337] {[337,338] for[338,341] ([341,342] var[342,345] name[346,350] name[351,353] name[354,359] )[359,360] {[360,361] }[361,362] for[362,365] ([365,366] name[366,369] name[370,375] name[376,378] name[379,384] )[384,385] {[385,386] }[386,387] }[387,388] function[389,397] name[398,404] ([404,405] name[405,410] )[410,411] {[411,412] for[412,415] ([415,416] var[416,419] name[420,424] name[425,427] name[428,433] )[433,434] {[434,435] }[435,436] for[436,439] ([439,440] name[440,443] name[444,449] name[450,452] name[453,458] )[458,459] {[459,460] }[460,461] return[461,467] name[468,472] ([472,473] string[473,479|474,478]="peer" )[479,480] }[480,481] name[482,487] ([487,488] [[488,489] num[489,490] ,[490,491] num[491,492] ][492,493] )[493,494] ;[494,495] name[495,502] .[502,503] name[503,506] ([506,507] string[507,513|508,512]="peer" ,[513,514] name[514,522] ([522,523] [[523,524] num[524,525] ,[525,526] num[526,527] ][527,528] )[528,529] )[529,530] ;[530,531] name[531,539] ([539,540] [[540,541] num[541,542] ,[542,543] num[543,544] ][544,545] )[545,546] ;[546,547] name[547,554] .[554,555] name[555,558] ([558,559] string[559,569|560,568]="captures" ,[569,570] name[570,579] [[579,580] num[580,581] ][581,582] ([582,583] )[583,584] ,[584,585] name[585,594] [[594,595] num[595,596] ][596,597] ([597,598] )[598,599] )[599,600] ;[600,601] name[601,609] ([609,610] [[610,611] num[611,612] ][612,613] ,[613,614] [[614,615] num[615,616] ][616,617] )[617,618] ;[618,619] name[619,626] .[626,627] name[627,630] ([630,631] string[631,637|632,636]="eval" ,[637,638] name[638,644] ([644,645] [[645,646] num[646,647] ,[647,648] num[648,649] ][649,650] )[650,651] )[651,652] ;[652,653] end=654
```

## parses: tree

```
Program[0,654] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,13] name="callbacks"
      init: ArrayExpression[14,16]
  body[1]: FunctionDeclaration[18,118]
    id: Identifier[27,32] name="empty"
    params: Identifier[33,38] name="input"
    body: BlockStatement[39,118]
      body[0]: ForOfStatement[40,64]
        left: VariableDeclaration[44,52] kind="var"
          declarations: VariableDeclarator[48,52]
            id: Identifier[48,52] name="peer"
        right: Identifier[56,61] name="input"
        body: BlockStatement[62,64]
      body[1]: ForOfStatement[64,89]
        left: VariableDeclaration[68,77] kind="let"
          declarations: VariableDeclarator[72,77]
            id: Identifier[72,77] name="first"
        right: Identifier[81,86] name="input"
        body: BlockStatement[87,89]
      body[2]: ForOfStatement[89,117]
        left: VariableDeclaration[93,105] kind="const"
          declarations: VariableDeclarator[99,105]
            id: Identifier[99,105] name="second"
        right: Identifier[109,114] name="input"
        body: BlockStatement[115,117]
  body[2]: FunctionDeclaration[119,205]
    id: Identifier[128,136] name="readPeer"
    params: Identifier[137,142] name="input"
    body: BlockStatement[143,205]
      body[0]: ForOfStatement[144,168]
        left: VariableDeclaration[148,156] kind="var"
          declarations: VariableDeclarator[152,156]
            id: Identifier[152,156] name="peer"
        right: Identifier[160,165] name="input"
        body: BlockStatement[166,168]
      body[1]: ForOfStatement[168,193]
        left: VariableDeclaration[172,181] kind="let"
          declarations: VariableDeclarator[176,181]
            id: Identifier[176,181] name="first"
        right: Identifier[185,190] name="input"
        body: BlockStatement[191,193]
      body[2]: ReturnStatement[193,204]
        argument: Identifier[200,204] name="peer"
  body[3]: FunctionDeclaration[206,306]
    id: Identifier[215,223] name="captures"
    params: Identifier[224,229] name="input"
    body: BlockStatement[230,306]
      body[0]: ForOfStatement[231,255]
        left: VariableDeclaration[235,243] kind="var"
          declarations: VariableDeclarator[239,243]
            id: Identifier[239,243] name="peer"
        right: Identifier[247,252] name="input"
        body: BlockStatement[253,255]
      body[1]: ForOfStatement[255,305]
        left: VariableDeclaration[259,268] kind="let"
          declarations: VariableDeclarator[263,268]
            id: Identifier[263,268] name="first"
        right: Identifier[272,277] name="input"
        body: BlockStatement[278,305]
          body: ExpressionStatement[279,304]
            expression: CallExpression[279,304]
              callee: MemberExpression[279,293]
                object: Identifier[279,288] name="callbacks"
                property: Identifier[289,293] name="push"
              arguments: ArrowFunctionExpression[294,303] expression
                body: Identifier[298,303] name="first"
  body[4]: FunctionDeclaration[307,388]
    id: Identifier[316,324] name="distinct"
    params[0]: Identifier[325,330] name="input"
    params[1]: Identifier[331,336] name="other"
    body: BlockStatement[337,388]
      body[0]: ForOfStatement[338,362]
        left: VariableDeclaration[342,350] kind="var"
          declarations: VariableDeclarator[346,350]
            id: Identifier[346,350] name="peer"
        right: Identifier[354,359] name="input"
        body: BlockStatement[360,362]
      body[1]: ForOfStatement[362,387]
        left: VariableDeclaration[366,375] kind="let"
          declarations: VariableDeclarator[370,375]
            id: Identifier[370,375] name="first"
        right: Identifier[379,384] name="other"
        body: BlockStatement[385,387]
  body[5]: FunctionDeclaration[389,481]
    id: Identifier[398,404] name="pinned"
    params: Identifier[405,410] name="input"
    body: BlockStatement[411,481]
      body[0]: ForOfStatement[412,436]
        left: VariableDeclaration[416,424] kind="var"
          declarations: VariableDeclarator[420,424]
            id: Identifier[420,424] name="peer"
        right: Identifier[428,433] name="input"
        body: BlockStatement[434,436]
      body[1]: ForOfStatement[436,461]
        left: VariableDeclaration[440,449] kind="let"
          declarations: VariableDeclarator[444,449]
            id: Identifier[444,449] name="first"
        right: Identifier[453,458] name="input"
        body: BlockStatement[459,461]
      body[2]: ReturnStatement[461,480]
        argument: CallExpression[468,480]
          callee: Identifier[468,472] name="eval"
          arguments: Literal[473,479] value="peer" raw="\"peer\""
  body[6]: ExpressionStatement[482,495]
    expression: CallExpression[482,494]
      callee: Identifier[482,487] name="empty"
      arguments: ArrayExpression[488,493]
        elements[0]: Literal[489,490] value=1 raw="1"
        elements[1]: Literal[491,492] value=2 raw="2"
  body[7]: ExpressionStatement[495,531]
    expression: CallExpression[495,530]
      callee: MemberExpression[495,506]
        object: Identifier[495,502] name="console"
        property: Identifier[503,506] name="log"
      arguments[0]: Literal[507,513] value="peer" raw="\"peer\""
      arguments[1]: CallExpression[514,529]
        callee: Identifier[514,522] name="readPeer"
        arguments: ArrayExpression[523,528]
          elements[0]: Literal[524,525] value=1 raw="1"
          elements[1]: Literal[526,527] value=2 raw="2"
  body[8]: ExpressionStatement[531,547]
    expression: CallExpression[531,546]
      callee: Identifier[531,539] name="captures"
      arguments: ArrayExpression[540,545]
        elements[0]: Literal[541,542] value=3 raw="3"
        elements[1]: Literal[543,544] value=4 raw="4"
  body[9]: ExpressionStatement[547,601]
    expression: CallExpression[547,600]
      callee: MemberExpression[547,558]
        object: Identifier[547,554] name="console"
        property: Identifier[555,558] name="log"
      arguments[0]: Literal[559,569] value="captures" raw="\"captures\""
      arguments[1]: CallExpression[570,584]
        callee: MemberExpression[570,582] computed
          object: Identifier[570,579] name="callbacks"
          property: Literal[580,581] value=0 raw="0"
      arguments[2]: CallExpression[585,599]
        callee: MemberExpression[585,597] computed
          object: Identifier[585,594] name="callbacks"
          property: Literal[595,596] value=1 raw="1"
  body[10]: ExpressionStatement[601,619]
    expression: CallExpression[601,618]
      callee: Identifier[601,609] name="distinct"
      arguments[0]: ArrayExpression[610,613]
        elements: Literal[611,612] value=1 raw="1"
      arguments[1]: ArrayExpression[614,617]
        elements: Literal[615,616] value=2 raw="2"
  body[11]: ExpressionStatement[619,653]
    expression: CallExpression[619,652]
      callee: MemberExpression[619,630]
        object: Identifier[619,626] name="console"
        property: Identifier[627,630] name="log"
      arguments[0]: Literal[631,637] value="eval" raw="\"eval\""
      arguments[1]: CallExpression[638,651]
        callee: Identifier[638,644] name="pinned"
        arguments: ArrayExpression[645,650]
          elements[0]: Literal[646,647] value=5 raw="5"
          elements[1]: Literal[648,649] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
var callbacks = [];
function empty(input) {
  for (var peer of input) {}
  for (let first of input) {}
  for (const second of input) {}
}
function readPeer(input) {
  for (var peer of input) {}
  for (let first of input) {}
  return peer;
}
function captures(input) {
  for (var peer of input) {}
  for (let first of input) {
    callbacks.push(() => first);
  }
}
function distinct(input, other) {
  for (var peer of input) {}
  for (let first of other) {}
}
function pinned(input) {
  for (var peer of input) {}
  for (let first of input) {}
  return eval("peer");
}
empty([1, 2]);
console.log("peer", readPeer([1, 2]));
captures([3, 4]);
console.log("captures", callbacks[0](), callbacks[1]());
distinct([1], [2]);
console.log("eval", pinned([5, 6]));
```

## prints {"mode":"minify"}: code

```
var callbacks=[];function empty(input){for(var peer of input){}for(let first of input){}for(const second of input){}}function readPeer(input){for(var peer of input){}for(let first of input){}return peer}function captures(input){for(var peer of input){}for(let first of input){callbacks.push(()=>first)}}function distinct(input,other){for(var peer of input){}for(let first of other){}}function pinned(input){for(var peer of input){}for(let first of input){}return eval("peer")}empty([1,2]);console.log("peer",readPeer([1,2]));captures([3,4]);console.log("captures",callbacks[0](),callbacks[1]());distinct([1],[2]);console.log("eval",pinned([5,6]));
```

## prints {"mode":"minify","ecma":2020,"module":false,"sourceType":"script","mangle":true,"compress":{"ecma":2020}}: code

```
var callbacks=[];function empty(o){for(var e of o);for(let e of o);for(let e of o);}function readPeer(o){for(var e of o);for(let e of o);return e}function captures(o){for(var e of o);for(let e of o)callbacks.push(()=>e)}function distinct(o,e){for(var r of o);for(let o of e);}function pinned(input){for(var peer of input);for(let o of input);return eval(`peer`)}empty([1,2]),console.log(`peer`,readPeer([1,2])),captures([3,4]),console.log(`captures`,callbacks[0](),callbacks[1]()),distinct([1],[2]),console.log(`eval`,pinned([5,6]));
```

## prints {"mode":"copy"}: code

```
var callbacks=[];
function empty(input){for(var peer of input){}for(let first of input){}for(const second of input){}}
function readPeer(input){for(var peer of input){}for(let first of input){}return peer}
function captures(input){for(var peer of input){}for(let first of input){callbacks.push(()=>first)}}
function distinct(input,other){for(var peer of input){}for(let first of other){}}
function pinned(input){for(var peer of input){}for(let first of input){}return eval("peer")}
empty([1,2]);console.log("peer",readPeer([1,2]));captures([3,4]);console.log("captures",callbacks[0](),callbacks[1]());distinct([1],[2]);console.log("eval",pinned([5,6]));

```
