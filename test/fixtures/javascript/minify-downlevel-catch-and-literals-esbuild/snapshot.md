## tokenizes: tokens

```
comment[0,85|2,85|0,2]// const[86,91] name[92,95] =[96,97] [[98,99] ][99,100] ;[100,101] const[102,107] name[108,115] =[116,117] ([118,119] name[119,122] )[122,123] =>[124,126] {[127,128] try[131,134] {[135,136] return[141,147] name[148,151] ([151,152] )[152,153] ;[153,154] }[157,158] catch[159,164] ([165,166] name[166,167] )[167,168] {[169,170] return[175,181] string[182,190|183,189]="caught" ;[190,191] }[194,195] finally[196,203] {[204,205] name[210,213] .[213,214] name[214,218] ([218,219] string[219,222|220,221]="f" )[222,223] ;[223,224] }[227,228] }[229,230] ;[230,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,251] ([251,252] ([252,253] )[253,254] =>[255,257] {[258,259] throw[262,267] num[268,269] ;[269,270] }[271,272] )[272,273] ,[273,274] name[275,282] ([282,283] ([283,284] )[284,285] =>[286,288] num[289,290] )[290,291] ,[291,292] num[293,294] ,[294,295] num[296,298] ,[298,299] num[300,303]=1000 ,[303,304] string[305,308|306,307]="a" ,[308,309] num[310,315] )[315,316] ;[316,317] name[318,321] name[322,323] =[324,325] num[326,327] ;[327,328] do[329,331] {[332,333] try[336,339] {[340,341] if[346,348] ([349,350] name[350,351] ==/!=/===/!==[352,355] num[356,357] )[357,358] continue[359,367] ;[367,368] name[373,376] .[376,377] name[377,381] ([381,382] name[382,383] )[383,384] ;[384,385] }[388,389] catch[390,395] ([396,397] name[397,398] )[398,399] {[400,401] }[404,405] }[406,407] while[408,413] ([414,415] ++/--[415,417] name[417,418] )[418,419] ;[419,420] name[421,428] .[428,429] name[429,432] ([432,433] name[433,436] .[436,437] name[437,441] ([441,442] )[442,443] )[443,444] ;[444,445] const[446,451] name[452,457] =[458,459] ([460,461] name[461,462] )[462,463] =>[464,466] typeof[467,473] name[474,475] ==/!=/===/!==[476,479] string[480,488|481,487]="symbol" ?[489,490] string[491,499|492,498]="symbol" :[500,501] typeof[502,508] name[509,510] ;[510,511] name[512,519] .[519,520] name[520,523] ([523,524] name[524,529] ([529,530] comment[530,545|532,543|530,532]/* name[546,552] ([552,553] )[553,554] )[554,555] ,[555,556] name[557,562] ([562,563] null[563,567] )[567,568] )[568,569] ;[569,570] end=571
```

## parses: tree

```
Program[0,571] sourceType="module"
  body[0]: VariableDeclaration[86,101] kind="const"
    declarations: VariableDeclarator[92,100]
      id: Identifier[92,95] name="log"
      init: ArrayExpression[98,100]
  body[1]: VariableDeclaration[102,231] kind="const"
    declarations: VariableDeclarator[108,230]
      id: Identifier[108,115] name="attempt"
      init: ArrowFunctionExpression[118,230]
        params: Identifier[119,122] name="run"
        body: BlockStatement[127,230]
          body: TryStatement[131,228]
            block: BlockStatement[135,158]
              body: ReturnStatement[141,154]
                argument: CallExpression[148,153]
                  callee: Identifier[148,151] name="run"
            handler: CatchClause[159,195]
              param: Identifier[166,167] name="e"
              body: BlockStatement[169,195]
                body: ReturnStatement[175,191]
                  argument: Literal[182,190] value="caught" raw="\"caught\""
            finalizer: BlockStatement[204,228]
              body: ExpressionStatement[210,224]
                expression: CallExpression[210,223]
                  callee: MemberExpression[210,218]
                    object: Identifier[210,213] name="log"
                    property: Identifier[214,218] name="push"
                  arguments: Literal[219,222] value="f" raw="\"f\""
  body[2]: ExpressionStatement[232,317]
    expression: CallExpression[232,316]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments[0]: CallExpression[244,273]
        callee: Identifier[244,251] name="attempt"
        arguments: ArrowFunctionExpression[252,272]
          body: BlockStatement[258,272]
            body: ThrowStatement[262,270]
              argument: Literal[268,269] value=1 raw="1"
      arguments[1]: CallExpression[275,291]
        callee: Identifier[275,282] name="attempt"
        arguments: ArrowFunctionExpression[283,290] expression
          body: Literal[289,290] value=2 raw="2"
      arguments[2]: Literal[293,294] value=5 raw="5"
      arguments[3]: Literal[296,298] value=15 raw="15"
      arguments[4]: Literal[300,303] value=1000 raw="1e3"
      arguments[5]: Literal[305,308] value="a" raw="\"a\""
      arguments[6]: Literal[310,315] value=65535 raw="65535"
  body[3]: VariableDeclaration[318,328] kind="let"
    declarations: VariableDeclarator[322,327]
      id: Identifier[322,323] name="i"
      init: Literal[326,327] value=3 raw="3"
  body[4]: DoWhileStatement[329,420]
    body: BlockStatement[332,407]
      body: TryStatement[336,405]
        block: BlockStatement[340,389]
          body[0]: IfStatement[346,368]
            test: BinaryExpression[350,357] operator="==="
              left: Identifier[350,351] name="i"
              right: Literal[356,357] value=2 raw="2"
            consequent: ContinueStatement[359,368]
          body[1]: ExpressionStatement[373,385]
            expression: CallExpression[373,384]
              callee: MemberExpression[373,381]
                object: Identifier[373,376] name="log"
                property: Identifier[377,381] name="push"
              arguments: Identifier[382,383] name="i"
        handler: CatchClause[390,405]
          param: Identifier[397,398] name="e"
          body: BlockStatement[400,405]
    test: UpdateExpression[415,418] prefix operator="--"
      argument: Identifier[417,418] name="i"
  body[5]: ExpressionStatement[421,445]
    expression: CallExpression[421,444]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments: CallExpression[433,443]
        callee: MemberExpression[433,441]
          object: Identifier[433,436] name="log"
          property: Identifier[437,441] name="join"
  body[6]: VariableDeclaration[446,511] kind="const"
    declarations: VariableDeclarator[452,510]
      id: Identifier[452,457] name="typed"
      init: ArrowFunctionExpression[460,510] expression
        params: Identifier[461,462] name="x"
        body: ConditionalExpression[467,510]
          test: BinaryExpression[467,488] operator="==="
            left: UnaryExpression[467,475] prefix operator="typeof"
              argument: Identifier[474,475] name="x"
            right: Literal[480,488] value="symbol" raw="\"symbol\""
          consequent: Literal[491,499] value="symbol" raw="\"symbol\""
          alternate: UnaryExpression[502,510] prefix operator="typeof"
            argument: Identifier[509,510] name="x"
  body[7]: ExpressionStatement[512,570]
    expression: CallExpression[512,569]
      callee: MemberExpression[512,523]
        object: Identifier[512,519] name="console"
        property: Identifier[520,523] name="log"
      arguments[0]: CallExpression[524,555]
        callee: Identifier[524,529] name="typed"
        arguments: CallExpression[546,554]
          callee: Identifier[546,552] name="Symbol"
      arguments[1]: CallExpression[557,568]
        callee: Identifier[557,562] name="typed"
        arguments: Literal[563,567] raw="null"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const attempt = (run) => {
  try {
    return run();
  } catch (e) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(
  attempt(() => {
    throw 1;
  }),
  attempt(() => 2),
  5,
  15,
  1e3,
  "a",
  65535
);
let i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (e) {}
} while (--i);
console.log(log.join());
const typed = (x) => typeof x === "symbol" ? "symbol" : typeof x;
console.log(typed(Symbol()), typed(null));
```

## prints {"mode":"minify"}: code

```
const log=[];const attempt=run=>{try{return run()}catch(e){return"caught"}finally{log.push("f")}};console.log(attempt(()=>{throw 1}),attempt(()=>2),5,15,1e3,"a",65535);let i=3;do{try{if(i===2)continue;log.push(i)}catch(e){}}while(--i);console.log(log.join());const typed=x=>typeof x==="symbol"?"symbol":typeof x;console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
const log=[],attempt=t=>{try{return t()}catch{return`caught`}finally{log.push(`f`)}};console.log(attempt(()=>{throw 1}),attempt(()=>2),5,15,1e3,`a`,65535);let i=3;do{try{if(i===2)continue;log.push(i)}catch{}}while(--i);console.log(log.join());const typed=t=>`symbol`==typeof t?`symbol`:typeof t;console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
let o=[],l=l=>{try{return l()}catch{return`caught`}finally{o.push(`f`)}};console.log(l(()=>{throw 1}),l(()=>2),5,15,1e3,`a`,65535);let t=3;do{try{if(t===2)continue;o.push(t)}catch{}}while(--t);console.log(o.join());let n=o=>`symbol`==typeof o?`symbol`:typeof o;console.log(n(Symbol()),`object`);
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
const log=[],attempt=run=>{try{return run()}catch(e){return"caught"}finally{log.push("f")}};console.log(attempt(()=>{throw 1}),attempt(()=>2),5,15,1e3,"a",65535);let i=3;do{try{if(i===2)continue;log.push(i)}catch(e){}}while(--i);console.log(log.join());const typed=x=>"symbol"==typeof x?"symbol":typeof x;console.log(typed(Symbol()),typed(null));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/catch-and-literals.js compiled by esbuild 0.27.7, target es2015.
const log = [];
const attempt = (run) => {
  try {
    return run();
  } catch (e) {
    return "caught";
  } finally {
    log.push("f");
  }
};
console.log(attempt(() => {
  throw 1;
}), attempt(() => 2), 5, 15, 1e3, "a", 65535);
let i = 3;
do {
  try {
    if (i === 2) continue;
    log.push(i);
  } catch (e) {
  }
} while (--i);
console.log(log.join());
const typed = (x) => typeof x === "symbol" ? "symbol" : typeof x;
console.log(typed(/* @__PURE__ */ Symbol()), typed(null));

```
