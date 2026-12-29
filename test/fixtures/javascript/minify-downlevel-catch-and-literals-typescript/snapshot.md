## tokenizes: tokens

```
comment[0,84|2,84|0,2]// var[85,88] name[89,92] =[93,94] [[95,96] ][96,97] ;[97,98] var[99,102] name[103,110] =[111,112] function[113,121] ([122,123] name[123,126] )[126,127] {[128,129] try[130,133] {[134,135] return[140,146] name[147,150] ([150,151] )[151,152] ;[152,153] }[154,155] catch[156,161] ([162,163] name[163,165] )[165,166] {[167,168] return[173,179] string[180,188|181,187]="caught" ;[188,189] }[190,191] finally[192,199] {[200,201] name[206,209] .[209,210] name[210,214] ([214,215] string[215,218|216,217]="f" )[218,219] ;[219,220] }[221,222] }[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,245] ([245,246] function[246,254] ([255,256] )[256,257] {[258,259] throw[260,265] num[266,267] ;[267,268] }[269,270] )[270,271] ,[271,272] name[273,280] ([280,281] function[281,289] ([290,291] )[291,292] {[293,294] return[295,301] num[302,303] ;[303,304] }[305,306] )[306,307] ,[307,308] num[309,310] ,[310,311] num[312,314] ,[314,315] num[316,320] ,[320,321] string[322,325|323,324]="a" ,[325,326] num[327,332] )[332,333] ;[333,334] var[335,338] name[339,340] =[341,342] num[343,344] ;[344,345] do[346,348] {[349,350] try[355,358] {[359,360] if[369,371] ([372,373] name[373,374] ==/!=/===/!==[375,378] num[379,380] )[380,381] continue[394,402] ;[402,403] name[412,415] .[415,416] name[416,420] ([420,421] name[421,422] )[422,423] ;[423,424] }[429,430] catch[435,440] ([441,442] name[442,444] )[444,445] {[446,447] }[448,449] }[450,451] while[452,457] ([458,459] ++/--[459,461] name[461,462] )[462,463] ;[463,464] name[465,472] .[472,473] name[473,476] ([476,477] name[477,480] .[480,481] name[481,485] ([485,486] )[486,487] )[487,488] ;[488,489] var[490,493] name[494,499] =[500,501] function[502,510] ([511,512] name[512,513] )[513,514] {[515,516] return[517,523] typeof[524,530] name[531,532] ==/!=/===/!==[533,536] string[537,545|538,544]="symbol" ?[546,547] string[548,556|549,555]="symbol" :[557,558] typeof[559,565] name[566,567] ;[567,568] }[569,570] ;[570,571] name[572,579] .[579,580] name[580,583] ([583,584] name[584,589] ([589,590] name[590,596] ([596,597] )[597,598] )[598,599] ,[599,600] name[601,606] ([606,607] null[607,611] )[611,612] )[612,613] ;[613,614] end=615
```

## parses: tree

```
Program[0,615] sourceType="module"
  body[0]: VariableDeclaration[85,98] kind="var"
    declarations: VariableDeclarator[89,97]
      id: Identifier[89,92] name="log"
      init: ArrayExpression[95,97]
  body[1]: VariableDeclaration[99,225] kind="var"
    declarations: VariableDeclarator[103,224]
      id: Identifier[103,110] name="attempt"
      init: FunctionExpression[113,224]
        params: Identifier[123,126] name="run"
        body: BlockStatement[128,224]
          body: TryStatement[130,222]
            block: BlockStatement[134,155]
              body: ReturnStatement[140,153]
                argument: CallExpression[147,152]
                  callee: Identifier[147,150] name="run"
            handler: CatchClause[156,191]
              param: Identifier[163,165] name="_a"
              body: BlockStatement[167,191]
                body: ReturnStatement[173,189]
                  argument: Literal[180,188] value="caught" raw="\"caught\""
            finalizer: BlockStatement[200,222]
              body: ExpressionStatement[206,220]
                expression: CallExpression[206,219]
                  callee: MemberExpression[206,214]
                    object: Identifier[206,209] name="log"
                    property: Identifier[210,214] name="push"
                  arguments: Literal[215,218] value="f" raw="\"f\""
  body[2]: ExpressionStatement[226,334]
    expression: CallExpression[226,333]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments[0]: CallExpression[238,271]
        callee: Identifier[238,245] name="attempt"
        arguments: FunctionExpression[246,270]
          body: BlockStatement[258,270]
            body: ThrowStatement[260,268]
              argument: Literal[266,267] value=1 raw="1"
      arguments[1]: CallExpression[273,307]
        callee: Identifier[273,280] name="attempt"
        arguments: FunctionExpression[281,306]
          body: BlockStatement[293,306]
            body: ReturnStatement[295,304]
              argument: Literal[302,303] value=2 raw="2"
      arguments[2]: Literal[309,310] value=5 raw="5"
      arguments[3]: Literal[312,314] value=15 raw="15"
      arguments[4]: Literal[316,320] value=1000 raw="1000"
      arguments[5]: Literal[322,325] value="a" raw="\"a\""
      arguments[6]: Literal[327,332] value=65535 raw="65535"
  body[3]: VariableDeclaration[335,345] kind="var"
    declarations: VariableDeclarator[339,344]
      id: Identifier[339,340] name="i"
      init: Literal[343,344] value=3 raw="3"
  body[4]: DoWhileStatement[346,464]
    body: BlockStatement[349,451]
      body: TryStatement[355,449]
        block: BlockStatement[359,430]
          body[0]: IfStatement[369,403]
            test: BinaryExpression[373,380] operator="==="
              left: Identifier[373,374] name="i"
              right: Literal[379,380] value=2 raw="2"
            consequent: ContinueStatement[394,403]
          body[1]: ExpressionStatement[412,424]
            expression: CallExpression[412,423]
              callee: MemberExpression[412,420]
                object: Identifier[412,415] name="log"
                property: Identifier[416,420] name="push"
              arguments: Identifier[421,422] name="i"
        handler: CatchClause[435,449]
          param: Identifier[442,444] name="_a"
          body: BlockStatement[446,449]
    test: UpdateExpression[459,462] prefix operator="--"
      argument: Identifier[461,462] name="i"
  body[5]: ExpressionStatement[465,489]
    expression: CallExpression[465,488]
      callee: MemberExpression[465,476]
        object: Identifier[465,472] name="console"
        property: Identifier[473,476] name="log"
      arguments: CallExpression[477,487]
        callee: MemberExpression[477,485]
          object: Identifier[477,480] name="log"
          property: Identifier[481,485] name="join"
  body[6]: VariableDeclaration[490,571] kind="var"
    declarations: VariableDeclarator[494,570]
      id: Identifier[494,499] name="typed"
      init: FunctionExpression[502,570]
        params: Identifier[512,513] name="x"
        body: BlockStatement[515,570]
          body: ReturnStatement[517,568]
            argument: ConditionalExpression[524,567]
              test: BinaryExpression[524,545] operator="==="
                left: UnaryExpression[524,532] prefix operator="typeof"
                  argument: Identifier[531,532] name="x"
                right: Literal[537,545] value="symbol" raw="\"symbol\""
              consequent: Literal[548,556] value="symbol" raw="\"symbol\""
              alternate: UnaryExpression[559,567] prefix operator="typeof"
                argument: Identifier[566,567] name="x"
  body[7]: ExpressionStatement[572,614]
    expression: CallExpression[572,613]
      callee: MemberExpression[572,583]
        object: Identifier[572,579] name="console"
        property: Identifier[580,583] name="log"
      arguments[0]: CallExpression[584,599]
        callee: Identifier[584,589] name="typed"
        arguments: CallExpression[590,598]
          callee: Identifier[590,596] name="Symbol"
      arguments[1]: CallExpression[601,612]
        callee: Identifier[601,606] name="typed"
        arguments: Literal[607,611] raw="null"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var attempt = function (run) {
  try {
    return run();
  } catch (_a) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(
  attempt(function () {
    throw 1;
  }),
  attempt(function () {
    return 2;
  }),
  5,
  15,
  1e3,
  "a",
  65535
);
var i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (_a) {}
} while (--i);
console.log(log.join());
var typed = function (x) {
  return typeof x === "symbol" ? "symbol" : typeof x;
};
console.log(typed(Symbol()), typed(null));
```

## prints {"mode":"minify"}: code

```
var log=[];var attempt=function(run){try{return run()}catch(_a){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(_a){}}while(--i);console.log(log.join());var typed=function(x){return typeof x==="symbol"?"symbol":typeof x};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var log=[],attempt=function(t){try{return t()}catch{return`caught`}finally{log.push(`f`)}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,`a`,65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch{}}while(--i);console.log(log.join());var typed=function(t){return`symbol`==typeof t?`symbol`:typeof t};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var o=[],n=function(n){try{return n()}catch{return`caught`}finally{o.push(`f`)}};console.log(n(function(){throw 1}),n(function(){return 2}),5,15,1e3,`a`,65535);var t=3;do{try{if(t===2)continue;o.push(t)}catch{}}while(--t);console.log(o.join());var r=function(o){return`symbol`==typeof o?`symbol`:typeof o};console.log(r(Symbol()),`object`);
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var log=[],attempt=function(run){try{return run()}catch(_a){return"caught"}finally{log.push("f")}};console.log(attempt(function(){throw 1}),attempt(function(){return 2}),5,15,1e3,"a",65535);var i=3;do{try{if(i===2)continue;log.push(i)}catch(_a){}}while(--i);console.log(log.join());var typed=function(x){return"symbol"==typeof x?"symbol":typeof x};console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/catch-and-literals.js compiled by TypeScript 5.9.3, target es5.
var log = [];
var attempt = function (run) { try {
    return run();
}
catch (_a) {
    return "caught";
}
finally {
    log.push("f");
} };
console.log(attempt(function () { throw 1; }), attempt(function () { return 2; }), 5, 15, 1000, "a", 65535);
var i = 3;
do {
    try {
        if (i === 2)
            continue;
        log.push(i);
    }
    catch (_a) { }
} while (--i);
console.log(log.join());
var typed = function (x) { return typeof x === "symbol" ? "symbol" : typeof x; };
console.log(typed(Symbol()), typed(null));

```
