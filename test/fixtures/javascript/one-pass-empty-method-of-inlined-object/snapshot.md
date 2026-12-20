## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,98|78,98|76,78]// var[99,102] name[103,106] =[107,108] [[109,110] ][110,111] ;[111,112] function[113,121] name[122,126] ([126,127] )[127,128] {[129,130] const[132,137] name[138,144] =[145,146] {[147,148] name[151,155] :[155,156] ([157,158] )[158,159] =>[160,162] {[163,164] }[164,165] ,[165,166] name[169,174] :[174,175] function[176,184] ([185,186] )[186,187] {[188,189] }[189,190] ,[190,191] name[194,197] :[197,198] ([199,200] name[200,205] )[205,206] =>[207,209] name[210,217] .[217,218] name[218,221] ([221,222] name[222,227] )[227,228] }[230,231] ;[231,232] name[234,240] .[240,241] name[241,245] ([245,246] string[246,255|247,254]="ignored" )[255,256] ;[256,257] name[259,265] [[265,266] string[266,273|267,272]="quiet" ][273,274] ([274,275] name[275,278] .[278,279] name[279,283] ([283,284] string[284,294|285,293]="argument" )[294,295] )[295,296] ;[296,297] name[299,305] .[305,306] name[306,309] ([309,310] string[310,318|311,317]="logged" )[318,319] ;[319,320] }[321,322] name[323,327] ([327,328] )[328,329] ;[329,330] comment[331,402|333,402|331,333]// function[403,411] name[412,416] ([416,417] )[417,418] {[419,420] const[422,427] name[428,436] =[437,438] {[439,440] name[443,446] :[446,447] ([448,449] )[449,450] =>[451,453] {[454,455] name[459,462] .[462,463] name[463,467] ([467,468] string[468,473|469,472]="run" )[473,474] ;[474,475] }[478,479] ,[479,480] name[483,487] :[487,488] ([489,490] {[490,491] name[492,496] }[497,498] )[498,499] =>[500,502] {[503,504] }[504,505] }[507,508] ;[508,509] name[511,519] .[519,520] name[520,523] ([523,524] )[524,525] ;[525,526] try[528,531] {[532,533] name[536,544] .[544,545] name[545,549] ([549,550] null[550,554] )[554,555] ;[555,556] }[558,559] catch[560,565] ([566,567] name[567,572] )[572,573] {[574,575] name[578,581] .[581,582] name[582,586] ([586,587] name[587,592] .[592,593] name[593,597] )[597,598] ;[598,599] }[601,602] }[603,604] name[605,609] ([609,610] )[610,611] ;[611,612] name[613,620] .[620,621] name[621,624] ([624,625] name[625,628] )[628,629] ;[629,630] end=631
```

## parses: tree

```
Program[0,631] sourceType="module"
  body[0]: VariableDeclaration[99,112] kind="var"
    declarations: VariableDeclarator[103,111]
      id: Identifier[103,106] name="log"
      init: ArrayExpression[109,111]
  body[1]: FunctionDeclaration[113,322]
    id: Identifier[122,126] name="make"
    body: BlockStatement[129,322]
      body[0]: VariableDeclaration[132,232] kind="const"
        declarations: VariableDeclarator[138,231]
          id: Identifier[138,144] name="logger"
          init: ObjectExpression[147,231]
            properties[0]: Property[151,165] kind="init"
              key: Identifier[151,155] name="info"
              value: ArrowFunctionExpression[157,165]
                body: BlockStatement[163,165]
            properties[1]: Property[169,190] kind="init"
              key: Identifier[169,174] name="quiet"
              value: FunctionExpression[176,190]
                body: BlockStatement[188,190]
            properties[2]: Property[194,228] kind="init"
              key: Identifier[194,197] name="log"
              value: ArrowFunctionExpression[199,228] expression
                params: Identifier[200,205] name="value"
                body: CallExpression[210,228]
                  callee: MemberExpression[210,221]
                    object: Identifier[210,217] name="console"
                    property: Identifier[218,221] name="log"
                  arguments: Identifier[222,227] name="value"
      body[1]: ExpressionStatement[234,257]
        expression: CallExpression[234,256]
          callee: MemberExpression[234,245]
            object: Identifier[234,240] name="logger"
            property: Identifier[241,245] name="info"
          arguments: Literal[246,255] value="ignored" raw="\"ignored\""
      body[2]: ExpressionStatement[259,297]
        expression: CallExpression[259,296]
          callee: MemberExpression[259,274] computed
            object: Identifier[259,265] name="logger"
            property: Literal[266,273] value="quiet" raw="\"quiet\""
          arguments: CallExpression[275,295]
            callee: MemberExpression[275,283]
              object: Identifier[275,278] name="log"
              property: Identifier[279,283] name="push"
            arguments: Literal[284,294] value="argument" raw="\"argument\""
      body[3]: ExpressionStatement[299,320]
        expression: CallExpression[299,319]
          callee: MemberExpression[299,309]
            object: Identifier[299,305] name="logger"
            property: Identifier[306,309] name="log"
          arguments: Literal[310,318] value="logged" raw="\"logged\""
  body[2]: ExpressionStatement[323,330]
    expression: CallExpression[323,329]
      callee: Identifier[323,327] name="make"
  body[3]: FunctionDeclaration[403,604]
    id: Identifier[412,416] name="kept"
    body: BlockStatement[419,604]
      body[0]: VariableDeclaration[422,509] kind="const"
        declarations: VariableDeclarator[428,508]
          id: Identifier[428,436] name="handlers"
          init: ObjectExpression[439,508]
            properties[0]: Property[443,479] kind="init"
              key: Identifier[443,446] name="run"
              value: ArrowFunctionExpression[448,479]
                body: BlockStatement[454,479]
                  body: ExpressionStatement[459,475]
                    expression: CallExpression[459,474]
                      callee: MemberExpression[459,467]
                        object: Identifier[459,462] name="log"
                        property: Identifier[463,467] name="push"
                      arguments: Literal[468,473] value="run" raw="\"run\""
            properties[1]: Property[483,505] kind="init"
              key: Identifier[483,487] name="bind"
              value: ArrowFunctionExpression[489,505]
                params: ObjectPattern[490,498]
                  properties: Property[492,496] shorthand kind="init"
                    key: Identifier[492,496] name="name"
                    value: Identifier[492,496] name="name"
                body: BlockStatement[503,505]
      body[1]: ExpressionStatement[511,526]
        expression: CallExpression[511,525]
          callee: MemberExpression[511,523]
            object: Identifier[511,519] name="handlers"
            property: Identifier[520,523] name="run"
      body[2]: TryStatement[528,602]
        block: BlockStatement[532,559]
          body: ExpressionStatement[536,556]
            expression: CallExpression[536,555]
              callee: MemberExpression[536,549]
                object: Identifier[536,544] name="handlers"
                property: Identifier[545,549] name="bind"
              arguments: Literal[550,554] raw="null"
        handler: CatchClause[560,602]
          param: Identifier[567,572] name="error"
          body: BlockStatement[574,602]
            body: ExpressionStatement[578,599]
              expression: CallExpression[578,598]
                callee: MemberExpression[578,586]
                  object: Identifier[578,581] name="log"
                  property: Identifier[582,586] name="push"
                arguments: MemberExpression[587,597]
                  object: Identifier[587,592] name="error"
                  property: Identifier[593,597] name="name"
  body[4]: ExpressionStatement[605,612]
    expression: CallExpression[605,611]
      callee: Identifier[605,609] name="kept"
  body[5]: ExpressionStatement[613,630]
    expression: CallExpression[613,629]
      callee: MemberExpression[613,624]
        object: Identifier[613,620] name="console"
        property: Identifier[621,624] name="log"
      arguments: Identifier[625,628] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make() {
  const logger = {
    info: () => {},
    quiet: function () {},
    log: (value) => console.log(value),
  };
  logger.info("ignored");
  logger["quiet"](log.push("argument"));
  logger.log("logged");
}
make();
function kept() {
  const handlers = {
    run: () => {
      log.push("run");
    },
    bind: ({ name }) => {},
  };
  handlers.run();
  try {
    handlers.bind(null);
  } catch (error) {
    log.push(error.name);
  }
}
kept();
console.log(log);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(){const logger={info:()=>{},quiet:function(){},log:value=>console.log(value)};logger.info("ignored");logger["quiet"](log.push("argument"));logger.log("logged")}make();function kept(){const handlers={run:()=>{log.push("run")},bind:({name})=>{}};handlers.run();try{handlers.bind(null)}catch(error){log.push(error.name)}}kept();console.log(log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(){log.push("argument"),console.log("logged")}make();function kept(){let handlers={run:()=>{log.push("run")},bind:({name})=>{}};handlers.run();try{handlers.bind(null)}catch(error){log.push(error.name)}}kept(),console.log(log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];log.push("argument"),console.log("logged");{let o={run:()=>{log.push("run")},bind:({name:o})=>{}};o.run();try{o.bind(null)}catch(o){log.push(o.name)}}console.log(log);
```

## prints {"mode":"copy"}: code

```
// A call of an empty function read off an object inlined at each read runs
// only its arguments.
var log = [];
function make() {
	const logger = {
		info: () => {},
		quiet: function () {},
		log: (value) => console.log(value)
	};
	logger.info("ignored");
	logger["quiet"](log.push("argument"));
	logger.log("logged");
}
make();
// One whose body runs, or a pattern binding what it takes, still runs.
function kept() {
	const handlers = {
		run: () => {
			log.push("run");
		},
		bind: ({ name }) => {}
	};
	handlers.run();
	try {
		handlers.bind(null);
	} catch (error) {
		log.push(error.name);
	}
}
kept();
console.log(log);

```
