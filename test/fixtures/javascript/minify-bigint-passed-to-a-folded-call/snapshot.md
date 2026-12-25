## tokenizes: tokens

```
comment[0,81|2,81|0,2]// const[82,87] name[88,93] =[94,95] [[96,97] ][97,98] ;[98,99] function[100,108] name[109,116] ([116,117] name[117,120] )[120,121] {[122,123] try[125,128] {[129,130] name[133,136] ([136,137] )[137,138] ;[138,139] name[142,147] .[147,148] name[148,152] ([152,153] string[153,159|154,158]="none" )[159,160] ;[160,161] }[163,164] catch[165,170] ([171,172] name[172,177] )[177,178] {[179,180] name[183,188] .[188,189] name[189,193] ([193,194] name[194,199] .[199,200] name[200,204] )[204,205] ;[205,206] }[208,209] }[210,211] name[212,219] ([219,220] ([220,221] )[221,222] =>[223,225] {[226,227] ([229,230] ([230,231] name[231,232] ,[232,233] name[234,235] )[235,236] =>[237,239] name[240,241] <</>>/>>>[242,245] name[246,247] )[247,248] ([248,249] num[249,251]=1n ,[251,252] num[253,254] )[254,255] ;[255,256] }[257,258] )[258,259] ;[259,260] name[261,268] ([268,269] ([269,270] )[270,271] =>[272,274] {[275,276] ([278,279] ([279,280] name[280,281] ,[281,282] name[283,284] )[284,285] =>[286,288] name[289,290] <</>>/>>>[291,294] name[295,296] )[296,297] ([297,298] num[298,300]=1n ,[300,301] num[302,304]=1n )[304,305] ;[305,306] }[307,308] )[308,309] ;[309,310] name[311,318] ([318,319] ([319,320] )[320,321] =>[322,324] {[325,326] ([328,329] ([329,330] name[330,331] ,[331,332] name[333,334] )[334,335] =>[336,338] name[339,340] +/-[341,342] name[343,344] )[344,345] ([345,346] num[346,348]=1n ,[348,349] num[350,351] )[351,352] ;[352,353] }[354,355] )[355,356] ;[356,357] name[358,365] ([365,366] ([366,367] )[367,368] =>[369,371] {[372,373] ([375,376] ([376,377] name[377,378] ,[378,379] name[380,381] )[381,382] =>[383,385] name[386,387] *[388,389] name[390,391] )[391,392] ([392,393] num[393,394] ,[394,395] num[396,398]=1n )[398,399] ;[399,400] }[401,402] )[402,403] ;[403,404] name[405,412] ([412,413] ([413,414] )[414,415] =>[416,418] {[419,420] ([422,423] ([423,424] name[424,425] )[425,426] =>[427,429] +/-[430,431] name[431,432] )[432,433] ([433,434] num[434,436]=1n )[436,437] ;[437,438] }[439,440] )[440,441] ;[441,442] name[443,450] ([450,451] ([451,452] )[452,453] =>[454,456] {[457,458] ([460,461] ([461,462] name[462,463] )[463,464] =>[465,467] ([468,469] ([469,470] name[470,471] )[471,472] =>[473,475] name[476,477] +/-[478,479] num[480,481] )[481,482] ([482,483] name[483,484] )[484,485] )[485,486] ([486,487] num[487,489]=1n )[489,490] ;[490,491] }[492,493] )[493,494] ;[494,495] function[496,504] name[505,510] ([510,511] name[511,512] ,[512,513] name[514,515] )[515,516] {[517,518] return[520,526] name[527,528] <</>>/>>>[529,532] name[533,534] ;[534,535] }[536,537] name[538,545] ([545,546] ([546,547] )[547,548] =>[549,551] {[552,553] name[555,560] ([560,561] num[561,563]=1n ,[563,564] num[565,566] )[566,567] ;[567,568] }[569,570] )[570,571] ;[571,572] comment[573,624|575,624|573,575]// name[625,632] ([632,633] ([633,634] )[634,635] =>[636,638] {[639,640] ([642,643] ([643,644] name[644,645] ,[645,646] name[647,648] )[648,649] =>[650,652] name[653,654] </>/<=/>=[655,656] name[657,658] )[658,659] ([659,660] num[660,662]=1n ,[662,663] num[664,665] )[665,666] ;[666,667] }[668,669] )[669,670] ;[670,671] name[672,679] ([679,680] ([680,681] )[681,682] =>[683,685] {[686,687] ([689,690] ([690,691] name[691,692] ,[692,693] name[694,695] )[695,696] =>[697,699] name[700,701] +/-[702,703] name[704,705] )[705,706] ([706,707] num[707,709]=1n ,[709,710] num[711,713]=2n )[713,714] ;[714,715] }[716,717] )[717,718] ;[718,719] name[720,727] .[727,728] name[728,731] ([731,732] name[732,737] .[737,738] name[738,742] ([742,743] )[743,744] )[744,745] ;[745,746] end=747
```

## parses: tree

```
Program[0,747] sourceType="module"
  body[0]: VariableDeclaration[82,99] kind="const"
    declarations: VariableDeclarator[88,98]
      id: Identifier[88,93] name="names"
      init: ArrayExpression[96,98]
  body[1]: FunctionDeclaration[100,211]
    id: Identifier[109,116] name="attempt"
    params: Identifier[117,120] name="run"
    body: BlockStatement[122,211]
      body: TryStatement[125,209]
        block: BlockStatement[129,164]
          body[0]: ExpressionStatement[133,139]
            expression: CallExpression[133,138]
              callee: Identifier[133,136] name="run"
          body[1]: ExpressionStatement[142,161]
            expression: CallExpression[142,160]
              callee: MemberExpression[142,152]
                object: Identifier[142,147] name="names"
                property: Identifier[148,152] name="push"
              arguments: Literal[153,159] value="none" raw="\"none\""
        handler: CatchClause[165,209]
          param: Identifier[172,177] name="error"
          body: BlockStatement[179,209]
            body: ExpressionStatement[183,206]
              expression: CallExpression[183,205]
                callee: MemberExpression[183,193]
                  object: Identifier[183,188] name="names"
                  property: Identifier[189,193] name="push"
                arguments: MemberExpression[194,204]
                  object: Identifier[194,199] name="error"
                  property: Identifier[200,204] name="name"
  body[2]: ExpressionStatement[212,260]
    expression: CallExpression[212,259]
      callee: Identifier[212,219] name="attempt"
      arguments: ArrowFunctionExpression[220,258]
        body: BlockStatement[226,258]
          body: ExpressionStatement[229,256]
            expression: CallExpression[229,255]
              callee: ArrowFunctionExpression[230,247] expression
                params[0]: Identifier[231,232] name="a"
                params[1]: Identifier[234,235] name="b"
                body: BinaryExpression[240,247] operator=">>>"
                  left: Identifier[240,241] name="a"
                  right: Identifier[246,247] name="b"
              arguments[0]: Literal[249,251] value=1n raw="1n"
              arguments[1]: Literal[253,254] value=1 raw="1"
  body[3]: ExpressionStatement[261,310]
    expression: CallExpression[261,309]
      callee: Identifier[261,268] name="attempt"
      arguments: ArrowFunctionExpression[269,308]
        body: BlockStatement[275,308]
          body: ExpressionStatement[278,306]
            expression: CallExpression[278,305]
              callee: ArrowFunctionExpression[279,296] expression
                params[0]: Identifier[280,281] name="a"
                params[1]: Identifier[283,284] name="b"
                body: BinaryExpression[289,296] operator=">>>"
                  left: Identifier[289,290] name="a"
                  right: Identifier[295,296] name="b"
              arguments[0]: Literal[298,300] value=1n raw="1n"
              arguments[1]: Literal[302,304] value=1n raw="1n"
  body[4]: ExpressionStatement[311,357]
    expression: CallExpression[311,356]
      callee: Identifier[311,318] name="attempt"
      arguments: ArrowFunctionExpression[319,355]
        body: BlockStatement[325,355]
          body: ExpressionStatement[328,353]
            expression: CallExpression[328,352]
              callee: ArrowFunctionExpression[329,344] expression
                params[0]: Identifier[330,331] name="a"
                params[1]: Identifier[333,334] name="b"
                body: BinaryExpression[339,344] operator="-"
                  left: Identifier[339,340] name="a"
                  right: Identifier[343,344] name="b"
              arguments[0]: Literal[346,348] value=1n raw="1n"
              arguments[1]: Literal[350,351] value=1 raw="1"
  body[5]: ExpressionStatement[358,404]
    expression: CallExpression[358,403]
      callee: Identifier[358,365] name="attempt"
      arguments: ArrowFunctionExpression[366,402]
        body: BlockStatement[372,402]
          body: ExpressionStatement[375,400]
            expression: CallExpression[375,399]
              callee: ArrowFunctionExpression[376,391] expression
                params[0]: Identifier[377,378] name="a"
                params[1]: Identifier[380,381] name="b"
                body: BinaryExpression[386,391] operator="*"
                  left: Identifier[386,387] name="a"
                  right: Identifier[390,391] name="b"
              arguments[0]: Literal[393,394] value=1 raw="1"
              arguments[1]: Literal[396,398] value=1n raw="1n"
  body[6]: ExpressionStatement[405,442]
    expression: CallExpression[405,441]
      callee: Identifier[405,412] name="attempt"
      arguments: ArrowFunctionExpression[413,440]
        body: BlockStatement[419,440]
          body: ExpressionStatement[422,438]
            expression: CallExpression[422,437]
              callee: ArrowFunctionExpression[423,432] expression
                params: Identifier[424,425] name="a"
                body: UnaryExpression[430,432] prefix operator="+"
                  argument: Identifier[431,432] name="a"
              arguments: Literal[434,436] value=1n raw="1n"
  body[7]: ExpressionStatement[443,495]
    expression: CallExpression[443,494]
      callee: Identifier[443,450] name="attempt"
      arguments: ArrowFunctionExpression[451,493]
        body: BlockStatement[457,493]
          body: ExpressionStatement[460,491]
            expression: CallExpression[460,490]
              callee: ArrowFunctionExpression[461,485] expression
                params: Identifier[462,463] name="a"
                body: CallExpression[468,485]
                  callee: ArrowFunctionExpression[469,481] expression
                    params: Identifier[470,471] name="b"
                    body: BinaryExpression[476,481] operator="-"
                      left: Identifier[476,477] name="b"
                      right: Literal[480,481] value=1 raw="1"
                  arguments: Identifier[483,484] name="a"
              arguments: Literal[487,489] value=1n raw="1n"
  body[8]: FunctionDeclaration[496,537]
    id: Identifier[505,510] name="shift"
    params[0]: Identifier[511,512] name="a"
    params[1]: Identifier[514,515] name="b"
    body: BlockStatement[517,537]
      body: ReturnStatement[520,535]
        argument: BinaryExpression[527,534] operator=">>>"
          left: Identifier[527,528] name="a"
          right: Identifier[533,534] name="b"
  body[9]: ExpressionStatement[538,572]
    expression: CallExpression[538,571]
      callee: Identifier[538,545] name="attempt"
      arguments: ArrowFunctionExpression[546,570]
        body: BlockStatement[552,570]
          body: ExpressionStatement[555,568]
            expression: CallExpression[555,567]
              callee: Identifier[555,560] name="shift"
              arguments[0]: Literal[561,563] value=1n raw="1n"
              arguments[1]: Literal[565,566] value=1 raw="1"
  body[10]: ExpressionStatement[625,671]
    expression: CallExpression[625,670]
      callee: Identifier[625,632] name="attempt"
      arguments: ArrowFunctionExpression[633,669]
        body: BlockStatement[639,669]
          body: ExpressionStatement[642,667]
            expression: CallExpression[642,666]
              callee: ArrowFunctionExpression[643,658] expression
                params[0]: Identifier[644,645] name="a"
                params[1]: Identifier[647,648] name="b"
                body: BinaryExpression[653,658] operator="<"
                  left: Identifier[653,654] name="a"
                  right: Identifier[657,658] name="b"
              arguments[0]: Literal[660,662] value=1n raw="1n"
              arguments[1]: Literal[664,665] value=2 raw="2"
  body[11]: ExpressionStatement[672,719]
    expression: CallExpression[672,718]
      callee: Identifier[672,679] name="attempt"
      arguments: ArrowFunctionExpression[680,717]
        body: BlockStatement[686,717]
          body: ExpressionStatement[689,715]
            expression: CallExpression[689,714]
              callee: ArrowFunctionExpression[690,705] expression
                params[0]: Identifier[691,692] name="a"
                params[1]: Identifier[694,695] name="b"
                body: BinaryExpression[700,705] operator="-"
                  left: Identifier[700,701] name="a"
                  right: Identifier[704,705] name="b"
              arguments[0]: Literal[707,709] value=1n raw="1n"
              arguments[1]: Literal[711,713] value=2n raw="2n"
  body[12]: ExpressionStatement[720,746]
    expression: CallExpression[720,745]
      callee: MemberExpression[720,731]
        object: Identifier[720,727] name="console"
        property: Identifier[728,731] name="log"
      arguments: CallExpression[732,744]
        callee: MemberExpression[732,742]
          object: Identifier[732,737] name="names"
          property: Identifier[738,742] name="join"
```

## prints {"mode":"beautify"}: code

```
const names = [];
function attempt(run) {
  try {
    run();
    names.push("none");
  } catch (error) {
    names.push(error.name);
  }
}
attempt(() => {
  ((a, b) => a >>> b)(1n, 1);
});
attempt(() => {
  ((a, b) => a >>> b)(1n, 1n);
});
attempt(() => {
  ((a, b) => a - b)(1n, 1);
});
attempt(() => {
  ((a, b) => a * b)(1, 1n);
});
attempt(() => {
  ((a) => +a)(1n);
});
attempt(() => {
  ((a) => ((b) => b - 1)(a))(1n);
});
function shift(a, b) {
  return a >>> b;
}
attempt(() => {
  shift(1n, 1);
});
attempt(() => {
  ((a, b) => a < b)(1n, 2);
});
attempt(() => {
  ((a, b) => a - b)(1n, 2n);
});
console.log(names.join());
```

## prints {"mode":"minify"}: code

```
const names=[];function attempt(run){try{run();names.push("none")}catch(error){names.push(error.name)}}attempt(()=>{((a,b)=>a>>>b)(1n,1)});attempt(()=>{((a,b)=>a>>>b)(1n,1n)});attempt(()=>{((a,b)=>a-b)(1n,1)});attempt(()=>{((a,b)=>a*b)(1,1n)});attempt(()=>{(a=>+a)(1n)});attempt(()=>{(a=>(b=>b-1)(a))(1n)});function shift(a,b){return a>>>b}attempt(()=>{shift(1n,1)});attempt(()=>{((a,b)=>a<b)(1n,2)});attempt(()=>{((a,b)=>a-b)(1n,2n)});console.log(names.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const names=[];function attempt(run){try{run(),names.push("none")}catch(error){names.push(error.name)}}attempt(()=>{1n>>>1}),attempt(()=>{(b=>1n>>>b)(1n)}),attempt(()=>{1n-1}),attempt(()=>{1*1n}),attempt(()=>{+1n}),attempt(()=>{1n-1});function shift(a,b){return a>>>b}attempt(()=>{shift(1n,1)}),attempt(()=>{}),attempt(()=>{(b=>1n-b)(2n)}),console.log(names.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let t=[];function a(a){try{a(),t.push("none")}catch(a){t.push(a.name)}}a(()=>{1n>>>1}),a(()=>{((t,a)=>t>>>a)(1n,1n)}),a(()=>{1n-1}),a(()=>{1*1n}),a(()=>{+1n}),a(()=>{1n-1}),a(()=>{1n>>>1}),a(()=>{}),a(()=>{((t,a)=>t-a)(1n,2n)}),console.log(t.join());
```

## prints {"mode":"copy"}: code

```
// Arithmetic mixing a BigInt with a number throws, nobody reading what it gives.
const names = [];
function attempt(run) {
	try {
		run();
		names.push("none");
	} catch (error) {
		names.push(error.name);
	}
}
attempt(() => {
	((a, b) => a >>> b)(1n, 1);
});
attempt(() => {
	((a, b) => a >>> b)(1n, 1n);
});
attempt(() => {
	((a, b) => a - b)(1n, 1);
});
attempt(() => {
	((a, b) => a * b)(1, 1n);
});
attempt(() => {
	((a) => +a)(1n);
});
attempt(() => {
	((a) => ((b) => b - 1)(a))(1n);
});
function shift(a, b) {
	return a >>> b;
}
attempt(() => {
	shift(1n, 1);
});
// Neither a comparison nor two of one kind throws.
attempt(() => {
	((a, b) => a < b)(1n, 2);
});
attempt(() => {
	((a, b) => a - b)(1n, 2n);
});
console.log(names.join());

```
