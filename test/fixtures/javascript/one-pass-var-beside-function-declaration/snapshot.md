## tokenizes: tokens

```
comment[0,71|2,71|0,2]// comment[72,137|74,137|72,74]// function[138,146] name[147,153] ([153,154] )[154,155] {[156,157] var[159,162] name[163,168] ;[168,169] function[171,179] name[180,185] ([185,186] )[186,187] {[188,189] return[192,198] string[199,207|200,206]="before" ;[207,208] }[210,211] return[213,219] name[220,225] ([225,226] )[226,227] ;[227,228] }[229,230] function[231,239] name[240,245] ([245,246] )[246,247] {[248,249] function[251,259] name[260,265] ([265,266] )[266,267] {[268,269] return[272,278] string[279,286|280,285]="after" ;[286,287] }[289,290] var[292,295] name[296,301] ,[301,302] name[303,308] =[309,310] num[311,312] ;[312,313] return[315,321] name[322,327] ([327,328] )[328,329] +/-[330,331] name[332,337] ;[337,338] }[339,340] function[341,349] name[350,357] ([357,358] )[358,359] {[360,361] {[363,364] function[367,375] name[376,381] ([381,382] )[382,383] {[384,385] }[385,386] }[388,389] var[391,394] name[395,400] ;[400,401] return[403,409] typeof[410,416] name[417,422] ;[422,423] }[424,425] function[426,434] name[435,441] ([441,442] )[442,443] {[444,445] string[447,459|448,458]="use strict" ;[459,460] {[462,463] function[466,474] name[475,480] ([480,481] )[481,482] {[483,484] }[484,485] }[487,488] var[490,493] name[494,499] ;[499,500] return[502,508] typeof[509,515] name[516,521] ;[521,522] }[523,524] comment[525,583|527,583|525,527]// function[584,592] name[593,599] ([599,600] )[600,601] {[602,603] var[605,608] name[609,614] =[615,616] num[617,618] ;[618,619] function[621,629] name[630,635] ([635,636] )[636,637] {[638,639] }[639,640] return[642,648] name[649,654] ;[654,655] }[656,657] function[658,666] name[667,673] ([673,674] )[674,675] {[676,677] for[679,682] ([683,684] var[684,687] name[688,693] ;[693,694] ;[695,696] )[697,698] break[699,704] ;[704,705] function[707,715] name[716,721] ([721,722] )[722,723] {[724,725] }[725,726] return[728,734] typeof[735,741] name[742,747] ;[747,748] }[749,750] name[751,758] .[758,759] name[759,762] ([762,763] name[763,769] ([769,770] )[770,771] ,[771,772] name[773,778] ([778,779] )[779,780] ,[780,781] name[782,789] ([789,790] )[790,791] ,[791,792] name[793,799] ([799,800] )[800,801] ,[801,802] name[803,809] ([809,810] )[810,811] ,[811,812] name[813,819] ([819,820] )[820,821] )[821,822] ;[822,823] end=824
```

## parses: tree

```
Program[0,824] sourceType="module"
  body[0]: FunctionDeclaration[138,230]
    id: Identifier[147,153] name="before"
    body: BlockStatement[156,230]
      body[0]: VariableDeclaration[159,169] kind="var"
        declarations: VariableDeclarator[163,168]
          id: Identifier[163,168] name="named"
      body[1]: FunctionDeclaration[171,211]
        id: Identifier[180,185] name="named"
        body: BlockStatement[188,211]
          body: ReturnStatement[192,208]
            argument: Literal[199,207] value="before" raw="\"before\""
      body[2]: ReturnStatement[213,228]
        argument: CallExpression[220,227]
          callee: Identifier[220,225] name="named"
  body[1]: FunctionDeclaration[231,340]
    id: Identifier[240,245] name="after"
    body: BlockStatement[248,340]
      body[0]: FunctionDeclaration[251,290]
        id: Identifier[260,265] name="named"
        body: BlockStatement[268,290]
          body: ReturnStatement[272,287]
            argument: Literal[279,286] value="after" raw="\"after\""
      body[1]: VariableDeclaration[292,313] kind="var"
        declarations[0]: VariableDeclarator[296,301]
          id: Identifier[296,301] name="named"
        declarations[1]: VariableDeclarator[303,312]
          id: Identifier[303,308] name="other"
          init: Literal[311,312] value=1 raw="1"
      body[2]: ReturnStatement[315,338]
        argument: BinaryExpression[322,337] operator="+"
          left: CallExpression[322,329]
            callee: Identifier[322,327] name="named"
          right: Identifier[332,337] name="other"
  body[2]: FunctionDeclaration[341,425]
    id: Identifier[350,357] name="blocked"
    body: BlockStatement[360,425]
      body[0]: BlockStatement[363,389]
        body: FunctionDeclaration[367,386]
          id: Identifier[376,381] name="named"
          body: BlockStatement[384,386]
      body[1]: VariableDeclaration[391,401] kind="var"
        declarations: VariableDeclarator[395,400]
          id: Identifier[395,400] name="named"
      body[2]: ReturnStatement[403,423]
        argument: UnaryExpression[410,422] prefix operator="typeof"
          argument: Identifier[417,422] name="named"
  body[3]: FunctionDeclaration[426,524]
    id: Identifier[435,441] name="strict"
    body: BlockStatement[444,524]
      body[0]: ExpressionStatement[447,460] directive="use strict"
        expression: Literal[447,459] value="use strict" raw="\"use strict\""
      body[1]: BlockStatement[462,488]
        body: FunctionDeclaration[466,485]
          id: Identifier[475,480] name="named"
          body: BlockStatement[483,485]
      body[2]: VariableDeclaration[490,500] kind="var"
        declarations: VariableDeclarator[494,499]
          id: Identifier[494,499] name="named"
      body[3]: ReturnStatement[502,522]
        argument: UnaryExpression[509,521] prefix operator="typeof"
          argument: Identifier[516,521] name="named"
  body[4]: FunctionDeclaration[584,657]
    id: Identifier[593,599] name="valued"
    body: BlockStatement[602,657]
      body[0]: VariableDeclaration[605,619] kind="var"
        declarations: VariableDeclarator[609,618]
          id: Identifier[609,614] name="named"
          init: Literal[617,618] value=1 raw="1"
      body[1]: FunctionDeclaration[621,640]
        id: Identifier[630,635] name="named"
        body: BlockStatement[638,640]
      body[2]: ReturnStatement[642,655]
        argument: Identifier[649,654] name="named"
  body[5]: FunctionDeclaration[658,750]
    id: Identifier[667,673] name="looped"
    body: BlockStatement[676,750]
      body[0]: ForStatement[679,705]
        init: VariableDeclaration[684,693] kind="var"
          declarations: VariableDeclarator[688,693]
            id: Identifier[688,693] name="named"
        body: BreakStatement[699,705]
      body[1]: FunctionDeclaration[707,726]
        id: Identifier[716,721] name="named"
        body: BlockStatement[724,726]
      body[2]: ReturnStatement[728,748]
        argument: UnaryExpression[735,747] prefix operator="typeof"
          argument: Identifier[742,747] name="named"
  body[6]: ExpressionStatement[751,823]
    expression: CallExpression[751,822]
      callee: MemberExpression[751,762]
        object: Identifier[751,758] name="console"
        property: Identifier[759,762] name="log"
      arguments[0]: CallExpression[763,771]
        callee: Identifier[763,769] name="before"
      arguments[1]: CallExpression[773,780]
        callee: Identifier[773,778] name="after"
      arguments[2]: CallExpression[782,791]
        callee: Identifier[782,789] name="blocked"
      arguments[3]: CallExpression[793,801]
        callee: Identifier[793,799] name="strict"
      arguments[4]: CallExpression[803,811]
        callee: Identifier[803,809] name="valued"
      arguments[5]: CallExpression[813,821]
        callee: Identifier[813,819] name="looped"
```

## prints {"mode":"beautify"}: code

```
function before() {
  var named;
  function named() {
    return "before";
  }
  return named();
}
function after() {
  function named() {
    return "after";
  }
  var named, other = 1;
  return named() + other;
}
function blocked() {
  {
    function named() {}
  }
  var named;
  return typeof named;
}
function strict() {
  "use strict";
  {
    function named() {}
  }
  var named;
  return typeof named;
}
function valued() {
  var named = 1;
  function named() {}
  return named;
}
function looped() {
  for (var named; ;) break;
  function named() {}
  return typeof named;
}
console.log(before(), after(), blocked(), strict(), valued(), looped());
```

## prints {"mode":"minify"}: code

```
function before(){var named;function named(){return"before"}return named()}function after(){function named(){return"after"}var named,other=1;return named()+other}function blocked(){{function named(){}}var named;return typeof named}function strict(){"use strict";{function named(){}}var named;return typeof named}function valued(){var named=1;function named(){}return named}function looped(){for(var named;;)break;function named(){}return typeof named}console.log(before(),after(),blocked(),strict(),valued(),looped());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function before(){function named(){return"before"}return named()}function after(){function named(){return"after"}return named()+1}function blocked(){{function named(){}}return typeof named}function strict(){"use strict";return"undefined"}function valued(){var named=1;function named(){}return named}function looped(){var named;function named(){}return typeof named}console.log(before(),after(),blocked(),strict(),valued(),looped());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log(function(){function n(){return"before"}return n()}(),function(){function n(){return"after"}return n()+1}(),function(){{function n(){}}return typeof n}(),function(){"use strict";return"undefined"}(),function(){var n=1;function n(){}return n}(),function(){var n;function n(){}return typeof n}());
```

## prints {"mode":"copy"}: code

```
// A `var` setting nothing declares again a name a function declaration
// declares, before or after it, which it never changes: it goes.
function before() {
	var named;
	function named() {
		return "before";
	}
	return named();
}
function after() {
	function named() {
		return "after";
	}
	var named, other = 1;
	return named() + other;
}
function blocked() {
	{
		function named() {}
	}
	var named;
	return typeof named;
}
function strict() {
	"use strict";
	{
		function named() {}
	}
	var named;
	return typeof named;
}
// One setting a value, or a loop's head, still writes it.
function valued() {
	var named = 1;
	function named() {}
	return named;
}
function looped() {
	for (var named; ; ) break;
	function named() {}
	return typeof named;
}
console.log(before(), after(), blocked(), strict(), valued(), looped());

```
