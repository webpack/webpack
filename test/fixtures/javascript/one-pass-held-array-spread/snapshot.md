## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[17,18] ][18,19] ;[19,20] name[21,28] .[28,29] name[29,32] .[32,33] name[33,38] ([38,39] name[39,46] ,[46,47] [[48,49] num[49,50] ,[50,51] ...[52,55] name[55,61] ,[61,62] num[63,64] ][64,65] )[65,66] ;[66,67] var[68,71] name[72,78] =[79,80] [[81,82] num[82,83] ,[83,84] num[85,86] ][86,87] ;[87,88] name[89,96] .[96,97] name[97,100] ([100,101] num[101,102] ,[102,103] ...[104,107] name[107,113] )[113,114] ;[114,115] var[116,119] name[120,124] =[125,126] [[127,128] ][128,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] ...[143,146] name[146,150] ,[150,151] string[152,158|153,157]="none" )[158,159] ;[159,160] var[161,164] name[165,170] =[171,172] [[173,174] num[174,175] ,[175,176] ,[177,178] num[179,180] ][180,181] ;[181,182] name[183,190] .[190,191] name[191,194] ([194,195] [[195,196] num[196,197] ,[197,198] ...[199,202] name[202,207] ,[207,208] num[209,210] ][210,211] .[211,212] name[212,218] ,[218,219] num[220,221] in[222,224] [[225,226] num[226,227] ,[227,228] ...[229,232] name[232,237] ][237,238] )[238,239] ;[239,240] var[241,244] name[245,251] =[252,253] [[254,255] [[255,256] num[256,257] ][257,258] ,[258,259] [[260,261] num[261,262] ,[262,263] [[264,265] num[265,266] ][266,267] ][267,268] ][268,269] ;[269,270] name[271,278] .[278,279] name[279,282] ([282,283] ...[283,286] name[286,292] )[292,293] ;[293,294] var[295,298] name[299,307] =[308,309] [[310,311] string[311,314|312,313]="]" ,[314,315] regexp[316,319|317,318]=/]/ .[319,320] name[320,326] ][326,327] ;[327,328] name[329,336] .[336,337] name[337,340] ([340,341] [[341,342] num[342,343] ,[343,344] ...[345,348] name[348,356] ][356,357] )[357,358] ;[358,359] function[360,368] name[369,373] ([373,374] name[374,375] ,[375,376] name[377,378] )[378,379] {[380,381] this[383,387] .[387,388] name[388,391] =[392,393] name[394,395] +/-[396,397] name[398,399] ;[399,400] }[401,402] var[403,406] name[407,412] =[413,414] [[415,416] num[416,417] ,[417,418] num[419,420] ][420,421] ;[421,422] name[423,430] .[430,431] name[431,434] ([434,435] new[435,438] name[439,443] ([443,444] ...[444,447] name[447,452] )[452,453] .[453,454] name[454,457] )[457,458] ;[458,459] var[460,463] name[464,470] =[471,472] {[473,474] name[475,476] :[476,477] num[478,479] }[480,481] ;[481,482] name[483,490] .[490,491] name[491,494] ([494,495] {[495,496] ...[497,500] name[500,506] }[507,508] )[508,509] ;[509,510] var[511,514] name[515,521] =[522,523] [[524,525] num[525,526] ,[526,527] num[528,529] ][529,530] ;[530,531] var[532,535] name[536,540] =[541,542] [[543,544] ...[544,547] name[547,553] ][553,554] ;[554,555] name[556,563] .[563,564] name[564,567] ([567,568] name[568,572] )[572,573] ;[573,574] end=575
```

## parses: tree

```
Program[0,575] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,19]
        elements[0]: Literal[14,15] value=2 raw="2"
        elements[1]: Literal[17,18] value=3 raw="3"
  body[1]: ExpressionStatement[21,67]
    expression: CallExpression[21,66]
      callee: MemberExpression[21,38]
        object: MemberExpression[21,32]
          object: Identifier[21,28] name="console"
          property: Identifier[29,32] name="log"
        property: Identifier[33,38] name="apply"
      arguments[0]: Identifier[39,46] name="console"
      arguments[1]: ArrayExpression[48,65]
        elements[0]: Literal[49,50] value=1 raw="1"
        elements[1]: SpreadElement[52,61]
          argument: Identifier[55,61] name="values"
        elements[2]: Literal[63,64] value=4 raw="4"
  body[2]: VariableDeclaration[68,88] kind="var"
    declarations: VariableDeclarator[72,87]
      id: Identifier[72,78] name="passed"
      init: ArrayExpression[81,87]
        elements[0]: Literal[82,83] value=5 raw="5"
        elements[1]: Literal[85,86] value=6 raw="6"
  body[3]: ExpressionStatement[89,115]
    expression: CallExpression[89,114]
      callee: MemberExpression[89,100]
        object: Identifier[89,96] name="console"
        property: Identifier[97,100] name="log"
      arguments[0]: Literal[101,102] value=0 raw="0"
      arguments[1]: SpreadElement[104,113]
        argument: Identifier[107,113] name="passed"
  body[4]: VariableDeclaration[116,130] kind="var"
    declarations: VariableDeclarator[120,129]
      id: Identifier[120,124] name="none"
      init: ArrayExpression[127,129]
  body[5]: ExpressionStatement[131,160]
    expression: CallExpression[131,159]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments[0]: SpreadElement[143,150]
        argument: Identifier[146,150] name="none"
      arguments[1]: Literal[152,158] value="none" raw="\"none\""
  body[6]: VariableDeclaration[161,182] kind="var"
    declarations: VariableDeclarator[165,181]
      id: Identifier[165,170] name="holes"
      init: ArrayExpression[173,181]
        elements[0]: Literal[174,175] value=2 raw="2"
        elements[1]: null
        elements[2]: Literal[179,180] value=3 raw="3"
  body[7]: ExpressionStatement[183,240]
    expression: CallExpression[183,239]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments[0]: MemberExpression[195,218]
        object: ArrayExpression[195,211]
          elements[0]: Literal[196,197] value=1 raw="1"
          elements[1]: SpreadElement[199,207]
            argument: Identifier[202,207] name="holes"
          elements[2]: Literal[209,210] value=4 raw="4"
        property: Identifier[212,218] name="length"
      arguments[1]: BinaryExpression[220,238] operator="in"
        left: Literal[220,221] value=1 raw="1"
        right: ArrayExpression[225,238]
          elements[0]: Literal[226,227] value=0 raw="0"
          elements[1]: SpreadElement[229,237]
            argument: Identifier[232,237] name="holes"
  body[8]: VariableDeclaration[241,270] kind="var"
    declarations: VariableDeclarator[245,269]
      id: Identifier[245,251] name="nested"
      init: ArrayExpression[254,269]
        elements[0]: ArrayExpression[255,258]
          elements: Literal[256,257] value=1 raw="1"
        elements[1]: ArrayExpression[260,268]
          elements[0]: Literal[261,262] value=2 raw="2"
          elements[1]: ArrayExpression[264,267]
            elements: Literal[265,266] value=3 raw="3"
  body[9]: ExpressionStatement[271,294]
    expression: CallExpression[271,293]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: SpreadElement[283,292]
        argument: Identifier[286,292] name="nested"
  body[10]: VariableDeclaration[295,328] kind="var"
    declarations: VariableDeclarator[299,327]
      id: Identifier[299,307] name="brackets"
      init: ArrayExpression[310,327]
        elements[0]: Literal[311,314] value="]" raw="\"]\""
        elements[1]: MemberExpression[316,326]
          object: Literal[316,319] raw="/]/"
          property: Identifier[320,326] name="source"
  body[11]: ExpressionStatement[329,359]
    expression: CallExpression[329,358]
      callee: MemberExpression[329,340]
        object: Identifier[329,336] name="console"
        property: Identifier[337,340] name="log"
      arguments: ArrayExpression[341,357]
        elements[0]: Literal[342,343] value=0 raw="0"
        elements[1]: SpreadElement[345,356]
          argument: Identifier[348,356] name="brackets"
  body[12]: FunctionDeclaration[360,402]
    id: Identifier[369,373] name="Pair"
    params[0]: Identifier[374,375] name="a"
    params[1]: Identifier[377,378] name="b"
    body: BlockStatement[380,402]
      body: ExpressionStatement[383,400]
        expression: AssignmentExpression[383,399] operator="="
          left: MemberExpression[383,391]
            object: ThisExpression[383,387]
            property: Identifier[388,391] name="sum"
          right: BinaryExpression[394,399] operator="+"
            left: Identifier[394,395] name="a"
            right: Identifier[398,399] name="b"
  body[13]: VariableDeclaration[403,422] kind="var"
    declarations: VariableDeclarator[407,421]
      id: Identifier[407,412] name="built"
      init: ArrayExpression[415,421]
        elements[0]: Literal[416,417] value=5 raw="5"
        elements[1]: Literal[419,420] value=6 raw="6"
  body[14]: ExpressionStatement[423,459]
    expression: CallExpression[423,458]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: MemberExpression[435,457]
        object: NewExpression[435,453]
          callee: Identifier[439,443] name="Pair"
          arguments: SpreadElement[444,452]
            argument: Identifier[447,452] name="built"
        property: Identifier[454,457] name="sum"
  body[15]: VariableDeclaration[460,482] kind="var"
    declarations: VariableDeclarator[464,481]
      id: Identifier[464,470] name="object"
      init: ObjectExpression[473,481]
        properties: Property[475,479] kind="init"
          key: Identifier[475,476] name="a"
          value: Literal[478,479] value=1 raw="1"
  body[16]: ExpressionStatement[483,510]
    expression: CallExpression[483,509]
      callee: MemberExpression[483,494]
        object: Identifier[483,490] name="console"
        property: Identifier[491,494] name="log"
      arguments: ObjectExpression[495,508]
        properties: SpreadElement[497,506]
          argument: Identifier[500,506] name="object"
  body[17]: VariableDeclaration[511,531] kind="var"
    declarations: VariableDeclarator[515,530]
      id: Identifier[515,521] name="copied"
      init: ArrayExpression[524,530]
        elements[0]: Literal[525,526] value=7 raw="7"
        elements[1]: Literal[528,529] value=8 raw="8"
  body[18]: VariableDeclaration[532,555] kind="var"
    declarations: VariableDeclarator[536,554]
      id: Identifier[536,540] name="copy"
      init: ArrayExpression[543,554]
        elements: SpreadElement[544,553]
          argument: Identifier[547,553] name="copied"
  body[19]: ExpressionStatement[556,574]
    expression: CallExpression[556,573]
      callee: MemberExpression[556,567]
        object: Identifier[556,563] name="console"
        property: Identifier[564,567] name="log"
      arguments: Identifier[568,572] name="copy"
```

## prints {"mode":"beautify"}: code

```
var values = [2, 3];
console.log.apply(console, [1, ...values, 4]);
var passed = [5, 6];
console.log(0, ...passed);
var none = [];
console.log(...none, "none");
var holes = [2, , 3];
console.log([1, ...holes, 4].length, 1 in [0, ...holes]);
var nested = [[1], [2, [3]]];
console.log(...nested);
var brackets = ["]", /]/.source];
console.log([0, ...brackets]);
function Pair(a, b) {
  this.sum = a + b;
}
var built = [5, 6];
console.log(new Pair(...built).sum);
var object = { a: 1 };
console.log({ ...object });
var copied = [7, 8];
var copy = [...copied];
console.log(copy);
```

## prints {"mode":"minify"}: code

```
var values=[2,3];console.log.apply(console,[1,...values,4]);var passed=[5,6];console.log(0,...passed);var none=[];console.log(...none,"none");var holes=[2,,3];console.log([1,...holes,4].length,1 in[0,...holes]);var nested=[[1],[2,[3]]];console.log(...nested);var brackets=["]",/]/.source];console.log([0,...brackets]);function Pair(a,b){this.sum=a+b}var built=[5,6];console.log(new Pair(...built).sum);var object={a:1};console.log({...object});var copied=[7,8];var copy=[...copied];console.log(copy);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log.apply(console,[1,2,3,4]),console.log(0,5,6),console.log("none");var holes=[2,,3];console.log([1,...holes,4].length,1 in[0,...holes]),console.log([1],[2,[3]]),console.log([0,"]","]"]),console.log(new function(a,b){this.sum=a+b}(5,6).sum),console.log({a:1});var copy=[7,8];console.log(copy);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var values=[2,3];console.log.apply(console,[1,...values,4]);var passed=[5,6];console.log(0,...passed);var none=[];console.log(...none,"none");var holes=[2,,3];console.log([1,...holes,4].length,1 in[0,...holes]);var nested=[[1],[2,[3]]];console.log(...nested);var brackets=["]","]"];console.log([0,...brackets]);function Pair(a,b){this.sum=a+b}var built=[5,6];console.log(new Pair(...built).sum);var object={a:1};console.log({...object});var copied=[7,8],copy=[...copied];console.log(copy);
```

## prints {"mode":"copy"}: code

```
var values = [2, 3];
console.log.apply(console, [1, ...values, 4]);
var passed = [5, 6];
console.log(0, ...passed);
var none = [];
console.log(...none, "none");
var holes = [2, , 3];
console.log([1, ...holes, 4].length, 1 in [0, ...holes]);
var nested = [[1], [2, [3]]];
console.log(...nested);
var brackets = ["]", /]/.source];
console.log([0, ...brackets]);
function Pair(a, b) {
	this.sum = a + b;
}
var built = [5, 6];
console.log(new Pair(...built).sum);
var object = { a: 1 };
console.log({ ...object });
var copied = [7, 8];
var copy = [...copied];
console.log(copy);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false}: code

```
console.log.apply(console,[1,2,3,4]),console.log(0,5,6),console.log("none");var holes=[2,,3];console.log([1,...holes,4].length,1 in[0,...holes]),console.log([1],[2,[3]]),console.log([0,"]","]"]),console.log(new function(o,e){this.sum=o+e}(5,6).sum),console.log({a:1});var copy=[7,8];console.log(copy);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.log.apply(console,[1,2,3,4]),console.log(0,5,6),console.log("none");var o=[2,,3];console.log([1,...o,4].length,1 in[0,...o]),console.log([1],[2,[3]]),console.log([0,"]","]"]),console.log(new function(o,e){this.sum=o+e}(5,6).sum),console.log({a:1});var e=[7,8];console.log(e);
```
