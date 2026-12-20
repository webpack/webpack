## tokenizes: tokens

```
[[0,1] ([4,5] comment[5,17|7,17|5,7]// function[20,28] ([29,30] )[30,31] {[32,33] }[33,34] )[34,35] ([35,36] )[36,37] ,[37,38] ([41,42] comment[42,54|44,54|42,44]// function[57,65] ([66,67] )[67,68] {[69,70] }[70,71] )[71,72] ?.[72,74] ([74,75] )[75,76] ,[76,77] ([80,81] comment[81,92|83,90|81,83]/* function[95,103] ([104,105] )[105,106] {[107,108] }[108,109] )[109,110] ([110,111] )[111,112] ,[112,113] ([116,117] function[117,125] ([126,127] )[127,128] {[129,130] }[130,131] comment[134,147|136,147|134,136]// )[150,151] ([151,152] )[152,153] ,[153,154] ([157,158] function[158,166] ([167,168] )[168,169] {[170,171] }[171,172] comment[175,185|177,185|175,177]// )[188,189] ([189,190] )[190,191] ,[191,192] ([195,196] comment[196,214|198,214|196,198]// function[217,225] ([226,227] )[227,228] {[229,230] }[236,237] )[237,238] ([238,239] )[239,240] ,[240,241] ([244,245] function[245,253] ([254,255] )[255,256] {[257,258] }[258,259] comment[259,275|261,273|259,261]/* )[275,276] ([276,277] )[277,278] ,[278,279] ([282,283] comment[283,292|285,292|283,285]// function[295,303] ([304,305] )[305,306] {[307,308] }[314,315] )[315,316] `[316,317] template[317,317] `[317,318] ,[318,319] ([322,323] comment[323,341|325,341|323,325]// function[344,352] ([353,354] )[354,355] {[356,357] }[363,364] )[364,365] `[365,366] template[366,366] `[366,367] ,[367,368] ([373,374] comment[374,386|376,386|374,376]// ([389,390] )[390,391] =>[392,394] {[395,396] }[396,397] )[397,398] ([398,399] )[399,400] ,[400,401] ([404,405] comment[405,417|407,417|405,407]// ([420,421] )[421,422] =>[423,425] {[426,427] }[427,428] )[428,429] ?.[429,431] ([431,432] )[432,433] ,[433,434] ([437,438] comment[438,449|440,447|438,440]/* ([452,453] )[453,454] =>[455,457] {[458,459] }[459,460] )[460,461] ([461,462] )[462,463] ,[463,464] ([467,468] ([468,469] )[469,470] =>[471,473] {[474,475] }[475,476] comment[479,492|481,492|479,481]// )[495,496] ([496,497] )[497,498] ,[498,499] ([502,503] comment[503,512|505,512|503,505]// ([515,516] )[516,517] =>[518,520] {[521,522] }[522,523] )[523,524] `[524,525] template[525,525] `[525,526] ,[526,527] ([530,531] comment[531,549|533,549|531,533]// ([552,553] )[553,554] =>[555,557] {[558,559] }[565,566] )[566,567] `[567,568] template[568,568] `[568,569] ,[569,570] ([574,575] ([575,576] comment[576,590|578,588|576,578]/* )[590,591] =>[592,594] {[594,595] }[595,596] )[596,597] ([597,598] )[598,599] ,[599,600] ([603,604] ([605,606] )[606,607] =>[608,610] {[611,612] }[612,613] comment[613,629|615,627|613,615]/* )[629,630] ([630,631] )[631,632] ,[632,633] ([637,638] comment[638,670|640,668|638,640]/* function[670,678] ([678,679] )[679,680] {[681,682] }[682,683] ([683,684] )[684,685] )[685,686] ,[686,687] ][688,689] end=690
```

## parses: tree

```
Program[0,690] sourceType="module"
  body: ExpressionStatement[0,689]
    expression: ArrayExpression[0,689]
      elements[0]: CallExpression[4,37]
        callee: FunctionExpression[20,34]
          body: BlockStatement[32,34]
      elements[1]: ChainExpression[41,76]
        expression: CallExpression[41,76] optional
          callee: FunctionExpression[57,71]
            body: BlockStatement[69,71]
      elements[2]: CallExpression[80,112]
        callee: FunctionExpression[95,109]
          body: BlockStatement[107,109]
      elements[3]: CallExpression[116,153]
        callee: FunctionExpression[117,131]
          body: BlockStatement[129,131]
      elements[4]: CallExpression[157,191]
        callee: FunctionExpression[158,172]
          body: BlockStatement[170,172]
      elements[5]: CallExpression[195,240]
        callee: FunctionExpression[217,237]
          body: BlockStatement[229,237]
      elements[6]: CallExpression[244,278]
        callee: FunctionExpression[245,259]
          body: BlockStatement[257,259]
      elements[7]: TaggedTemplateExpression[282,318]
        tag: FunctionExpression[295,315]
          body: BlockStatement[307,315]
        quasi: TemplateLiteral[316,318]
          quasis: TemplateElement[317,317] value={"raw":"","cooked":""} tail
      elements[8]: TaggedTemplateExpression[322,367]
        tag: FunctionExpression[344,364]
          body: BlockStatement[356,364]
        quasi: TemplateLiteral[365,367]
          quasis: TemplateElement[366,366] value={"raw":"","cooked":""} tail
      elements[9]: CallExpression[373,400]
        callee: ArrowFunctionExpression[389,397]
          body: BlockStatement[395,397]
      elements[10]: ChainExpression[404,433]
        expression: CallExpression[404,433] optional
          callee: ArrowFunctionExpression[420,428]
            body: BlockStatement[426,428]
      elements[11]: CallExpression[437,463]
        callee: ArrowFunctionExpression[452,460]
          body: BlockStatement[458,460]
      elements[12]: CallExpression[467,498]
        callee: ArrowFunctionExpression[468,476]
          body: BlockStatement[474,476]
      elements[13]: TaggedTemplateExpression[502,526]
        tag: ArrowFunctionExpression[515,523]
          body: BlockStatement[521,523]
        quasi: TemplateLiteral[524,526]
          quasis: TemplateElement[525,525] value={"raw":"","cooked":""} tail
      elements[14]: TaggedTemplateExpression[530,569]
        tag: ArrowFunctionExpression[552,566]
          body: BlockStatement[558,566]
        quasi: TemplateLiteral[567,569]
          quasis: TemplateElement[568,568] value={"raw":"","cooked":""} tail
      elements[15]: CallExpression[574,599]
        callee: ArrowFunctionExpression[575,596]
          body: BlockStatement[594,596]
      elements[16]: CallExpression[603,632]
        callee: ArrowFunctionExpression[605,613]
          body: BlockStatement[611,613]
      elements[17]: CallExpression[670,685]
        callee: FunctionExpression[670,683]
          body: BlockStatement[681,683]
```

## prints {"mode":"beautify"}: code

```
[
  function () {}(),
  function () {}?.(),
  function () {}(),
  function () {}(),
  function () {}(),
  function () {}(),
  function () {}(),
  (function () {})``,
  (function () {})``,
  (() => {})(),
  (() => {})?.(),
  (() => {})(),
  (() => {})(),
  (() => {})``,
  (() => {})``,
  (() => {})(),
  (() => {})(),
  function () {}()
];
```

## prints {"mode":"minify"}: code

```
[function(){}(),function(){}?.(),function(){}(),function(){}(),function(){}(),function(){}(),function(){}(),(function(){})``,(function(){})``,(()=>{})(),(()=>{})?.(),(()=>{})(),(()=>{})(),(()=>{})``,(()=>{})``,(()=>{})(),(()=>{})(),function(){}()];
```

## prints {"mode":"copy"}: code

```
[
  (// leading 1
  function () {})(),
  (// leading 2
  function () {})?.(),
  (/*block 1*/
  function () {})(),
  (function () {}
  // trialing 1
  )(),
  (function () {}
  // block 2
  )(),
  (// prettier-ignore
  function () {      })(),
  (function () {}/* trialing 2 */)(),
  (// tagged
  function () {      })``,
  (// prettier-ignore
  function () {      })``,


  (// leading 1
  () => {})(),
  (// leading 2
  () => {})?.(),
  (/*block 1*/
  () => {})(),
  (() => {}
  // trialing 1
  )(),
  (// tagged
  () => {})``,
  (// prettier-ignore
  () => {      })``,

  ((/*dangling 1*/) =>{})(),
  ( () => {}/* trialing 2 */)(),

  (/* not a comment for function */function() {}()),
]

```
