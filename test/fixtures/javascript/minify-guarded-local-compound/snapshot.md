## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,28] ,[28,29] name[30,36] )[36,37] {[38,39] if[41,43] ([44,45] name[45,50] )[50,51] name[52,57] _=[58,60] name[61,65] ;[65,66] name[68,74] ([74,75] name[75,80] )[80,81] ;[81,82] }[83,84] function[86,94] name[95,102] ([102,103] name[103,108] ,[108,109] name[110,114] ,[114,115] name[116,122] )[122,123] {[124,125] name[127,132] &&[133,135] ([136,137] name[137,142] _=[143,145] name[146,150] )[150,151] ;[151,152] name[154,160] ([160,161] name[161,166] )[166,167] ;[167,168] }[169,170] function[172,180] name[181,187] ([187,188] name[188,193] ,[193,194] name[195,199] ,[199,200] name[201,207] )[207,208] {[209,210] name[212,217] ?[218,219] name[220,225] _=[226,228] name[229,233] :[234,235] name[236,241] ++/--[241,243] ;[243,244] name[246,252] ([252,253] name[253,258] )[258,259] ;[259,260] }[261,262] for[264,267] ([268,269] const[269,274] name[275,280] name[281,283] [[284,285] num[285,286] ,[286,287] num[288,289] ,[289,290] string[291,293|292,292]="" ,[293,294] string[295,298|296,297]="x" ,[298,299] num[300,302]=0n ,[302,303] num[304,306]=2n ][306,307] )[307,308] {[309,310] const[312,317] name[318,322] =[323,324] typeof[325,331] name[332,337] ==/!=/===/!==[338,341] string[342,350|343,349]="bigint" ?[351,352] num[353,355]=3n :[356,357] num[358,359] ;[359,360] name[362,369] ([369,370] name[370,375] ,[375,376] name[377,381] ,[381,382] name[383,390] .[390,391] name[391,394] )[394,395] ;[395,396] name[398,405] ([405,406] name[406,411] ,[411,412] name[413,417] ,[417,418] name[419,426] .[426,427] name[427,430] )[430,431] ;[431,432] name[434,440] ([440,441] name[441,446] ,[446,447] name[448,452] ,[452,453] name[454,461] .[461,462] name[462,465] )[465,466] ;[466,467] }[468,469] const[471,476] name[477,486] =[487,488] {[489,490] name[492,499] ([499,500] )[500,501] {[502,503] name[506,513] .[513,514] name[514,517] ([517,518] string[518,527|519,526]="convert" )[527,528] ;[528,529] return[532,538] num[539,540] ;[540,541] }[543,544] }[545,546] ;[546,547] name[548,555] ([555,556] name[556,565] ,[565,566] num[567,568] ,[568,569] name[570,577] .[577,578] name[578,581] )[581,582] ;[582,583] name[584,591] ([591,592] name[592,601] ,[601,602] num[603,604] ,[604,605] name[606,613] .[613,614] name[614,617] )[617,618] ;[618,619] for[621,624] ([625,626] const[626,631] name[632,637] name[638,640] [[641,642] name[642,648] ([648,649] string[649,658|650,657]="operand" )[658,659] ,[659,660] {[661,662] name[663,670] ([670,671] )[671,672] {[673,674] throw[675,680] name[681,686] ([686,687] string[687,693|688,692]="stop" )[693,694] ;[694,695] }[696,697] }[698,699] ][699,700] )[700,701] {[702,703] try[705,708] {[709,710] name[713,720] ([720,721] name[721,726] ,[726,727] num[728,729] ,[729,730] name[731,738] .[738,739] name[739,742] )[742,743] ;[743,744] }[746,747] catch[748,753] ([754,755] name[755,760] )[760,761] {[762,763] name[766,773] .[773,774] name[774,777] ([777,778] name[778,783] .[783,784] name[784,788] )[788,789] ;[789,790] }[792,793] }[794,795] end=796
```

## parses: tree

```
Program[0,796] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,16] name="guarded"
    params[0]: Identifier[17,22] name="value"
    params[1]: Identifier[24,28] name="step"
    params[2]: Identifier[30,36] name="report"
    body: BlockStatement[38,84]
      body[0]: IfStatement[41,66]
        test: Identifier[45,50] name="value"
        consequent: ExpressionStatement[52,66]
          expression: AssignmentExpression[52,65] operator="+="
            left: Identifier[52,57] name="value"
            right: Identifier[61,65] name="step"
      body[1]: ExpressionStatement[68,82]
        expression: CallExpression[68,81]
          callee: Identifier[68,74] name="report"
          arguments: Identifier[75,80] name="value"
  body[1]: FunctionDeclaration[86,170]
    id: Identifier[95,102] name="logical"
    params[0]: Identifier[103,108] name="value"
    params[1]: Identifier[110,114] name="step"
    params[2]: Identifier[116,122] name="report"
    body: BlockStatement[124,170]
      body[0]: ExpressionStatement[127,152]
        expression: LogicalExpression[127,151] operator="&&"
          left: Identifier[127,132] name="value"
          right: AssignmentExpression[137,150] operator="+="
            left: Identifier[137,142] name="value"
            right: Identifier[146,150] name="step"
      body[1]: ExpressionStatement[154,168]
        expression: CallExpression[154,167]
          callee: Identifier[154,160] name="report"
          arguments: Identifier[161,166] name="value"
  body[2]: FunctionDeclaration[172,262]
    id: Identifier[181,187] name="chosen"
    params[0]: Identifier[188,193] name="value"
    params[1]: Identifier[195,199] name="step"
    params[2]: Identifier[201,207] name="report"
    body: BlockStatement[209,262]
      body[0]: ExpressionStatement[212,244]
        expression: ConditionalExpression[212,243]
          test: Identifier[212,217] name="value"
          consequent: AssignmentExpression[220,233] operator="+="
            left: Identifier[220,225] name="value"
            right: Identifier[229,233] name="step"
          alternate: UpdateExpression[236,243] operator="--"
            argument: Identifier[236,241] name="value"
      body[1]: ExpressionStatement[246,260]
        expression: CallExpression[246,259]
          callee: Identifier[246,252] name="report"
          arguments: Identifier[253,258] name="value"
  body[3]: ForOfStatement[264,469]
    left: VariableDeclaration[269,280] kind="const"
      declarations: VariableDeclarator[275,280]
        id: Identifier[275,280] name="value"
    right: ArrayExpression[284,307]
      elements[0]: Literal[285,286] value=0 raw="0"
      elements[1]: Literal[288,289] value=2 raw="2"
      elements[2]: Literal[291,293] raw="\"\""
      elements[3]: Literal[295,298] value="x" raw="\"x\""
      elements[4]: Literal[300,302] value=0n raw="0n"
      elements[5]: Literal[304,306] value=2n raw="2n"
    body: BlockStatement[309,469]
      body[0]: VariableDeclaration[312,360] kind="const"
        declarations: VariableDeclarator[318,359]
          id: Identifier[318,322] name="step"
          init: ConditionalExpression[325,359]
            test: BinaryExpression[325,350] operator="==="
              left: UnaryExpression[325,337] prefix operator="typeof"
                argument: Identifier[332,337] name="value"
              right: Literal[342,350] value="bigint" raw="\"bigint\""
            consequent: Literal[353,355] value=3n raw="3n"
            alternate: Literal[358,359] value=3 raw="3"
      body[1]: ExpressionStatement[362,396]
        expression: CallExpression[362,395]
          callee: Identifier[362,369] name="guarded"
          arguments[0]: Identifier[370,375] name="value"
          arguments[1]: Identifier[377,381] name="step"
          arguments[2]: MemberExpression[383,394]
            object: Identifier[383,390] name="console"
            property: Identifier[391,394] name="log"
      body[2]: ExpressionStatement[398,432]
        expression: CallExpression[398,431]
          callee: Identifier[398,405] name="logical"
          arguments[0]: Identifier[406,411] name="value"
          arguments[1]: Identifier[413,417] name="step"
          arguments[2]: MemberExpression[419,430]
            object: Identifier[419,426] name="console"
            property: Identifier[427,430] name="log"
      body[3]: ExpressionStatement[434,467]
        expression: CallExpression[434,466]
          callee: Identifier[434,440] name="chosen"
          arguments[0]: Identifier[441,446] name="value"
          arguments[1]: Identifier[448,452] name="step"
          arguments[2]: MemberExpression[454,465]
            object: Identifier[454,461] name="console"
            property: Identifier[462,465] name="log"
  body[4]: VariableDeclaration[471,547] kind="const"
    declarations: VariableDeclarator[477,546]
      id: Identifier[477,486] name="converted"
      init: ObjectExpression[489,546]
        properties: Property[492,544] method kind="init"
          key: Identifier[492,499] name="valueOf"
          value: FunctionExpression[499,544]
            body: BlockStatement[502,544]
              body[0]: ExpressionStatement[506,529]
                expression: CallExpression[506,528]
                  callee: MemberExpression[506,517]
                    object: Identifier[506,513] name="console"
                    property: Identifier[514,517] name="log"
                  arguments: Literal[518,527] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[532,541]
                argument: Literal[539,540] value=4 raw="4"
  body[5]: ExpressionStatement[548,583]
    expression: CallExpression[548,582]
      callee: Identifier[548,555] name="guarded"
      arguments[0]: Identifier[556,565] name="converted"
      arguments[1]: Literal[567,568] value=3 raw="3"
      arguments[2]: MemberExpression[570,581]
        object: Identifier[570,577] name="console"
        property: Identifier[578,581] name="log"
  body[6]: ExpressionStatement[584,619]
    expression: CallExpression[584,618]
      callee: Identifier[584,591] name="logical"
      arguments[0]: Identifier[592,601] name="converted"
      arguments[1]: Literal[603,604] value=3 raw="3"
      arguments[2]: MemberExpression[606,617]
        object: Identifier[606,613] name="console"
        property: Identifier[614,617] name="log"
  body[7]: ForOfStatement[621,795]
    left: VariableDeclaration[626,637] kind="const"
      declarations: VariableDeclarator[632,637]
        id: Identifier[632,637] name="value"
    right: ArrayExpression[641,700]
      elements[0]: CallExpression[642,659]
        callee: Identifier[642,648] name="Symbol"
        arguments: Literal[649,658] value="operand" raw="\"operand\""
      elements[1]: ObjectExpression[661,699]
        properties: Property[663,697] method kind="init"
          key: Identifier[663,670] name="valueOf"
          value: FunctionExpression[670,697]
            body: BlockStatement[673,697]
              body: ThrowStatement[675,695]
                argument: CallExpression[681,694]
                  callee: Identifier[681,686] name="Error"
                  arguments: Literal[687,693] value="stop" raw="\"stop\""
    body: BlockStatement[702,795]
      body: TryStatement[705,793]
        block: BlockStatement[709,747]
          body: ExpressionStatement[713,744]
            expression: CallExpression[713,743]
              callee: Identifier[713,720] name="guarded"
              arguments[0]: Identifier[721,726] name="value"
              arguments[1]: Literal[728,729] value=1 raw="1"
              arguments[2]: MemberExpression[731,742]
                object: Identifier[731,738] name="console"
                property: Identifier[739,742] name="log"
        handler: CatchClause[748,793]
          param: Identifier[755,760] name="error"
          body: BlockStatement[762,793]
            body: ExpressionStatement[766,790]
              expression: CallExpression[766,789]
                callee: MemberExpression[766,777]
                  object: Identifier[766,773] name="console"
                  property: Identifier[774,777] name="log"
                arguments: MemberExpression[778,788]
                  object: Identifier[778,783] name="error"
                  property: Identifier[784,788] name="name"
```

## prints {"mode":"beautify"}: code

```
function guarded(value, step, report) {
  if (value) value += step;
  report(value);
}

function logical(value, step, report) {
  value && (value += step);
  report(value);
}

function chosen(value, step, report) {
  value ? value += step : value--;
  report(value);
}

for (const value of [0, 2, "", "x", 0n, 2n]) {
  const step = typeof value === "bigint" ? 3n : 3;
  guarded(value, step, console.log);
  logical(value, step, console.log);
  chosen(value, step, console.log);
}

const converted = {
  valueOf() {
    console.log("convert");
    return 4;
  },
};
guarded(converted, 3, console.log);
logical(converted, 3, console.log);

for (
  const value of [
    Symbol("operand"),
    {
      valueOf() {
        throw Error("stop");
      },
    }
  ]
) {
  try {
    guarded(value, 1, console.log);
  } catch (error) {
    console.log(error.name);
  }
}
```

## prints {"mode":"minify"}: code

```
function guarded(value,step,report){if(value)value+=step;report(value)}function logical(value,step,report){value&&(value+=step);report(value)}function chosen(value,step,report){value?value+=step:value--;report(value)}for(const value of[0,2,"","x",0n,2n]){const step=typeof value==="bigint"?3n:3;guarded(value,step,console.log);logical(value,step,console.log);chosen(value,step,console.log)}const converted={valueOf(){console.log("convert");return 4}};guarded(converted,3,console.log);logical(converted,3,console.log);for(const value of[Symbol("operand"),{valueOf(){throw Error("stop")}}]){try{guarded(value,1,console.log)}catch(error){console.log(error.name)}}
```

## prints {"compress":{"defaults":false,"conditionals":true,"sequences":true},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function guarded(value,step,report){value&&(value+=step),report(value)}function logical(value,step,report){value&&(value+=step),report(value)}function chosen(value,step,report){value?value+=step:value--,report(value)}for(let value of[0,2,"","x",0n,2n]){let step="bigint"==typeof value?3n:3;guarded(value,step,console.log),logical(value,step,console.log),chosen(value,step,console.log)}const converted={valueOf:()=>(console.log("convert"),4)};guarded(converted,3,console.log),logical(converted,3,console.log);for(let value of[Symbol("operand"),{valueOf(){throw Error("stop")}}])try{guarded(value,1,console.log)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function guarded(value, step, report) {
	if (value) value += step;
	report(value);
}

function logical(value, step, report) {
	value && (value += step);
	report(value);
}

function chosen(value, step, report) {
	value ? value += step : value--;
	report(value);
}

for (const value of [0, 2, "", "x", 0n, 2n]) {
	const step = typeof value === "bigint" ? 3n : 3;
	guarded(value, step, console.log);
	logical(value, step, console.log);
	chosen(value, step, console.log);
}

const converted = {
	valueOf() {
		console.log("convert");
		return 4;
	}
};
guarded(converted, 3, console.log);
logical(converted, 3, console.log);

for (const value of [Symbol("operand"), { valueOf() { throw Error("stop"); } }]) {
	try {
		guarded(value, 1, console.log);
	} catch (error) {
		console.log(error.name);
	}
}

```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"sequences":true},"mangle":false}: code

```
function guarded(value,step,report){value&&(value+=step),report(value)}function logical(value,step,report){value&&(value+=step),report(value)}function chosen(value,step,report){value?value+=step:value--,report(value)}for(let value of[0,2,"","x",0n,2n]){let step="bigint"==typeof value?3n:3;guarded(value,step,console.log),logical(value,step,console.log),chosen(value,step,console.log)}const converted={valueOf:()=>(console.log("convert"),4)};guarded(converted,3,console.log),logical(converted,3,console.log);for(let value of[Symbol("operand"),{valueOf(){throw Error("stop")}}])try{guarded(value,1,console.log)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"sequences":true},"mangle":false,"map":true}: code

```
function guarded(value,step,report){value&&(value+=step),report(value)}function logical(value,step,report){value&&(value+=step),report(value)}function chosen(value,step,report){value?value+=step:value--,report(value)}for(let value of[0,2,"","x",0n,2n]){let step="bigint"==typeof value?3n:3;guarded(value,step,console.log),logical(value,step,console.log),chosen(value,step,console.log)}const converted={valueOf:()=>(console.log("convert"),4)};guarded(converted,3,console.log),logical(converted,3,console.log);for(let value of[Symbol("operand"),{valueOf(){throw Error("stop")}}])try{guarded(value,1,console.log)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"sequences":true},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 guarded( <- 1:9 guarded
1:17 value, <- 1:17 value
1:23 step, <- 1:24 step
1:28 report){ <- 1:30 report
1:36 value&& <- 2:5 value
1:43 ( <- 2:12
1:44 value+= <- 2:12 value
1:51 step), <- 2:21 step
1:57 report( <- 3:1 report
1:64 value)} <- 3:8 value
1:71 function  <- 6:0
1:80 logical( <- 6:9 logical
1:88 value, <- 6:17 value
1:94 step, <- 6:24 step
1:99 report){ <- 6:30 report
1:107 value&& <- 7:1 value
1:114 ( <- 7:11
1:115 value+= <- 7:11 value
1:122 step), <- 7:20 step
1:128 report( <- 8:1 report
1:135 value)} <- 8:8 value
1:142 function  <- 11:0
1:151 chosen( <- 11:9 chosen
1:158 value, <- 11:16 value
1:164 step, <- 11:23 step
1:169 report){ <- 11:29 report
1:177 value? <- 12:1 value
1:183 value+= <- 12:9 value
1:190 step: <- 12:18 step
1:195 value--, <- 12:25 value
1:203 report( <- 13:1 report
1:210 value)} <- 13:8 value
1:217 for( <- 16:0
1:221 let  <- 16:5
1:225 value of <- 16:11 value
1:233 [ <- 16:20
1:234 0, <- 16:21
1:236 2, <- 16:24
1:238 "", <- 16:27
1:241 "x", <- 16:31
1:245 0n, <- 16:36
1:248 2n]) <- 16:40
1:252 { <- 16:45
1:253 let  <- 17:1
1:257 step= <- 17:7 step
1:262 "bigint"== <- 17:31
1:272 typeof  <- 17:14
1:279 value? <- 17:21 value
1:285 3n: <- 17:42
1:288 3; <- 17:47
1:290 guarded( <- 18:1 guarded
1:298 value, <- 18:9 value
1:304 step, <- 18:16 step
1:309 console.log), <- 18:22 console
1:322 logical( <- 19:1 logical
1:330 value, <- 19:9 value
1:336 step, <- 19:16 step
1:341 console.log), <- 19:22 console
1:354 chosen( <- 20:1 chosen
1:361 value, <- 20:8 value
1:367 step, <- 20:15 step
1:372 console.log)} <- 20:21 console
1:385 const  <- 23:0
1:391 converted= <- 23:6 converted
1:401 { <- 23:18
1:402 valueOf: <- 24:1
1:410 ()=> <- 24:8
1:414 ( <- 26:2
1:415 console.log( <- 25:2 console
1:427 "convert"), <- 25:14
1:438 4)}; <- 26:9
1:442 guarded( <- 29:0 guarded
1:450 converted, <- 29:8 converted
1:460 3, <- 29:19
1:462 console.log), <- 29:22 console
1:475 logical( <- 30:0 logical
1:483 converted, <- 30:8 converted
1:493 3, <- 30:19
1:495 console.log); <- 30:22 console
1:508 for( <- 32:0
1:512 let  <- 32:5
1:516 value of <- 32:11 value
1:524 [ <- 32:20
1:525 Symbol( <- 32:21 Symbol
1:532 "operand"), <- 32:28
1:543 { <- 32:40
1:544 valueOf(){ <- 32:42
1:554 throw  <- 32:54
1:560 Error( <- 32:60 Error
1:566 "stop")}}]) <- 32:66
1:577 try <- 33:1
1:580 { <- 33:5
1:581 guarded( <- 34:2 guarded
1:589 value, <- 34:10 value
1:595 1, <- 34:17
1:597 console.log)} <- 34:20 console
1:610 catch( <- 35:3
1:616 error){ <- 35:10 error
1:623 console.log( <- 36:2 console
1:635 error.name)} <- 36:14 error
```
