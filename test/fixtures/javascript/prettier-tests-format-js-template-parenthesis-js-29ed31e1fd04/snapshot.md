## tokenizes: tokens

```
comment[0,28|2,28|0,2]// ([29,30] ([30,31] )[31,32] =>[33,35] {[36,37] }[37,38] )[38,39] `[39,40] template[40,40] `[40,41] ;[41,42] comment[44,69|46,69|44,46]// ([70,71] name[71,72] =[73,74] name[75,76] )[76,77] `[77,78] template[78,78] `[78,79] ;[79,80] comment[82,102|84,102|82,84]// name[103,108] function[109,117] name[118,119] ([119,120] )[120,121] {[122,123] ([126,127] name[127,132] name[133,134] )[134,135] `[135,136] template[136,136] `[136,137] ;[137,138] }[139,140] comment[142,163|144,163|142,144]// ([164,165] name[165,166] +/-[167,168] name[169,170] )[170,171] `[171,172] template[172,172] `[172,173] ;[173,174] comment[176,195|178,195|176,178]// name[196,197] ([197,198] )[198,199] `[199,200] template[200,200] `[200,201] ;[201,202] comment[204,224|206,224|204,206]// ([225,226] class[226,231] {[232,233] }[233,234] )[234,235] `[235,236] template[236,236] `[236,237] ;[237,238] comment[240,266|242,266|240,242]// ([267,268] name[268,269] ?[270,271] name[272,273] :[274,275] name[276,277] )[277,278] `[278,279] template[279,279] `[279,280] ;[280,281] comment[283,306|285,306|283,285]// ([307,308] function[308,316] ([316,317] )[317,318] {[319,320] }[320,321] )[321,322] `[322,323] template[323,323] `[323,324] ;[324,325] comment[327,349|329,349|327,329]// ([350,351] name[351,352] ||[353,355] name[356,357] )[357,358] `[358,359] template[359,359] `[359,360] ;[360,361] comment[363,384|365,384|363,365]// name[385,386] .[386,387] name[387,388] `[388,389] template[389,389] `[389,390] ;[390,391] comment[393,411|395,411|393,395]// ([412,413] new[413,416] name[417,418] ([418,419] )[419,420] )[420,421] `[421,422] template[422,422] `[422,423] ;[423,424] comment[426,447|428,447|426,428]// ([448,449] {[449,450] }[450,451] )[451,452] `[452,453] template[453,453] `[453,454] ;[454,455] comment[457,480|459,480|457,459]// ([481,482] name[482,483] ,[483,484] name[485,486] )[486,487] `[487,488] template[488,488] `[488,489] ;[489,490] comment[492,521|494,521|492,494]// ([522,523] `[523,524] template[524,524] `[524,525] )[525,526] `[526,527] template[527,527] `[527,528] ;[528,529] comment[531,551|533,551|531,533]// ([552,553] void[553,557] name[558,559] )[559,560] `[560,561] template[561,561] `[561,562] ;[562,563] comment[565,586|567,586|565,567]// ([587,588] ++/--[588,590] name[590,591] )[591,592] `[592,593] template[593,593] `[593,594] ;[594,595] comment[597,617|599,617|597,599]// function[618,626] *[626,627] name[628,629] ([629,630] )[630,631] {[632,633] ([636,637] name[637,642] num[643,644] )[644,645] `[645,646] template[646,646] `[646,647] ;[647,648] }[649,650] end=651
```

## parses: tree

```
Program[0,651] sourceType="module"
  body[0]: ExpressionStatement[29,42]
    expression: TaggedTemplateExpression[29,41]
      tag: ArrowFunctionExpression[30,38]
        body: BlockStatement[36,38]
      quasi: TemplateLiteral[39,41]
        quasis: TemplateElement[40,40] value={"raw":"","cooked":""} tail
  body[1]: ExpressionStatement[70,80]
    expression: TaggedTemplateExpression[70,79]
      tag: AssignmentExpression[71,76] operator="="
        left: Identifier[71,72] name="b"
        right: Identifier[75,76] name="c"
      quasi: TemplateLiteral[77,79]
        quasis: TemplateElement[78,78] value={"raw":"","cooked":""} tail
  body[2]: FunctionDeclaration[103,140] async
    id: Identifier[118,119] name="f"
    body: BlockStatement[122,140]
      body: ExpressionStatement[126,138]
        expression: TaggedTemplateExpression[126,137]
          tag: AwaitExpression[127,134]
            argument: Identifier[133,134] name="b"
          quasi: TemplateLiteral[135,137]
            quasis: TemplateElement[136,136] value={"raw":"","cooked":""} tail
  body[3]: ExpressionStatement[164,174]
    expression: TaggedTemplateExpression[164,173]
      tag: BinaryExpression[165,170] operator="+"
        left: Identifier[165,166] name="b"
        right: Identifier[169,170] name="c"
      quasi: TemplateLiteral[171,173]
        quasis: TemplateElement[172,172] value={"raw":"","cooked":""} tail
  body[4]: ExpressionStatement[196,202]
    expression: TaggedTemplateExpression[196,201]
      tag: CallExpression[196,199]
        callee: Identifier[196,197] name="b"
      quasi: TemplateLiteral[199,201]
        quasis: TemplateElement[200,200] value={"raw":"","cooked":""} tail
  body[5]: ExpressionStatement[225,238]
    expression: TaggedTemplateExpression[225,237]
      tag: ClassExpression[226,234]
        body: ClassBody[232,234]
      quasi: TemplateLiteral[235,237]
        quasis: TemplateElement[236,236] value={"raw":"","cooked":""} tail
  body[6]: ExpressionStatement[267,281]
    expression: TaggedTemplateExpression[267,280]
      tag: ConditionalExpression[268,277]
        test: Identifier[268,269] name="b"
        consequent: Identifier[272,273] name="c"
        alternate: Identifier[276,277] name="d"
      quasi: TemplateLiteral[278,280]
        quasis: TemplateElement[279,279] value={"raw":"","cooked":""} tail
  body[7]: ExpressionStatement[307,325]
    expression: TaggedTemplateExpression[307,324]
      tag: FunctionExpression[308,321]
        body: BlockStatement[319,321]
      quasi: TemplateLiteral[322,324]
        quasis: TemplateElement[323,323] value={"raw":"","cooked":""} tail
  body[8]: ExpressionStatement[350,361]
    expression: TaggedTemplateExpression[350,360]
      tag: LogicalExpression[351,357] operator="||"
        left: Identifier[351,352] name="b"
        right: Identifier[356,357] name="c"
      quasi: TemplateLiteral[358,360]
        quasis: TemplateElement[359,359] value={"raw":"","cooked":""} tail
  body[9]: ExpressionStatement[385,391]
    expression: TaggedTemplateExpression[385,390]
      tag: MemberExpression[385,388]
        object: Identifier[385,386] name="b"
        property: Identifier[387,388] name="c"
      quasi: TemplateLiteral[388,390]
        quasis: TemplateElement[389,389] value={"raw":"","cooked":""} tail
  body[10]: ExpressionStatement[412,424]
    expression: TaggedTemplateExpression[412,423]
      tag: NewExpression[413,420]
        callee: Identifier[417,418] name="B"
      quasi: TemplateLiteral[421,423]
        quasis: TemplateElement[422,422] value={"raw":"","cooked":""} tail
  body[11]: ExpressionStatement[448,455]
    expression: TaggedTemplateExpression[448,454]
      tag: ObjectExpression[449,451]
      quasi: TemplateLiteral[452,454]
        quasis: TemplateElement[453,453] value={"raw":"","cooked":""} tail
  body[12]: ExpressionStatement[481,490]
    expression: TaggedTemplateExpression[481,489]
      tag: SequenceExpression[482,486]
        expressions[0]: Identifier[482,483] name="b"
        expressions[1]: Identifier[485,486] name="c"
      quasi: TemplateLiteral[487,489]
        quasis: TemplateElement[488,488] value={"raw":"","cooked":""} tail
  body[13]: ExpressionStatement[522,529]
    expression: TaggedTemplateExpression[522,528]
      tag: TemplateLiteral[523,525]
        quasis: TemplateElement[524,524] value={"raw":"","cooked":""} tail
      quasi: TemplateLiteral[526,528]
        quasis: TemplateElement[527,527] value={"raw":"","cooked":""} tail
  body[14]: ExpressionStatement[552,563]
    expression: TaggedTemplateExpression[552,562]
      tag: UnaryExpression[553,559] prefix operator="void"
        argument: Identifier[558,559] name="b"
      quasi: TemplateLiteral[560,562]
        quasis: TemplateElement[561,561] value={"raw":"","cooked":""} tail
  body[15]: ExpressionStatement[587,595]
    expression: TaggedTemplateExpression[587,594]
      tag: UpdateExpression[588,591] prefix operator="++"
        argument: Identifier[590,591] name="b"
      quasi: TemplateLiteral[592,594]
        quasis: TemplateElement[593,593] value={"raw":"","cooked":""} tail
  body[16]: FunctionDeclaration[618,650] generator
    id: Identifier[628,629] name="d"
    body: BlockStatement[632,650]
      body: ExpressionStatement[636,648]
        expression: TaggedTemplateExpression[636,647]
          tag: YieldExpression[637,644]
            argument: Literal[643,644] value=1 raw="1"
          quasi: TemplateLiteral[645,647]
            quasis: TemplateElement[646,646] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

`````
(() => {})``;
(b = c)``;
async function f() {
  (await b)``;
}
(b + c)``;
b()``;
(class {})``;
(b ? c : d)``;
(function () {})``;
(b || c)``;
b.c``;
(new B())``;
({})``;
(b, c)``;
````;
(void b)``;
(++b)``;
function* d() {
  (yield 1)``;
}
`````

## prints {"mode":"minify"}: code

`````
(()=>{})``;(b=c)``;async function f(){(await b)``}(b+c)``;b()``;(class{})``;(b?c:d)``;(function(){})``;(b||c)``;b.c``;(new B)``;({})``;(b,c)``;````;(void b)``;(++b)``;function*d(){(yield 1)``}
`````

## prints {"mode":"copy"}: code

```
// "ArrowFunctionExpression"
(() => {})``;

// "AssignmentExpression"
(b = c)``;

// "AwaitExpression"
async function f() {
  (await b)``;
}

// "BinaryExpression"
(b + c)``;

// "CallExpression"
b()``;

// "ClassExpression"
(class {})``;

// "ConditionalExpression"
(b ? c : d)``;

// "FunctionExpression"
(function() {})``;

// "LogicalExpression"
(b || c)``;

// "MemberExpression"
b.c``;

// "NewExpression"
(new B())``;

// "ObjectExpression"
({})``;

// "SequenceExpression"
(b, c)``;

// "TaggedTemplateExpression"
(``)``;

// "UnaryExpression"
(void b)``;

// "UpdateExpression"
(++b)``;

// "YieldExpression"
function* d() {
  (yield 1)``;
}

```
