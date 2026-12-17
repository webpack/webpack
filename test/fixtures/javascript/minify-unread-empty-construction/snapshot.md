## tokenizes: tokens

```
function[0,8] *[8,9] name[10,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,33] .[33,34] name[34,37] ([37,38] name[38,43] )[43,44] ;[44,45] name[47,52] num[53,54] ;[54,55] }[56,57] function[58,66] name[67,73] ([73,74] name[74,79] )[79,80] {[81,82] name[84,91] .[91,92] name[92,95] ([95,96] name[96,101] )[101,102] ;[102,103] return[105,111] name[112,117] ;[117,118] }[119,120] new[121,124] ([125,126] function[126,134] ([135,136] name[136,137] )[137,138] {[139,140] }[140,141] )[141,142] ([142,143] num[143,144] ,[144,145] ...[146,149] name[149,154] ([154,155] string[155,165|156,164]="function" )[165,166] )[166,167] ;[167,168] new[169,172] ([173,174] class[174,179] {[180,181] }[181,182] )[182,183] ([183,184] name[184,190] ([190,191] string[191,198|192,197]="class" )[198,199] )[199,200] ;[200,201] try[202,205] {[206,207] new[209,212] ([213,214] class[214,219] {[220,221] }[221,222] )[222,223] ([223,224] ...[224,227] null[227,231] )[231,232] ;[232,233] }[234,235] catch[236,241] ([242,243] name[243,248] )[248,249] {[250,251] name[253,260] .[260,261] name[261,264] ([264,265] name[265,270] .[270,271] name[271,275] )[275,276] ;[276,277] }[278,279] new[280,283] ([284,285] function[285,293] ([294,295] name[295,296] =[297,298] name[299,305] ([305,306] string[306,315|307,314]="default" )[315,316] )[316,317] {[318,319] }[319,320] )[320,321] ([321,322] name[322,331] )[331,332] ;[332,333] new[334,337] ([338,339] class[339,344] {[345,346] name[348,359] ([359,360] )[360,361] {[362,363] name[366,372] ([372,373] string[373,386|374,385]="constructor" )[386,387] ;[387,388] }[390,391] }[392,393] )[393,394] ([394,395] name[395,401] ([401,402] string[402,412|403,411]="argument" )[412,413] )[413,414] ;[414,415] try[416,419] {[420,421] new[423,426] ([427,428] ([428,429] )[429,430] =>[431,433] {[434,435] }[435,436] )[436,437] ([437,438] name[438,444] ([444,445] string[445,452|446,451]="arrow" )[452,453] )[453,454] ;[454,455] }[456,457] catch[458,463] ([464,465] name[465,470] )[470,471] {[472,473] name[475,482] .[482,483] name[483,486] ([486,487] name[487,492] .[492,493] name[493,497] )[497,498] ;[498,499] }[500,501] try[502,505] {[506,507] new[509,512] ([513,514] function[514,522] *[522,523] ([524,525] )[525,526] {[527,528] }[528,529] )[529,530] ([530,531] name[531,537] ([537,538] string[538,549|539,548]="generator" )[549,550] )[550,551] ;[551,552] }[553,554] catch[555,560] ([561,562] name[562,567] )[567,568] {[569,570] name[572,579] .[579,580] name[580,583] ([583,584] name[584,589] .[589,590] name[590,594] )[594,595] ;[595,596] }[597,598] name[599,606] .[606,607] name[607,610] ([610,611] new[611,614] ([615,616] function[616,624] ([625,626] )[626,627] {[628,629] }[629,630] )[630,631] ([631,632] name[632,638] ([638,639] string[639,645|640,644]="read" )[645,646] )[646,647] instanceof[648,658] name[659,665] )[665,666] ;[666,667] end=668
```

## parses: tree

```
Program[0,668] sourceType="module"
  body[0]: FunctionDeclaration[0,57] generator
    id: Identifier[10,15] name="items"
    params: Identifier[16,21] name="label"
    body: BlockStatement[23,57]
      body[0]: ExpressionStatement[26,45]
        expression: CallExpression[26,44]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments: Identifier[38,43] name="label"
      body[1]: ExpressionStatement[47,55]
        expression: YieldExpression[47,54]
          argument: Literal[53,54] value=1 raw="1"
  body[1]: FunctionDeclaration[58,120]
    id: Identifier[67,73] name="effect"
    params: Identifier[74,79] name="label"
    body: BlockStatement[81,120]
      body[0]: ExpressionStatement[84,103]
        expression: CallExpression[84,102]
          callee: MemberExpression[84,95]
            object: Identifier[84,91] name="console"
            property: Identifier[92,95] name="log"
          arguments: Identifier[96,101] name="label"
      body[1]: ReturnStatement[105,118]
        argument: Identifier[112,117] name="label"
  body[2]: ExpressionStatement[121,168]
    expression: NewExpression[121,167]
      callee: FunctionExpression[126,141]
        params: Identifier[136,137] name="a"
        body: BlockStatement[139,141]
      arguments[0]: Literal[143,144] value=1 raw="1"
      arguments[1]: SpreadElement[146,166]
        argument: CallExpression[149,166]
          callee: Identifier[149,154] name="items"
          arguments: Literal[155,165] value="function" raw="\"function\""
  body[3]: ExpressionStatement[169,201]
    expression: NewExpression[169,200]
      callee: ClassExpression[174,182]
        body: ClassBody[180,182]
      arguments: CallExpression[184,199]
        callee: Identifier[184,190] name="effect"
        arguments: Literal[191,198] value="class" raw="\"class\""
  body[4]: TryStatement[202,279]
    block: BlockStatement[206,235]
      body: ExpressionStatement[209,233]
        expression: NewExpression[209,232]
          callee: ClassExpression[214,222]
            body: ClassBody[220,222]
          arguments: SpreadElement[224,231]
            argument: Literal[227,231] raw="null"
    handler: CatchClause[236,279]
      param: Identifier[243,248] name="error"
      body: BlockStatement[250,279]
        body: ExpressionStatement[253,277]
          expression: CallExpression[253,276]
            callee: MemberExpression[253,264]
              object: Identifier[253,260] name="console"
              property: Identifier[261,264] name="log"
            arguments: MemberExpression[265,275]
              object: Identifier[265,270] name="error"
              property: Identifier[271,275] name="name"
  body[5]: ExpressionStatement[280,333]
    expression: NewExpression[280,332]
      callee: FunctionExpression[285,320]
        params: AssignmentPattern[295,316]
          left: Identifier[295,296] name="a"
          right: CallExpression[299,316]
            callee: Identifier[299,305] name="effect"
            arguments: Literal[306,315] value="default" raw="\"default\""
        body: BlockStatement[318,320]
      arguments: Identifier[322,331] name="undefined"
  body[6]: ExpressionStatement[334,415]
    expression: NewExpression[334,414]
      callee: ClassExpression[339,393]
        body: ClassBody[345,393]
          body: MethodDefinition[348,391] kind="constructor"
            key: Identifier[348,359] name="constructor"
            value: FunctionExpression[359,391]
              body: BlockStatement[362,391]
                body: ExpressionStatement[366,388]
                  expression: CallExpression[366,387]
                    callee: Identifier[366,372] name="effect"
                    arguments: Literal[373,386] value="constructor" raw="\"constructor\""
      arguments: CallExpression[395,413]
        callee: Identifier[395,401] name="effect"
        arguments: Literal[402,412] value="argument" raw="\"argument\""
  body[7]: TryStatement[416,501]
    block: BlockStatement[420,457]
      body: ExpressionStatement[423,455]
        expression: NewExpression[423,454]
          callee: ArrowFunctionExpression[428,436]
            body: BlockStatement[434,436]
          arguments: CallExpression[438,453]
            callee: Identifier[438,444] name="effect"
            arguments: Literal[445,452] value="arrow" raw="\"arrow\""
    handler: CatchClause[458,501]
      param: Identifier[465,470] name="error"
      body: BlockStatement[472,501]
        body: ExpressionStatement[475,499]
          expression: CallExpression[475,498]
            callee: MemberExpression[475,486]
              object: Identifier[475,482] name="console"
              property: Identifier[483,486] name="log"
            arguments: MemberExpression[487,497]
              object: Identifier[487,492] name="error"
              property: Identifier[493,497] name="name"
  body[8]: TryStatement[502,598]
    block: BlockStatement[506,554]
      body: ExpressionStatement[509,552]
        expression: NewExpression[509,551]
          callee: FunctionExpression[514,529] generator
            body: BlockStatement[527,529]
          arguments: CallExpression[531,550]
            callee: Identifier[531,537] name="effect"
            arguments: Literal[538,549] value="generator" raw="\"generator\""
    handler: CatchClause[555,598]
      param: Identifier[562,567] name="error"
      body: BlockStatement[569,598]
        body: ExpressionStatement[572,596]
          expression: CallExpression[572,595]
            callee: MemberExpression[572,583]
              object: Identifier[572,579] name="console"
              property: Identifier[580,583] name="log"
            arguments: MemberExpression[584,594]
              object: Identifier[584,589] name="error"
              property: Identifier[590,594] name="name"
  body[9]: ExpressionStatement[599,667]
    expression: CallExpression[599,666]
      callee: MemberExpression[599,610]
        object: Identifier[599,606] name="console"
        property: Identifier[607,610] name="log"
      arguments: BinaryExpression[611,665] operator="instanceof"
        left: NewExpression[611,647]
          callee: FunctionExpression[616,630]
            body: BlockStatement[628,630]
          arguments: CallExpression[632,646]
            callee: Identifier[632,638] name="effect"
            arguments: Literal[639,645] value="read" raw="\"read\""
        right: Identifier[659,665] name="Object"
```

## prints {"mode":"beautify"}: code

```
function* items(label) {
  console.log(label);
  yield 1;
}
function effect(label) {
  console.log(label);
  return label;
}
new function (a) {}(1, ...items("function"));
new class {}(effect("class"));
try {
  new class {}(...null);
} catch (error) {
  console.log(error.name);
}
new function (a = effect("default")) {}(undefined);
new class {
  constructor() {
    effect("constructor");
  }
}(effect("argument"));
try {
  new (() => {})(effect("arrow"));
} catch (error) {
  console.log(error.name);
}
try {
  new function* () {}(effect("generator"));
} catch (error) {
  console.log(error.name);
}
console.log(new function () {}(effect("read")) instanceof Object);
```

## prints {"mode":"minify"}: code

```
function*items(label){console.log(label);yield 1}function effect(label){console.log(label);return label}new function(a){}(1,...items("function"));new class{}(effect("class"));try{new class{}(...null)}catch(error){console.log(error.name)}new function(a=effect("default")){}(undefined);new class{constructor(){effect("constructor")}}(effect("argument"));try{new(()=>{})(effect("arrow"))}catch(error){console.log(error.name)}try{new function*(){}(effect("generator"))}catch(error){console.log(error.name)}console.log(new function(){}(effect("read"))instanceof Object);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*items(label){console.log(label),yield 1}function effect(label){return console.log(label),label}[...items("function")],effect("class");try{[...null]}catch(error){console.log(error.name)}new function(a=effect("default")){}(void 0),new class{constructor(){effect("constructor")}}(effect("argument"));try{new(()=>{})(effect("arrow"))}catch(error){console.log(error.name)}try{new function*(){}(effect("generator"))}catch(error){console.log(error.name)}console.log(new function(){}(effect("read"))instanceof Object);
```

## prints {"mode":"copy"}: code

```
function* items(label) {
	console.log(label);
	yield 1;
}
function effect(label) {
	console.log(label);
	return label;
}
new (function (a) {})(1, ...items("function"));
new (class {})(effect("class"));
try {
	new (class {})(...null);
} catch (error) {
	console.log(error.name);
}
new (function (a = effect("default")) {})(undefined);
new (class {
	constructor() {
		effect("constructor");
	}
})(effect("argument"));
try {
	new (() => {})(effect("arrow"));
} catch (error) {
	console.log(error.name);
}
try {
	new (function* () {})(effect("generator"));
} catch (error) {
	console.log(error.name);
}
console.log(new (function () {})(effect("read")) instanceof Object);

```
