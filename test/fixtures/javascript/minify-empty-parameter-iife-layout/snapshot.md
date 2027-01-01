## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] [[16,17] ][17,18] ;[18,19] const[20,25] name[26,32] =[33,34] ([35,36] name[36,41] )[41,42] =>[43,45] name[46,53] .[53,54] name[54,58] ([58,59] name[59,64] )[64,65] ;[65,66] ([68,69] ([69,70] name[70,75] =[76,77] name[78,84] ([84,85] string[85,107|86,106]="arrow-default-effect" )[107,108] )[108,109] =>[110,112] {[113,114] }[114,115] )[115,116] ([116,117] )[117,118] ;[118,119] ([120,121] function[121,129] ([130,131] name[131,136] =[137,138] name[139,145] ([145,146] string[146,171|147,170]="function-default-effect" )[171,172] )[172,173] {[174,175] }[175,176] )[176,177] ([177,178] )[178,179] ;[179,180] try[182,185] {[186,187] ([192,193] ([193,194] name[194,199] =[200,201] name[202,211] .[211,212] name[212,220] )[220,221] =>[222,224] {[225,226] }[226,227] )[227,228] ([228,229] )[229,230] ;[230,231] }[232,233] catch[234,239] {[240,241] name[246,252] ([252,253] string[253,274|254,273]="arrow-default-throw" )[274,275] ;[275,276] }[277,278] try[280,283] {[284,285] ([290,291] function[291,299] ([300,301] [[301,302] name[302,307] ][307,308] )[308,309] {[310,311] }[311,312] )[312,313] ([313,314] )[314,315] ;[315,316] }[317,318] catch[319,324] {[325,326] name[331,337] ([337,338] string[338,366|339,365]="function-destructure-throw" )[366,367] ;[367,368] }[369,370] ([372,373] ([373,374] name[374,379] =[380,381] num[382,383] )[383,384] =>[385,387] {[388,389] }[389,390] )[390,391] ([391,392] )[392,393] ;[393,394] ([395,396] function[396,404] ([405,406] name[406,411] =[412,413] num[414,415] )[415,416] {[417,418] }[418,419] )[419,420] ([420,421] )[421,422] ;[422,423] ([424,425] ([425,426] name[426,431] )[431,432] =>[433,435] {[436,437] }[437,438] )[438,439] ([439,440] )[440,441] ;[441,442] ([443,444] function[444,452] ([453,454] name[454,459] )[459,460] {[461,462] }[462,463] )[463,464] ([464,465] )[465,466] ;[466,467] ([468,469] ([469,470] ...[470,473] name[473,479] )[479,480] =>[481,483] {[484,485] }[485,486] )[486,487] ([487,488] )[488,489] ;[489,490] ([491,492] function[492,500] ([501,502] ...[502,505] name[505,511] )[511,512] {[513,514] }[514,515] )[515,516] ([516,517] )[517,518] ;[518,519] name[521,528] .[528,529] name[529,532] ([532,533] name[533,540] .[540,541] name[541,545] ([545,546] string[546,549|547,548]="," )[549,550] )[550,551] ;[551,552] end=553
```

## parses: tree

```
Program[0,553] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,13] name="results"
      init: ArrayExpression[16,18]
  body[1]: VariableDeclaration[20,66] kind="const"
    declarations: VariableDeclarator[26,65]
      id: Identifier[26,32] name="record"
      init: ArrowFunctionExpression[35,65] expression
        params: Identifier[36,41] name="value"
        body: CallExpression[46,65]
          callee: MemberExpression[46,58]
            object: Identifier[46,53] name="results"
            property: Identifier[54,58] name="push"
          arguments: Identifier[59,64] name="value"
  body[2]: ExpressionStatement[68,119]
    expression: CallExpression[68,118]
      callee: ArrowFunctionExpression[69,115]
        params: AssignmentPattern[70,108]
          left: Identifier[70,75] name="value"
          right: CallExpression[78,108]
            callee: Identifier[78,84] name="record"
            arguments: Literal[85,107] value="arrow-default-effect" raw="\"arrow-default-effect\""
        body: BlockStatement[113,115]
  body[3]: ExpressionStatement[120,180]
    expression: CallExpression[120,179]
      callee: FunctionExpression[121,176]
        params: AssignmentPattern[131,172]
          left: Identifier[131,136] name="value"
          right: CallExpression[139,172]
            callee: Identifier[139,145] name="record"
            arguments: Literal[146,171] value="function-default-effect" raw="\"function-default-effect\""
        body: BlockStatement[174,176]
  body[4]: TryStatement[182,278]
    block: BlockStatement[186,233]
      body: ExpressionStatement[192,231]
        expression: CallExpression[192,230]
          callee: ArrowFunctionExpression[193,227]
            params: AssignmentPattern[194,220]
              left: Identifier[194,199] name="value"
              right: MemberExpression[202,220]
                object: Identifier[202,211] name="undefined"
                property: Identifier[212,220] name="property"
            body: BlockStatement[225,227]
    handler: CatchClause[234,278]
      body: BlockStatement[240,278]
        body: ExpressionStatement[246,276]
          expression: CallExpression[246,275]
            callee: Identifier[246,252] name="record"
            arguments: Literal[253,274] value="arrow-default-throw" raw="\"arrow-default-throw\""
  body[5]: TryStatement[280,370]
    block: BlockStatement[284,318]
      body: ExpressionStatement[290,316]
        expression: CallExpression[290,315]
          callee: FunctionExpression[291,312]
            params: ArrayPattern[301,308]
              elements: Identifier[302,307] name="value"
            body: BlockStatement[310,312]
    handler: CatchClause[319,370]
      body: BlockStatement[325,370]
        body: ExpressionStatement[331,368]
          expression: CallExpression[331,367]
            callee: Identifier[331,337] name="record"
            arguments: Literal[338,366] value="function-destructure-throw" raw="\"function-destructure-throw\""
  body[6]: ExpressionStatement[372,394]
    expression: CallExpression[372,393]
      callee: ArrowFunctionExpression[373,390]
        params: AssignmentPattern[374,383]
          left: Identifier[374,379] name="value"
          right: Literal[382,383] value=1 raw="1"
        body: BlockStatement[388,390]
  body[7]: ExpressionStatement[395,423]
    expression: CallExpression[395,422]
      callee: FunctionExpression[396,419]
        params: AssignmentPattern[406,415]
          left: Identifier[406,411] name="value"
          right: Literal[414,415] value=1 raw="1"
        body: BlockStatement[417,419]
  body[8]: ExpressionStatement[424,442]
    expression: CallExpression[424,441]
      callee: ArrowFunctionExpression[425,438]
        params: Identifier[426,431] name="value"
        body: BlockStatement[436,438]
  body[9]: ExpressionStatement[443,467]
    expression: CallExpression[443,466]
      callee: FunctionExpression[444,463]
        params: Identifier[454,459] name="value"
        body: BlockStatement[461,463]
  body[10]: ExpressionStatement[468,490]
    expression: CallExpression[468,489]
      callee: ArrowFunctionExpression[469,486]
        params: RestElement[470,479]
          argument: Identifier[473,479] name="values"
        body: BlockStatement[484,486]
  body[11]: ExpressionStatement[491,519]
    expression: CallExpression[491,518]
      callee: FunctionExpression[492,515]
        params: RestElement[502,511]
          argument: Identifier[505,511] name="values"
        body: BlockStatement[513,515]
  body[12]: ExpressionStatement[521,552]
    expression: CallExpression[521,551]
      callee: MemberExpression[521,532]
        object: Identifier[521,528] name="console"
        property: Identifier[529,532] name="log"
      arguments: CallExpression[533,550]
        callee: MemberExpression[533,545]
          object: Identifier[533,540] name="results"
          property: Identifier[541,545] name="join"
        arguments: Literal[546,549] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const results = [];
const record = (value) => results.push(value);

((value = record("arrow-default-effect")) => {})();
(function (value = record("function-default-effect")) {})();

try {
  ((value = undefined.property) => {})();
} catch {
  record("arrow-default-throw");
}

try {
  (function ([value]) {})();
} catch {
  record("function-destructure-throw");
}

((value = 1) => {})();
(function (value = 1) {})();
((value) => {})();
(function (value) {})();
((...values) => {})();
(function (...values) {})();

console.log(results.join(","));
```

## prints {"mode":"minify"}: code

```
const results=[];const record=value=>results.push(value);((value=record("arrow-default-effect"))=>{})();(function(value=record("function-default-effect")){})();try{((value=undefined.property)=>{})()}catch{record("arrow-default-throw")}try{(function([value]){})()}catch{record("function-destructure-throw")}((value=1)=>{})();(function(value=1){})();(value=>{})();(function(value){})();((...values)=>{})();(function(...values){})();console.log(results.join(","));
```

## prints {"compress":{"defaults":false,"side_effects":true,"module":false,"passes":10},"mangle":false,"mode":"minify"}: code

```
const results=[],record=value=>results.push(value);((value=record("arrow-default-effect"))=>{})();(function(value=record("function-default-effect")){})();try{((value=(void 0).property)=>{})()}catch{record("arrow-default-throw")}try{(function([value]){})()}catch{record("function-destructure-throw")}console.log(results.join(","));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
const results=[],record=value=>results.push(value);((value=record(`arrow-default-effect`))=>{})();(function(value=record(`function-default-effect`)){})();try{((value=(void 0).property)=>{})()}catch{record(`arrow-default-throw`)}try{(function([value]){})()}catch{record(`function-destructure-throw`)}console.log(results.join(`,`));
```

## prints {"mode":"copy"}: code

```
const results = [];
const record = (value) => results.push(value);

((value = record("arrow-default-effect")) => {})();
(function (value = record("function-default-effect")) {})();

try {
    ((value = undefined.property) => {})();
} catch {
    record("arrow-default-throw");
}

try {
    (function ([value]) {})();
} catch {
    record("function-destructure-throw");
}

((value = 1) => {})();
(function (value = 1) {})();
((value) => {})();
(function (value) {})();
((...values) => {})();
(function (...values) {})();

console.log(results.join(","));

```
