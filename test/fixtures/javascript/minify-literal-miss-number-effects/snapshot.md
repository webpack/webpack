## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] )[30,31] {[32,33] name[34,39] .[39,40] name[40,44] ([44,45] string[45,51|46,50]="item" )[51,52] ;[52,53] return[54,60] num[61,62] ;[62,63] }[64,65] function[66,74] name[75,78] ([78,79] )[79,80] {[81,82] name[83,88] .[88,89] name[89,93] ([93,94] string[94,99|95,98]="key" )[99,100] ;[100,101] return[102,108] string[109,117|110,116]="absent" ;[117,118] }[119,120] name[121,128] .[128,129] name[129,132] ([132,133] [[133,134] name[134,138] ([138,139] )[139,140] ][140,141] .[141,142] name[142,149] +/-[150,151] num[152,153] ,[153,154] [[155,156] num[156,157] ][157,158] [[158,159] ([159,160] name[160,165] .[165,166] name[166,170] ([170,171] string[171,181|172,180]="computed" )[181,182] ,[182,183] string[184,192|185,191]="absent" )[192,193] ][193,194] +/-[195,196] num[197,198] )[198,199] ;[199,200] name[201,208] .[208,209] name[209,212] ([212,213] [[213,214] num[214,215] ][215,216] [[216,217] name[217,220] ([220,221] )[221,222] ][222,223] +/-[224,225] num[226,227] ,[227,228] [[229,230] num[230,231] ][231,232] .[232,233] name[233,242] ==/!=/===/!==[243,246] name[247,252] .[252,253] name[253,262] )[262,263] ;[263,264] var[265,268] name[269,274] =[275,276] {[277,278] name[279,286] :[286,287] function[288,296] ([297,298] )[298,299] {[300,301] name[302,307] .[307,308] name[308,312] ([312,313] string[313,320|314,319]="proto" )[320,321] ;[321,322] return[323,329] num[330,331] ;[331,332] }[333,334] }[335,336] ;[336,337] name[338,345] .[345,346] name[346,349] ([349,350] ([350,351] {[351,352] name[353,362] :[362,363] name[364,369] }[370,371] )[371,372] .[372,373] name[373,382] +/-[383,384] num[385,386] )[386,387] ;[387,388] name[389,394] .[394,395] name[395,404] .[404,405] name[405,412] =[413,414] num[415,416] ;[416,417] name[418,425] .[425,426] name[426,429] ([429,430] [[430,431] num[431,432] ][432,433] .[433,434] name[434,441] +/-[442,443] num[444,445] )[445,446] ;[446,447] delete[448,454] name[455,460] .[460,461] name[461,470] .[470,471] name[471,478] ;[478,479] name[480,487] .[487,488] name[488,491] ([491,492] name[492,497] .[497,498] name[498,502] ([502,503] string[503,506|504,505]="," )[506,507] )[507,508] ;[508,509] end=510
```

## parses: tree

```
Program[0,510] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,65]
    id: Identifier[25,29] name="side"
    body: BlockStatement[32,65]
      body[0]: ExpressionStatement[34,53]
        expression: CallExpression[34,52]
          callee: MemberExpression[34,44]
            object: Identifier[34,39] name="trace"
            property: Identifier[40,44] name="push"
          arguments: Literal[45,51] value="item" raw="\"item\""
      body[1]: ReturnStatement[54,63]
        argument: Literal[61,62] value=2 raw="2"
  body[2]: FunctionDeclaration[66,120]
    id: Identifier[75,78] name="key"
    body: BlockStatement[81,120]
      body[0]: ExpressionStatement[83,101]
        expression: CallExpression[83,100]
          callee: MemberExpression[83,93]
            object: Identifier[83,88] name="trace"
            property: Identifier[89,93] name="push"
          arguments: Literal[94,99] value="key" raw="\"key\""
      body[1]: ReturnStatement[102,118]
        argument: Literal[109,117] value="absent" raw="\"absent\""
  body[3]: ExpressionStatement[121,200]
    expression: CallExpression[121,199]
      callee: MemberExpression[121,132]
        object: Identifier[121,128] name="console"
        property: Identifier[129,132] name="log"
      arguments[0]: BinaryExpression[133,153] operator="+"
        left: MemberExpression[133,149]
          object: ArrayExpression[133,141]
            elements: CallExpression[134,140]
              callee: Identifier[134,138] name="side"
          property: Identifier[142,149] name="missing"
        right: Literal[152,153] value=1 raw="1"
      arguments[1]: BinaryExpression[155,198] operator="+"
        left: MemberExpression[155,194] computed
          object: ArrayExpression[155,158]
            elements: Literal[156,157] value=1 raw="1"
          property: SequenceExpression[160,192]
            expressions[0]: CallExpression[160,182]
              callee: MemberExpression[160,170]
                object: Identifier[160,165] name="trace"
                property: Identifier[166,170] name="push"
              arguments: Literal[171,181] value="computed" raw="\"computed\""
            expressions[1]: Literal[184,192] value="absent" raw="\"absent\""
        right: Literal[197,198] value=1 raw="1"
  body[4]: ExpressionStatement[201,264]
    expression: CallExpression[201,263]
      callee: MemberExpression[201,212]
        object: Identifier[201,208] name="console"
        property: Identifier[209,212] name="log"
      arguments[0]: BinaryExpression[213,227] operator="+"
        left: MemberExpression[213,223] computed
          object: ArrayExpression[213,216]
            elements: Literal[214,215] value=1 raw="1"
          property: CallExpression[217,222]
            callee: Identifier[217,220] name="key"
        right: Literal[226,227] value=1 raw="1"
      arguments[1]: BinaryExpression[229,262] operator="==="
        left: MemberExpression[229,242]
          object: ArrayExpression[229,232]
            elements: Literal[230,231] value=1 raw="1"
          property: Identifier[233,242] name="__proto__"
        right: MemberExpression[247,262]
          object: Identifier[247,252] name="Array"
          property: Identifier[253,262] name="prototype"
  body[5]: VariableDeclaration[265,337] kind="var"
    declarations: VariableDeclarator[269,336]
      id: Identifier[269,274] name="proto"
      init: ObjectExpression[277,336]
        properties: Property[279,334] kind="init"
          key: Identifier[279,286] name="valueOf"
          value: FunctionExpression[288,334]
            body: BlockStatement[300,334]
              body[0]: ExpressionStatement[302,322]
                expression: CallExpression[302,321]
                  callee: MemberExpression[302,312]
                    object: Identifier[302,307] name="trace"
                    property: Identifier[308,312] name="push"
                  arguments: Literal[313,320] value="proto" raw="\"proto\""
              body[1]: ReturnStatement[323,332]
                argument: Literal[330,331] value=5 raw="5"
  body[6]: ExpressionStatement[338,388]
    expression: CallExpression[338,387]
      callee: MemberExpression[338,349]
        object: Identifier[338,345] name="console"
        property: Identifier[346,349] name="log"
      arguments: BinaryExpression[350,386] operator="+"
        left: MemberExpression[350,382]
          object: ObjectExpression[351,371]
            properties: Property[353,369] kind="init"
              key: Identifier[353,362] name="__proto__"
              value: Identifier[364,369] name="proto"
          property: Identifier[373,382] name="__proto__"
        right: Literal[385,386] value=1 raw="1"
  body[7]: ExpressionStatement[389,417]
    expression: AssignmentExpression[389,416] operator="="
      left: MemberExpression[389,412]
        object: MemberExpression[389,404]
          object: Identifier[389,394] name="Array"
          property: Identifier[395,404] name="prototype"
        property: Identifier[405,412] name="present"
      right: Literal[415,416] value=7 raw="7"
  body[8]: ExpressionStatement[418,447]
    expression: CallExpression[418,446]
      callee: MemberExpression[418,429]
        object: Identifier[418,425] name="console"
        property: Identifier[426,429] name="log"
      arguments: BinaryExpression[430,445] operator="+"
        left: MemberExpression[430,441]
          object: ArrayExpression[430,433]
            elements: Literal[431,432] value=1 raw="1"
          property: Identifier[434,441] name="present"
        right: Literal[444,445] value=1 raw="1"
  body[9]: ExpressionStatement[448,479]
    expression: UnaryExpression[448,478] prefix operator="delete"
      argument: MemberExpression[455,478]
        object: MemberExpression[455,470]
          object: Identifier[455,460] name="Array"
          property: Identifier[461,470] name="prototype"
        property: Identifier[471,478] name="present"
  body[10]: ExpressionStatement[480,509]
    expression: CallExpression[480,508]
      callee: MemberExpression[480,491]
        object: Identifier[480,487] name="console"
        property: Identifier[488,491] name="log"
      arguments: CallExpression[492,507]
        callee: MemberExpression[492,502]
          object: Identifier[492,497] name="trace"
          property: Identifier[498,502] name="join"
        arguments: Literal[503,506] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var trace = [];
function side() {
  trace.push("item");
  return 2;
}
function key() {
  trace.push("key");
  return "absent";
}
console.log([side()].missing + 1, [1][trace.push("computed"), "absent"] + 1);
console.log([1][key()] + 1, [1].__proto__ === Array.prototype);
var proto =
  {
    valueOf: function() {
      trace.push("proto");
      return 5;
    }
  };
console.log({ __proto__: proto }.__proto__ + 1);
Array.prototype.present = 7;
console.log([1].present + 1);
delete Array.prototype.present;
console.log(trace.join(","));
```

## prints {"mode":"minify"}: code

```
var trace=[];function side(){trace.push("item");return 2}function key(){trace.push("key");return"absent"}console.log([side()].missing+1,[1][trace.push("computed"),"absent"]+1);console.log([1][key()]+1,[1].__proto__===Array.prototype);var proto={valueOf:function(){trace.push("proto");return 5}};console.log({__proto__:proto}.__proto__+1);Array.prototype.present=7;console.log([1].present+1);delete Array.prototype.present;console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
var trace=[];function side(){trace.push("item");return 2}function key(){trace.push("key");return"absent"}console.log(void side()+1,[1][trace.push("computed"),"absent"]+1);console.log([1][key()]+1,[1].__proto__===Array.prototype);var proto={valueOf:function(){trace.push("proto");return 5}};console.log({__proto__:proto}.__proto__+1);Array.prototype.present=7;console.log([1].present+1);delete Array.prototype.present;console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var trace=[];function side(){return trace.push("item"),2}function key(){trace.push("key");return"absent"}console.log(void side()+1,[1][trace.push("computed"),"absent"]+1),console.log([1][key()]+1,[1].__proto__===Array.prototype);var proto={valueOf:function(){return trace.push("proto"),5}};console.log({__proto__:proto}.__proto__+1),Array.prototype.present=7,console.log([1].present+1),delete Array.prototype.present,console.log(trace.join(","));
```

## prints {"mode":"copy"}: code

```
var trace = [];
function side() { trace.push("item"); return 2; }
function key() { trace.push("key"); return "absent"; }
console.log([side()].missing + 1, [1][(trace.push("computed"), "absent")] + 1);
console.log([1][key()] + 1, [1].__proto__ === Array.prototype);
var proto = { valueOf: function () { trace.push("proto"); return 5; } };
console.log(({ __proto__: proto }).__proto__ + 1);
Array.prototype.present = 7;
console.log([1].present + 1);
delete Array.prototype.present;
console.log(trace.join(","));

```
