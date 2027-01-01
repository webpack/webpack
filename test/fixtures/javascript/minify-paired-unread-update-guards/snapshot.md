## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] ++/--[25,27] name[27,32] ;[32,33] name[34,39] ++/--[39,41] ;[41,42] return[43,49] name[50,55] ;[55,56] }[57,58] function[59,67] name[68,72] ([72,73] name[73,78] )[78,79] {[80,81] var[82,85] name[86,91] =[92,93] ++/--[94,96] name[96,101] ;[101,102] name[103,108] ++/--[108,110] ;[110,111] return[112,118] [[119,120] name[120,125] ,[125,126] name[127,132] ][132,133] ;[133,134] }[135,136] for[137,140] ([141,142] var[142,145] name[146,151] name[152,154] [[155,156] num[156,157] ,[157,158] num[159,161]=1n ,[161,162] name[163,169] ([169,170] string[170,173|171,172]="x" )[173,174] ][174,175] )[175,176] {[177,178] try[180,183] {[184,185] name[186,193] .[193,194] name[194,197] ([197,198] name[198,204] ([204,205] name[205,211] ([211,212] name[212,217] )[217,218] )[218,219] )[219,220] ;[220,221] }[222,223] catch[224,229] ([230,231] name[231,236] )[236,237] {[238,239] name[240,247] .[247,248] name[248,251] ([251,252] name[252,257] .[257,258] name[258,262] )[262,263] ;[263,264] }[265,266] try[268,271] {[272,273] name[274,281] .[281,282] name[282,285] ([285,286] name[286,292] ([292,293] name[293,297] ([297,298] name[298,303] )[303,304] )[304,305] )[305,306] ;[306,307] }[308,309] catch[310,315] ([316,317] name[317,322] )[322,323] {[324,325] name[326,333] .[333,334] name[334,337] ([337,338] name[338,343] .[343,344] name[344,348] )[348,349] ;[349,350] }[351,352] }[353,354] var[355,358] name[359,365] =[366,367] {[368,369] name[370,373] name[374,375] ([375,376] )[376,377] {[378,379] name[380,387] .[387,388] name[388,391] ([391,392] string[392,397|393,396]="get" )[397,398] ;[398,399] return[400,406] num[407,408] ;[408,409] }[410,411] ,[411,412] name[413,416] name[417,418] ([418,419] name[419,424] )[424,425] {[426,427] name[428,435] .[435,436] name[436,439] ([439,440] string[440,445|441,444]="set" ,[445,446] name[447,452] )[452,453] ;[453,454] }[455,456] }[457,458] ;[458,459] ++/--[460,462] name[462,468] .[468,469] name[469,470] ;[470,471] name[472,478] .[478,479] name[479,480] ++/--[480,482] ;[482,483] ([484,485] function[485,493] ([494,495] )[495,496] {[497,498] string[499,511|500,510]="use strict" ;[511,512] try[513,516] {[517,518] ++/--[519,521] name[521,529] ;[529,530] name[531,539] ++/--[539,541] ;[541,542] }[543,544] catch[545,550] ([551,552] name[552,557] )[557,558] {[559,560] name[561,568] .[568,569] name[569,572] ([572,573] name[573,578] .[578,579] name[579,583] )[583,584] ;[584,585] }[586,587] }[588,589] )[589,590] ([590,591] )[591,592] ;[592,593] end=594
```

## parses: tree

```
Program[0,594] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,15] name="unused"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,58]
      body[0]: ExpressionStatement[25,33]
        expression: UpdateExpression[25,32] prefix operator="++"
          argument: Identifier[27,32] name="value"
      body[1]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="--"
          argument: Identifier[34,39] name="value"
      body[2]: ReturnStatement[43,56]
        argument: Identifier[50,55] name="value"
  body[1]: FunctionDeclaration[59,136]
    id: Identifier[68,72] name="live"
    params: Identifier[73,78] name="value"
    body: BlockStatement[80,136]
      body[0]: VariableDeclaration[82,102] kind="var"
        declarations: VariableDeclarator[86,101]
          id: Identifier[86,91] name="first"
          init: UpdateExpression[94,101] prefix operator="++"
            argument: Identifier[96,101] name="value"
      body[1]: ExpressionStatement[103,111]
        expression: UpdateExpression[103,110] operator="--"
          argument: Identifier[103,108] name="value"
      body[2]: ReturnStatement[112,134]
        argument: ArrayExpression[119,133]
          elements[0]: Identifier[120,125] name="first"
          elements[1]: Identifier[127,132] name="value"
  body[2]: ForOfStatement[137,354]
    left: VariableDeclaration[142,151] kind="var"
      declarations: VariableDeclarator[146,151]
        id: Identifier[146,151] name="value"
    right: ArrayExpression[155,175]
      elements[0]: Literal[156,157] value=1 raw="1"
      elements[1]: Literal[159,161] value=1n raw="1n"
      elements[2]: CallExpression[163,174]
        callee: Identifier[163,169] name="Symbol"
        arguments: Literal[170,173] value="x" raw="\"x\""
    body: BlockStatement[177,354]
      body[0]: TryStatement[180,266]
        block: BlockStatement[184,223]
          body: ExpressionStatement[186,221]
            expression: CallExpression[186,220]
              callee: MemberExpression[186,197]
                object: Identifier[186,193] name="console"
                property: Identifier[194,197] name="log"
              arguments: CallExpression[198,219]
                callee: Identifier[198,204] name="String"
                arguments: CallExpression[205,218]
                  callee: Identifier[205,211] name="unused"
                  arguments: Identifier[212,217] name="value"
        handler: CatchClause[224,266]
          param: Identifier[231,236] name="error"
          body: BlockStatement[238,266]
            body: ExpressionStatement[240,264]
              expression: CallExpression[240,263]
                callee: MemberExpression[240,251]
                  object: Identifier[240,247] name="console"
                  property: Identifier[248,251] name="log"
                arguments: MemberExpression[252,262]
                  object: Identifier[252,257] name="error"
                  property: Identifier[258,262] name="name"
      body[1]: TryStatement[268,352]
        block: BlockStatement[272,309]
          body: ExpressionStatement[274,307]
            expression: CallExpression[274,306]
              callee: MemberExpression[274,285]
                object: Identifier[274,281] name="console"
                property: Identifier[282,285] name="log"
              arguments: CallExpression[286,305]
                callee: Identifier[286,292] name="String"
                arguments: CallExpression[293,304]
                  callee: Identifier[293,297] name="live"
                  arguments: Identifier[298,303] name="value"
        handler: CatchClause[310,352]
          param: Identifier[317,322] name="error"
          body: BlockStatement[324,352]
            body: ExpressionStatement[326,350]
              expression: CallExpression[326,349]
                callee: MemberExpression[326,337]
                  object: Identifier[326,333] name="console"
                  property: Identifier[334,337] name="log"
                arguments: MemberExpression[338,348]
                  object: Identifier[338,343] name="error"
                  property: Identifier[344,348] name="name"
  body[3]: VariableDeclaration[355,459] kind="var"
    declarations: VariableDeclarator[359,458]
      id: Identifier[359,365] name="record"
      init: ObjectExpression[368,458]
        properties[0]: Property[370,411] kind="get"
          key: Identifier[374,375] name="x"
          value: FunctionExpression[375,411]
            body: BlockStatement[378,411]
              body[0]: ExpressionStatement[380,399]
                expression: CallExpression[380,398]
                  callee: MemberExpression[380,391]
                    object: Identifier[380,387] name="console"
                    property: Identifier[388,391] name="log"
                  arguments: Literal[392,397] value="get" raw="\"get\""
              body[1]: ReturnStatement[400,409]
                argument: Literal[407,408] value=1 raw="1"
        properties[1]: Property[413,456] kind="set"
          key: Identifier[417,418] name="x"
          value: FunctionExpression[418,456]
            params: Identifier[419,424] name="value"
            body: BlockStatement[426,456]
              body: ExpressionStatement[428,454]
                expression: CallExpression[428,453]
                  callee: MemberExpression[428,439]
                    object: Identifier[428,435] name="console"
                    property: Identifier[436,439] name="log"
                  arguments[0]: Literal[440,445] value="set" raw="\"set\""
                  arguments[1]: Identifier[447,452] name="value"
  body[4]: ExpressionStatement[460,471]
    expression: UpdateExpression[460,470] prefix operator="++"
      argument: MemberExpression[462,470]
        object: Identifier[462,468] name="record"
        property: Identifier[469,470] name="x"
  body[5]: ExpressionStatement[472,483]
    expression: UpdateExpression[472,482] operator="--"
      argument: MemberExpression[472,480]
        object: Identifier[472,478] name="record"
        property: Identifier[479,480] name="x"
  body[6]: ExpressionStatement[484,593]
    expression: CallExpression[484,592]
      callee: FunctionExpression[485,589]
        body: BlockStatement[497,589]
          body[0]: ExpressionStatement[499,512] directive="use strict"
            expression: Literal[499,511] value="use strict" raw="\"use strict\""
          body[1]: TryStatement[513,587]
            block: BlockStatement[517,544]
              body[0]: ExpressionStatement[519,530]
                expression: UpdateExpression[519,529] prefix operator="++"
                  argument: Identifier[521,529] name="Infinity"
              body[1]: ExpressionStatement[531,542]
                expression: UpdateExpression[531,541] operator="--"
                  argument: Identifier[531,539] name="Infinity"
            handler: CatchClause[545,587]
              param: Identifier[552,557] name="error"
              body: BlockStatement[559,587]
                body: ExpressionStatement[561,585]
                  expression: CallExpression[561,584]
                    callee: MemberExpression[561,572]
                      object: Identifier[561,568] name="console"
                      property: Identifier[569,572] name="log"
                    arguments: MemberExpression[573,583]
                      object: Identifier[573,578] name="error"
                      property: Identifier[579,583] name="name"
```

## prints {"mode":"beautify"}: code

```
function unused(value) {
  ++value;
  value--;
  return value;
}
function live(value) {
  var first = ++value;
  value--;
  return [first, value];
}
for (var value of [1, 1n, Symbol("x")]) {
  try {
    console.log(String(unused(value)));
  } catch (error) {
    console.log(error.name);
  }
  try {
    console.log(String(live(value)));
  } catch (error) {
    console.log(error.name);
  }
}
var record = {
  get x() {
    console.log("get");
    return 1;
  },
  set x(value) {
    console.log("set", value);
  },
};
++record.x;
record.x--;
(
  function () {
    "use strict";
    try {
      ++Infinity;
      Infinity--;
    } catch (error) {
      console.log(error.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
function unused(value){++value;value--;return value}function live(value){var first=++value;value--;return[first,value]}for(var value of[1,1n,Symbol("x")]){try{console.log(String(unused(value)))}catch(error){console.log(error.name)}try{console.log(String(live(value)))}catch(error){console.log(error.name)}}var record={get x(){console.log("get");return 1},set x(value){console.log("set",value)}};++record.x;record.x--;(function(){"use strict";try{++Infinity;Infinity--}catch(error){console.log(error.name)}})();
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
function unused(e){return e++,--e}function live(e){var r=++e;return e--,[r,e]}for(var value of[1,1n,Symbol("x")]){try{console.log(String(unused(value)))}catch(e){console.log(e.name)}try{console.log(String(live(value)))}catch(e){console.log(e.name)}}var record={get x(){return console.log("get"),1},set x(e){console.log("set",e)}};++record.x,record.x--,function(){"use strict";try{Infinity++,Infinity--}catch(e){console.log(e.name)}}();
```

## prints {"mode":"copy"}: code

```
function unused(value) { ++value; value--; return value; }
function live(value) { var first = ++value; value--; return [first, value]; }
for (var value of [1, 1n, Symbol("x")]) {
 try { console.log(String(unused(value))); } catch (error) { console.log(error.name); }
 try { console.log(String(live(value))); } catch (error) { console.log(error.name); }
}
var record = { get x() { console.log("get"); return 1; }, set x(value) { console.log("set", value); } };
++record.x; record.x--;
(function () { "use strict"; try { ++Infinity; Infinity--; } catch (error) { console.log(error.name); } })();

```
