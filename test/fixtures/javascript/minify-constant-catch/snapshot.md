## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] !/~[17,18] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] try[33,36] {[37,38] throw[39,44] num[45,46] ;[46,47] }[48,49] catch[50,55] ([56,57] name[57,58] )[58,59] {[60,61] var[62,65] name[66,67] =[68,69] num[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] ,[86,87] name[88,89] )[89,90] ;[90,91] }[92,93] }[94,95] )[95,96] ([96,97] )[97,98] ;[98,99] }[100,101] name[102,103] ([103,104] )[104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] .[120,121] name[121,127] )[127,128] ;[128,129] function[130,138] name[139,149] ([149,150] name[150,155] )[155,156] {[157,158] try[160,163] {[164,165] throw[166,171] null[172,176] ;[176,177] }[178,179] catch[180,185] ([186,187] name[187,193] )[193,194] {[195,196] name[197,204] .[204,205] name[205,208] ([208,209] name[209,215] ,[215,216] typeof[217,223] name[224,230] ,[230,231] name[232,241] .[241,242] name[242,248] )[248,249] ;[249,250] }[251,252] try[254,257] {[258,259] throw[260,265] false[266,271] ;[271,272] }[273,274] catch[275,280] ([281,282] name[282,288] )[288,289] {[290,291] name[292,299] .[299,300] name[300,303] ([303,304] name[304,310] ,[310,311] typeof[312,318] name[319,325] )[325,326] ;[326,327] }[328,329] try[331,334] {[335,336] throw[337,342] string[343,346|344,345]="x" ;[346,347] }[348,349] catch[350,355] ([356,357] name[357,363] )[363,364] {[365,366] name[367,374] .[374,375] name[375,378] ([378,379] name[379,385] ,[385,386] typeof[387,393] name[394,400] )[400,401] ;[401,402] }[403,404] }[405,406] name[407,417] ([417,418] num[418,419] )[419,420] ;[420,421] try[423,426] {[427,428] throw[429,434] num[435,436] ;[436,437] }[438,439] catch[440,445] ([446,447] name[447,453] )[453,454] {[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,475] )[475,476] ;[476,477] }[478,479] end=480
```

## parses: tree

```
Program[0,480] sourceType="module"
  body[0]: FunctionDeclaration[0,101]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[14,101]
      body: ExpressionStatement[17,99]
        expression: UnaryExpression[17,98] prefix operator="!"
          argument: CallExpression[18,98]
            callee: FunctionExpression[19,95]
              body: BlockStatement[31,95]
                body: TryStatement[33,93]
                  block: BlockStatement[37,49]
                    body: ThrowStatement[39,47]
                      argument: Literal[45,46] value=0 raw="0"
                  handler: CatchClause[50,93]
                    param: Identifier[57,58] name="n"
                    body: BlockStatement[60,93]
                      body[0]: VariableDeclaration[62,72] kind="var"
                        declarations: VariableDeclarator[66,71]
                          id: Identifier[66,67] name="a"
                          init: Literal[70,71] value=1 raw="1"
                      body[1]: ExpressionStatement[73,91]
                        expression: CallExpression[73,90]
                          callee: MemberExpression[73,84]
                            object: Identifier[73,80] name="console"
                            property: Identifier[81,84] name="log"
                          arguments[0]: Identifier[85,86] name="n"
                          arguments[1]: Identifier[88,89] name="a"
  body[1]: ExpressionStatement[102,106]
    expression: CallExpression[102,105]
      callee: Identifier[102,103] name="f"
  body[2]: ExpressionStatement[107,129]
    expression: CallExpression[107,128]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: MemberExpression[119,127]
        object: Identifier[119,120] name="f"
        property: Identifier[121,127] name="length"
  body[3]: FunctionDeclaration[130,406]
    id: Identifier[139,149] name="primitives"
    params: Identifier[150,155] name="value"
    body: BlockStatement[157,406]
      body[0]: TryStatement[160,252]
        block: BlockStatement[164,179]
          body: ThrowStatement[166,177]
            argument: Literal[172,176] raw="null"
        handler: CatchClause[180,252]
          param: Identifier[187,193] name="caught"
          body: BlockStatement[195,252]
            body: ExpressionStatement[197,250]
              expression: CallExpression[197,249]
                callee: MemberExpression[197,208]
                  object: Identifier[197,204] name="console"
                  property: Identifier[205,208] name="log"
                arguments[0]: Identifier[209,215] name="caught"
                arguments[1]: UnaryExpression[217,230] prefix operator="typeof"
                  argument: Identifier[224,230] name="caught"
                arguments[2]: MemberExpression[232,248]
                  object: Identifier[232,241] name="arguments"
                  property: Identifier[242,248] name="length"
      body[1]: TryStatement[254,329]
        block: BlockStatement[258,274]
          body: ThrowStatement[260,272]
            argument: Literal[266,271] value=false raw="false"
        handler: CatchClause[275,329]
          param: Identifier[282,288] name="caught"
          body: BlockStatement[290,329]
            body: ExpressionStatement[292,327]
              expression: CallExpression[292,326]
                callee: MemberExpression[292,303]
                  object: Identifier[292,299] name="console"
                  property: Identifier[300,303] name="log"
                arguments[0]: Identifier[304,310] name="caught"
                arguments[1]: UnaryExpression[312,325] prefix operator="typeof"
                  argument: Identifier[319,325] name="caught"
      body[2]: TryStatement[331,404]
        block: BlockStatement[335,349]
          body: ThrowStatement[337,347]
            argument: Literal[343,346] value="x" raw="\"x\""
        handler: CatchClause[350,404]
          param: Identifier[357,363] name="caught"
          body: BlockStatement[365,404]
            body: ExpressionStatement[367,402]
              expression: CallExpression[367,401]
                callee: MemberExpression[367,378]
                  object: Identifier[367,374] name="console"
                  property: Identifier[375,378] name="log"
                arguments[0]: Identifier[379,385] name="caught"
                arguments[1]: UnaryExpression[387,400] prefix operator="typeof"
                  argument: Identifier[394,400] name="caught"
  body[4]: ExpressionStatement[407,421]
    expression: CallExpression[407,420]
      callee: Identifier[407,417] name="primitives"
      arguments: Literal[418,419] value=7 raw="7"
  body[5]: TryStatement[423,479]
    block: BlockStatement[427,439]
      body: ThrowStatement[429,437]
        argument: Literal[435,436] value=3 raw="3"
    handler: CatchClause[440,479]
      param: Identifier[447,453] name="caught"
      body: BlockStatement[455,479]
        body: ExpressionStatement[457,477]
          expression: CallExpression[457,476]
            callee: MemberExpression[457,468]
              object: Identifier[457,464] name="console"
              property: Identifier[465,468] name="log"
            arguments: Identifier[469,475] name="caught"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  !function () {
    try {
      throw 0;
    } catch (n) {
      var a = 1;
      console.log(n, a);
    }
  }();
}
f();
console.log(f.length);
function primitives(value) {
  try {
    throw null;
  } catch (caught) {
    console.log(caught, typeof caught, arguments.length);
  }
  try {
    throw false;
  } catch (caught) {
    console.log(caught, typeof caught);
  }
  try {
    throw "x";
  } catch (caught) {
    console.log(caught, typeof caught);
  }
}
primitives(7);

try {
  throw 3;
} catch (caught) {
  console.log(caught);
}
```

## prints {"mode":"minify"}: code

```
function f(n){!function(){try{throw 0}catch(n){var a=1;console.log(n,a)}}()}f();console.log(f.length);function primitives(value){try{throw null}catch(caught){console.log(caught,typeof caught,arguments.length)}try{throw false}catch(caught){console.log(caught,typeof caught)}try{throw"x"}catch(caught){console.log(caught,typeof caught)}}primitives(7);try{throw 3}catch(caught){console.log(caught)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function f(o){console.log(0,1)}f(),console.log(1);function primitives(o){console.log(null,`object`,arguments.length),console.log(!1,typeof!1),console.log(`x`,`string`)}primitives(7);try{throw 3}catch(o){console.log(o)}
```

## prints {"mode":"minify","compress":{"ecma":2020,"dead_code":false},"mangle":true,"module":false,"ecma":2020}: code

```
function f(o){try{throw 0}catch(o){console.log(o,1)}}f(),console.log(1);function primitives(o){try{throw null}catch(o){console.log(o,typeof o,arguments.length)}try{throw!1}catch(o){console.log(o,typeof o)}try{throw`x`}catch(o){console.log(o,typeof o)}}primitives(7);try{throw 3}catch(o){console.log(o)}
```

## prints {"mode":"minify","compress":{"ecma":2020,"reduce_vars":false},"mangle":true,"module":false,"ecma":2020}: code

```
function f(o){try{throw 0}catch(o){console.log(o,1)}}f(),console.log(1);function primitives(o){try{throw null}catch(o){console.log(o,typeof o,arguments.length)}try{throw!1}catch(o){console.log(o,typeof o)}try{throw`x`}catch(o){console.log(o,typeof o)}}primitives(7);try{throw 3}catch(o){console.log(o)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":5}: code

```
function f(t){try{throw 0}catch(t){console.log(t,1)}}f(),console.log(1);function primitives(t){try{throw null}catch(t){console.log(t,typeof t,arguments.length)}try{throw!1}catch(t){console.log(t,typeof t)}try{throw"x"}catch(t){console.log(t,typeof t)}}primitives(7);try{throw 3}catch(t){console.log(t)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"module":false,"ecma":2020}: code

```
function f(n){console.log(0,1)}f(),console.log(1);function primitives(value){console.log(null,`object`,arguments.length),console.log(!1,typeof!1),console.log(`x`,`string`)}primitives(7);try{throw 3}catch(caught){console.log(caught)}
```

## prints {"mode":"copy"}: code

```
function f(n) {
 !(function () { try { throw 0; } catch (n) { var a = 1; console.log(n, a); } })();
}
f(); console.log(f.length);
function primitives(value) {
 try { throw null; } catch (caught) { console.log(caught, typeof caught, arguments.length); }
 try { throw false; } catch (caught) { console.log(caught, typeof caught); }
 try { throw "x"; } catch (caught) { console.log(caught, typeof caught); }
}
primitives(7);

try { throw 3; } catch (caught) { console.log(caught); }

```
