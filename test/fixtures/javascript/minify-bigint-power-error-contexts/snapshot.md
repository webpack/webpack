## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] try[26,29] {[30,31] name[32,39] .[39,40] name[40,43] ([43,44] name[44,50] ([50,51] )[51,52] )[52,53] ;[53,54] }[55,56] catch[57,62] ([63,64] name[64,69] )[69,70] {[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,90] .[90,91] name[91,95] ,[95,96] name[97,102] .[102,103] name[103,110] )[110,111] ;[111,112] }[113,114] }[115,116] name[117,122] ([122,123] function[123,131] ([132,133] )[133,134] {[135,136] return[137,143] name[144,148] .[148,149] name[149,152] ([152,153] num[153,155]=2n ,[155,156] num[157,159]=3n )[159,160] ;[160,161] }[162,163] )[163,164] ;[164,165] name[166,171] ([171,172] function[172,180] ([181,182] )[182,183] {[184,185] return[186,192] +/-[193,194] name[194,198] .[198,199] name[199,202] ([202,203] num[203,205]=2n ,[205,206] num[207,209]=3n )[209,210] ;[210,211] }[212,213] )[213,214] ;[214,215] name[216,221] ([221,222] function[222,230] ([231,232] )[232,233] {[234,235] return[236,242] num[243,244] +/-[245,246] name[247,251] .[251,252] name[252,255] ([255,256] num[256,258]=2n ,[258,259] num[260,262]=3n )[262,263] ;[263,264] }[265,266] )[266,267] ;[267,268] name[269,274] ([274,275] function[275,283] ([284,285] )[285,286] {[287,288] return[289,295] name[296,300] .[300,301] name[301,304] ([304,305] num[305,307]=2n ,[307,308] num[309,311]=3n )[311,312] .[312,313] name[313,320] ([320,321] )[321,322] ;[322,323] }[324,325] )[325,326] ;[326,327] name[328,333] ([333,334] function[334,342] ([343,344] )[344,345] {[346,347] return[348,354] class[355,360] extends[361,368] name[369,373] .[373,374] name[374,377] ([377,378] num[378,380]=2n ,[380,381] num[382,384]=3n )[384,385] {[386,387] }[387,388] ;[388,389] }[390,391] )[391,392] ;[392,393] name[394,399] ([399,400] function[400,408] ([409,410] )[410,411] {[412,413] return[414,420] class[421,426] {[427,428] name[429,435] [[436,437] name[437,441] .[441,442] name[442,445] ([445,446] num[446,448]=2n ,[448,449] num[450,452]=3n )[452,453] ][453,454] ([454,455] )[455,456] {[457,458] }[458,459] }[460,461] ;[461,462] }[463,464] )[464,465] ;[465,466] name[467,472] ([472,473] function[473,481] ([482,483] )[483,484] {[485,486] return[487,493] [[494,495] name[495,499] .[499,500] name[500,503] ([503,504] num[504,506]=2n ,[506,507] num[508,510]=3n )[510,511] ][511,512] ;[512,513] }[514,515] )[515,516] ;[516,517] name[518,523] ([523,524] function[524,532] ([533,534] )[534,535] {[536,537] return[538,544] name[545,549] .[549,550] name[550,553] ([553,554] num[554,556]=2n ,[556,557] ([558,559] name[559,566] .[566,567] name[567,570] ([570,571] string[571,581|572,580]="argument" )[581,582] ,[582,583] num[584,586]=3n )[586,587] )[587,588] ;[588,589] }[590,591] )[591,592] ;[592,593] end=594
```

## parses: tree

```
Program[0,594] sourceType="module"
  body[0]: FunctionDeclaration[0,116]
    id: Identifier[9,14] name="check"
    params: Identifier[15,21] name="action"
    body: BlockStatement[23,116]
      body: TryStatement[26,114]
        block: BlockStatement[30,56]
          body: ExpressionStatement[32,54]
            expression: CallExpression[32,53]
              callee: MemberExpression[32,43]
                object: Identifier[32,39] name="console"
                property: Identifier[40,43] name="log"
              arguments: CallExpression[44,52]
                callee: Identifier[44,50] name="action"
        handler: CatchClause[57,114]
          param: Identifier[64,69] name="error"
          body: BlockStatement[71,114]
            body: ExpressionStatement[73,112]
              expression: CallExpression[73,111]
                callee: MemberExpression[73,84]
                  object: Identifier[73,80] name="console"
                  property: Identifier[81,84] name="log"
                arguments[0]: MemberExpression[85,95]
                  object: Identifier[85,90] name="error"
                  property: Identifier[91,95] name="name"
                arguments[1]: MemberExpression[97,110]
                  object: Identifier[97,102] name="error"
                  property: Identifier[103,110] name="message"
  body[1]: ExpressionStatement[117,165]
    expression: CallExpression[117,164]
      callee: Identifier[117,122] name="check"
      arguments: FunctionExpression[123,163]
        body: BlockStatement[135,163]
          body: ReturnStatement[137,161]
            argument: CallExpression[144,160]
              callee: MemberExpression[144,152]
                object: Identifier[144,148] name="Math"
                property: Identifier[149,152] name="pow"
              arguments[0]: Literal[153,155] value=2n raw="2n"
              arguments[1]: Literal[157,159] value=3n raw="3n"
  body[2]: ExpressionStatement[166,215]
    expression: CallExpression[166,214]
      callee: Identifier[166,171] name="check"
      arguments: FunctionExpression[172,213]
        body: BlockStatement[184,213]
          body: ReturnStatement[186,211]
            argument: UnaryExpression[193,210] prefix operator="+"
              argument: CallExpression[194,210]
                callee: MemberExpression[194,202]
                  object: Identifier[194,198] name="Math"
                  property: Identifier[199,202] name="pow"
                arguments[0]: Literal[203,205] value=2n raw="2n"
                arguments[1]: Literal[207,209] value=3n raw="3n"
  body[3]: ExpressionStatement[216,268]
    expression: CallExpression[216,267]
      callee: Identifier[216,221] name="check"
      arguments: FunctionExpression[222,266]
        body: BlockStatement[234,266]
          body: ReturnStatement[236,264]
            argument: BinaryExpression[243,263] operator="+"
              left: Literal[243,244] value=1 raw="1"
              right: CallExpression[247,263]
                callee: MemberExpression[247,255]
                  object: Identifier[247,251] name="Math"
                  property: Identifier[252,255] name="pow"
                arguments[0]: Literal[256,258] value=2n raw="2n"
                arguments[1]: Literal[260,262] value=3n raw="3n"
  body[4]: ExpressionStatement[269,327]
    expression: CallExpression[269,326]
      callee: Identifier[269,274] name="check"
      arguments: FunctionExpression[275,325]
        body: BlockStatement[287,325]
          body: ReturnStatement[289,323]
            argument: CallExpression[296,322]
              callee: MemberExpression[296,320]
                object: CallExpression[296,312]
                  callee: MemberExpression[296,304]
                    object: Identifier[296,300] name="Math"
                    property: Identifier[301,304] name="pow"
                  arguments[0]: Literal[305,307] value=2n raw="2n"
                  arguments[1]: Literal[309,311] value=3n raw="3n"
                property: Identifier[313,320] name="valueOf"
  body[5]: ExpressionStatement[328,393]
    expression: CallExpression[328,392]
      callee: Identifier[328,333] name="check"
      arguments: FunctionExpression[334,391]
        body: BlockStatement[346,391]
          body: ReturnStatement[348,389]
            argument: ClassExpression[355,388]
              superClass: CallExpression[369,385]
                callee: MemberExpression[369,377]
                  object: Identifier[369,373] name="Math"
                  property: Identifier[374,377] name="pow"
                arguments[0]: Literal[378,380] value=2n raw="2n"
                arguments[1]: Literal[382,384] value=3n raw="3n"
              body: ClassBody[386,388]
  body[6]: ExpressionStatement[394,466]
    expression: CallExpression[394,465]
      callee: Identifier[394,399] name="check"
      arguments: FunctionExpression[400,464]
        body: BlockStatement[412,464]
          body: ReturnStatement[414,462]
            argument: ClassExpression[421,461]
              body: ClassBody[427,461]
                body: MethodDefinition[429,459] computed static kind="method"
                  key: CallExpression[437,453]
                    callee: MemberExpression[437,445]
                      object: Identifier[437,441] name="Math"
                      property: Identifier[442,445] name="pow"
                    arguments[0]: Literal[446,448] value=2n raw="2n"
                    arguments[1]: Literal[450,452] value=3n raw="3n"
                  value: FunctionExpression[454,459]
                    body: BlockStatement[457,459]
  body[7]: ExpressionStatement[467,517]
    expression: CallExpression[467,516]
      callee: Identifier[467,472] name="check"
      arguments: FunctionExpression[473,515]
        body: BlockStatement[485,515]
          body: ReturnStatement[487,513]
            argument: ArrayExpression[494,512]
              elements: CallExpression[495,511]
                callee: MemberExpression[495,503]
                  object: Identifier[495,499] name="Math"
                  property: Identifier[500,503] name="pow"
                arguments[0]: Literal[504,506] value=2n raw="2n"
                arguments[1]: Literal[508,510] value=3n raw="3n"
  body[8]: ExpressionStatement[518,593]
    expression: CallExpression[518,592]
      callee: Identifier[518,523] name="check"
      arguments: FunctionExpression[524,591]
        body: BlockStatement[536,591]
          body: ReturnStatement[538,589]
            argument: CallExpression[545,588]
              callee: MemberExpression[545,553]
                object: Identifier[545,549] name="Math"
                property: Identifier[550,553] name="pow"
              arguments[0]: Literal[554,556] value=2n raw="2n"
              arguments[1]: SequenceExpression[559,586]
                expressions[0]: CallExpression[559,582]
                  callee: MemberExpression[559,570]
                    object: Identifier[559,566] name="console"
                    property: Identifier[567,570] name="log"
                  arguments: Literal[571,581] value="argument" raw="'argument'"
                expressions[1]: Literal[584,586] value=3n raw="3n"
```

## prints {"mode":"beautify"}: code

```
function check(action) {
  try {
    console.log(action());
  } catch (error) {
    console.log(error.name, error.message);
  }
}
check(function () {
  return Math.pow(2n, 3n);
});
check(function () {
  return +Math.pow(2n, 3n);
});
check(function () {
  return 1 + Math.pow(2n, 3n);
});
check(function () {
  return Math.pow(2n, 3n).valueOf();
});
check(function () {
  return class extends(Math.pow(2n, 3n)){};
});
check(function () {
  return class {
    static [Math.pow(2n, 3n)]() {}
  };
});
check(function () {
  return [Math.pow(2n, 3n)];
});
check(function () {
  return Math.pow(2n, (console.log("argument"), 3n));
});
```

## prints {"mode":"minify"}: code

```
function check(action){try{console.log(action())}catch(error){console.log(error.name,error.message)}}check(function(){return Math.pow(2n,3n)});check(function(){return+Math.pow(2n,3n)});check(function(){return 1+Math.pow(2n,3n)});check(function(){return Math.pow(2n,3n).valueOf()});check(function(){return class extends(Math.pow(2n,3n)){}});check(function(){return class{static[Math.pow(2n,3n)](){}}});check(function(){return[Math.pow(2n,3n)]});check(function(){return Math.pow(2n,(console.log("argument"),3n))});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function check(n){try{console.log(n())}catch(n){console.log(n.name,n.message)}}check(function(){return+2n}),check(function(){return+(+2n)}),check(function(){return 1+(+2n)}),check(function(){return(+2n).valueOf()}),check(function(){return class extends((+2n)){}}),check(function(){return class{static[(+2n)](){}}}),check(function(){return[+2n]}),check(function(){return Math.pow(2n,(console.log(`argument`),3n))});
```

## prints {"mode":"copy"}: code

```
function check(action) {
 try { console.log(action()); } catch (error) { console.log(error.name, error.message); }
}
check(function () { return Math.pow(2n, 3n); });
check(function () { return +Math.pow(2n, 3n); });
check(function () { return 1 + Math.pow(2n, 3n); });
check(function () { return Math.pow(2n, 3n).valueOf(); });
check(function () { return class extends Math.pow(2n, 3n) {}; });
check(function () { return class { static [Math.pow(2n, 3n)]() {} }; });
check(function () { return [Math.pow(2n, 3n)]; });
check(function () { return Math.pow(2n, (console.log('argument'), 3n)); });

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function check(action){try{console.log(action())}catch(error){console.log(error.name,error.message)}}check(function(){return+2n}),check(function(){return+(+2n)}),check(function(){return 1+(+2n)}),check(function(){return(+2n).valueOf()}),check(function(){return class extends((+2n)){}}),check(function(){return class{static[(+2n)](){}}}),check(function(){return[+2n]}),check(function(){return Math.pow(2n,(console.log(`argument`),3n))});
```
