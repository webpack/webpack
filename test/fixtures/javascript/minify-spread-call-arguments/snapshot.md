## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] )[20,21] {[22,23] ([25,26] ([26,27] name[27,32] ,[32,33] name[34,38] )[38,39] =>[40,42] {[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,61] )[61,62] ;[62,63] }[64,65] )[65,66] ([66,67] ...[67,70] [[70,71] num[71,72] ,[72,73] num[74,75] ][75,76] )[76,77] ;[77,78] }[79,80] name[81,91] ([91,92] )[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] ([107,108] ([108,109] ...[109,112] name[112,118] )[118,119] =>[120,122] name[123,129] .[129,130] name[130,136] )[136,137] ([137,138] ...[138,141] [[141,142] num[142,143] ,[143,144] num[145,146] ][146,147] )[147,148] )[148,149] ;[149,150] name[151,154] name[155,160] =[161,162] num[163,164] ;[164,165] const[166,171] name[172,178] =[179,180] null[181,185] ;[185,186] name[187,193] ?.[193,195] ([195,196] ([196,197] name[197,202] =>[203,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,223] )[223,224] )[224,225] ([225,226] ...[226,229] [[229,230] ++/--[230,232] name[232,237] ][237,238] )[238,239] )[239,240] ;[240,241] name[242,249] .[249,250] name[250,253] ([253,254] name[254,259] )[259,260] ;[260,261] ([262,263] ([263,264] name[264,269] =[270,271] name[272,279] .[279,280] name[280,283] ([283,284] string[284,293|285,292]="default" )[293,294] )[294,295] =>[296,298] {[299,300] name[301,308] .[308,309] name[309,312] ([312,313] name[313,318] )[318,319] ;[319,320] }[321,322] )[322,323] ([323,324] ...[324,327] [[327,328] ][328,329] )[329,330] ;[330,331] name[332,339] .[339,340] name[340,343] ([343,344] ([344,345] ([345,346] name[346,349] ,[349,350] name[351,354] )[354,355] =>[356,358] [[359,360] name[360,363] ,[363,364] name[365,368] ][368,369] )[369,370] ([370,371] ...[371,374] [[374,375] name[375,382] .[382,383] name[383,386] ([386,387] string[387,393|388,392]="left" )[393,394] ,[394,395] name[396,403] .[403,404] name[404,407] ([407,408] string[408,415|409,414]="right" )[415,416] ][416,417] )[417,418] )[418,419] ;[419,420] name[421,428] .[428,429] name[429,432] ([432,433] ([433,434] ([434,435] name[435,438] )[438,439] =>[440,442] name[443,446] )[446,447] ([447,448] ...[448,451] [[451,452] ,[452,453] string[454,460|455,459]="tail" ][460,461] )[461,462] )[462,463] ;[463,464] end=465
```

## parses: tree

```
Program[0,465] sourceType="module"
  body[0]: FunctionDeclaration[0,80]
    id: Identifier[9,19] name="logTheNine"
    body: BlockStatement[22,80]
      body: ExpressionStatement[25,78]
        expression: CallExpression[25,77]
          callee: ArrowFunctionExpression[26,65]
            params[0]: Identifier[27,32] name="three"
            params[1]: Identifier[34,38] name="nine"
            body: BlockStatement[43,65]
              body: ExpressionStatement[45,63]
                expression: CallExpression[45,62]
                  callee: MemberExpression[45,56]
                    object: Identifier[45,52] name="console"
                    property: Identifier[53,56] name="log"
                  arguments: Identifier[57,61] name="nine"
          arguments: SpreadElement[67,76]
            argument: ArrayExpression[70,76]
              elements[0]: Literal[71,72] value=3 raw="3"
              elements[1]: Literal[74,75] value=9 raw="9"
  body[1]: ExpressionStatement[81,94]
    expression: CallExpression[81,93]
      callee: Identifier[81,91] name="logTheNine"
  body[2]: ExpressionStatement[95,150]
    expression: CallExpression[95,149]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: CallExpression[107,148]
        callee: ArrowFunctionExpression[108,136] expression
          params: RestElement[109,118]
            argument: Identifier[112,118] name="values"
          body: MemberExpression[123,136]
            object: Identifier[123,129] name="values"
            property: Identifier[130,136] name="length"
        arguments: SpreadElement[138,147]
          argument: ArrayExpression[141,147]
            elements[0]: Literal[142,143] value=1 raw="1"
            elements[1]: Literal[145,146] value=2 raw="2"
  body[3]: VariableDeclaration[151,165] kind="let"
    declarations: VariableDeclarator[155,164]
      id: Identifier[155,160] name="count"
      init: Literal[163,164] value=0 raw="0"
  body[4]: VariableDeclaration[166,186] kind="const"
    declarations: VariableDeclarator[172,185]
      id: Identifier[172,178] name="absent"
      init: Literal[181,185] raw="null"
  body[5]: ExpressionStatement[187,241]
    expression: ChainExpression[187,240]
      expression: CallExpression[187,240] optional
        callee: Identifier[187,193] name="absent"
        arguments: CallExpression[196,239]
          callee: ArrowFunctionExpression[197,224] expression
            params: Identifier[197,202] name="value"
            body: CallExpression[206,224]
              callee: MemberExpression[206,217]
                object: Identifier[206,213] name="console"
                property: Identifier[214,217] name="log"
              arguments: Identifier[218,223] name="value"
          arguments: SpreadElement[226,238]
            argument: ArrayExpression[229,238]
              elements: UpdateExpression[230,237] prefix operator="++"
                argument: Identifier[232,237] name="count"
  body[6]: ExpressionStatement[242,261]
    expression: CallExpression[242,260]
      callee: MemberExpression[242,253]
        object: Identifier[242,249] name="console"
        property: Identifier[250,253] name="log"
      arguments: Identifier[254,259] name="count"
  body[7]: ExpressionStatement[262,331]
    expression: CallExpression[262,330]
      callee: ArrowFunctionExpression[263,322]
        params: AssignmentPattern[264,294]
          left: Identifier[264,269] name="value"
          right: CallExpression[272,294]
            callee: MemberExpression[272,283]
              object: Identifier[272,279] name="console"
              property: Identifier[280,283] name="log"
            arguments: Literal[284,293] value="default" raw="\"default\""
        body: BlockStatement[299,322]
          body: ExpressionStatement[301,320]
            expression: CallExpression[301,319]
              callee: MemberExpression[301,312]
                object: Identifier[301,308] name="console"
                property: Identifier[309,312] name="log"
              arguments: Identifier[313,318] name="value"
      arguments: SpreadElement[324,329]
        argument: ArrayExpression[327,329]
  body[8]: ExpressionStatement[332,420]
    expression: CallExpression[332,419]
      callee: MemberExpression[332,343]
        object: Identifier[332,339] name="console"
        property: Identifier[340,343] name="log"
      arguments: CallExpression[344,418]
        callee: ArrowFunctionExpression[345,369] expression
          params[0]: Identifier[346,349] name="one"
          params[1]: Identifier[351,354] name="two"
          body: ArrayExpression[359,369]
            elements[0]: Identifier[360,363] name="one"
            elements[1]: Identifier[365,368] name="two"
        arguments: SpreadElement[371,417]
          argument: ArrayExpression[374,417]
            elements[0]: CallExpression[375,394]
              callee: MemberExpression[375,386]
                object: Identifier[375,382] name="console"
                property: Identifier[383,386] name="log"
              arguments: Literal[387,393] value="left" raw="\"left\""
            elements[1]: CallExpression[396,416]
              callee: MemberExpression[396,407]
                object: Identifier[396,403] name="console"
                property: Identifier[404,407] name="log"
              arguments: Literal[408,415] value="right" raw="\"right\""
  body[9]: ExpressionStatement[421,464]
    expression: CallExpression[421,463]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments: CallExpression[433,462]
        callee: ArrowFunctionExpression[434,446] expression
          params: Identifier[435,438] name="one"
          body: Identifier[443,446] name="one"
        arguments: SpreadElement[448,461]
          argument: ArrayExpression[451,461]
            elements[0]: null
            elements[1]: Literal[454,460] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
function logTheNine() {
  (
    (three, nine) => {
      console.log(nine);
    }
  )(...[3, 9]);
}
logTheNine();
console.log(((...values) => values.length)(...[1, 2]));
let count = 0;
const absent = null;
absent?.(((value) => console.log(value))(...[++count]));
console.log(count);
(
  (value = console.log("default")) => {
    console.log(value);
  }
)(...[]);
console.log(
  ((one, two) => [one, two])(...[console.log("left"), console.log("right")])
);
console.log(((one) => one)(...[, "tail"]));
```

## prints {"mode":"minify"}: code

```
function logTheNine(){((three,nine)=>{console.log(nine)})(...[3,9])}logTheNine();console.log(((...values)=>values.length)(...[1,2]));let count=0;const absent=null;absent?.((value=>console.log(value))(...[++count]));console.log(count);((value=console.log("default"))=>{console.log(value)})(...[]);console.log(((one,two)=>[one,two])(...[console.log("left"),console.log("right")]));console.log((one=>one)(...[,"tail"]));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function logTheNine(){console.log(9)}logTheNine(),console.log(2);let count=0;const absent=null;console.log(count),((value=console.log(`default`))=>{console.log(value)})(),console.log([console.log(`left`),console.log(`right`)]),console.log((one=>one)(void 0,`tail`));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function logTheNine(){console.log(9)}logTheNine(),console.log(2);let count=0;const absent=null;console.log(count),((o=console.log(`default`))=>{console.log(o)})(),console.log([console.log(`left`),console.log(`right`)]),console.log((o=>o)(void 0,`tail`));
```

## prints {"mode":"minify","ecma":2020,"compress":{"pristineGlobals":false},"mangle":false}: code

```
function logTheNine(){((three,nine)=>{console.log(nine)})(...[3,9])}logTheNine(),console.log(((...values)=>values.length)(...[1,2]));let count=0;const absent=null;console.log(count),((value=console.log(`default`))=>{console.log(value)})(...[]),console.log(((one,two)=>[one,two])(...[console.log(`left`),console.log(`right`)])),console.log((one=>one)(...[,`tail`]));
```

## prints {"mode":"copy"}: code

```
function logTheNine() {
	((three, nine) => { console.log(nine); })(...[3, 9]);
}
logTheNine();
console.log(((...values) => values.length)(...[1, 2]));
let count = 0;
const absent = null;
absent?.((value => console.log(value))(...[++count]));
console.log(count);
((value = console.log("default")) => { console.log(value); })(...[]);
console.log(((one, two) => [one, two])(...[console.log("left"), console.log("right")]));
console.log(((one) => one)(...[, "tail"]));

```
