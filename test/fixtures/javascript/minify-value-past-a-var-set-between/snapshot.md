## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,86] ([86,87] )[87,88] {[89,90] var[92,95] name[96,102] =[103,104] name[105,110] ,[110,111] name[114,120] =[121,122] {[123,124] }[124,125] ,[125,126] name[129,134] =[135,136] num[137,138] ;[138,139] var[141,144] name[145,149] =[150,151] name[152,158] +/-[159,160] name[161,167] ;[167,168] return[170,176] name[177,181] ;[181,182] }[183,184] name[185,188] .[188,189] name[189,193] ([193,194] name[194,199] ([199,200] )[200,201] )[201,202] ;[202,203] function[204,212] name[213,218] ([218,219] )[219,220] {[221,222] var[224,227] name[228,234] =[235,236] name[237,242] ;[242,243] var[245,248] name[249,255] =[256,257] {[258,259] }[259,260] ;[260,261] var[263,266] name[267,272] =[273,274] num[275,276] ;[276,277] var[279,282] name[283,287] =[288,289] name[290,296] +/-[297,298] name[299,305] ;[305,306] name[308,312] ([312,313] name[313,317] )[317,318] ;[318,319] }[320,321] name[322,327] ([327,328] )[328,329] ;[329,330] function[331,339] name[340,346] ([346,347] )[347,348] {[349,350] var[352,355] name[356,361] =[362,363] name[364,368] ([368,369] string[369,376|370,375]="first" )[376,377] ,[377,378] name[381,387] =[388,389] {[390,391] }[391,392] ,[392,393] name[396,402] =[403,404] name[405,409] ([409,410] string[410,418|411,417]="second" )[418,419] ,[419,420] name[423,427] =[428,429] name[430,435] +/-[436,437] name[438,444] ;[444,445] return[447,453] [[454,455] name[455,461] ,[461,462] name[463,467] ][467,468] ;[468,469] }[470,471] name[472,475] .[475,476] name[476,480] ([480,481] name[481,487] ([487,488] )[488,489] .[489,490] name[490,494] ([494,495] )[495,496] )[496,497] ;[497,498] name[499,506] .[506,507] name[507,510] ([510,511] name[511,514] .[514,515] name[515,519] ([519,520] string[520,523|521,522]="|" )[523,524] )[524,525] ;[525,526] end=527
```

## parses: tree

```
Program[0,527] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="show"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,184]
    id: Identifier[81,86] name="unset"
    body: BlockStatement[89,184]
      body[0]: VariableDeclaration[92,139] kind="var"
        declarations[0]: VariableDeclarator[96,110]
          id: Identifier[96,102] name="before"
          init: Identifier[105,110] name="later"
        declarations[1]: VariableDeclarator[114,125]
          id: Identifier[114,120] name="object"
          init: ObjectExpression[123,125]
        declarations[2]: VariableDeclarator[129,138]
          id: Identifier[129,134] name="later"
          init: Literal[137,138] value=0 raw="0"
      body[1]: VariableDeclaration[141,168] kind="var"
        declarations: VariableDeclarator[145,167]
          id: Identifier[145,149] name="text"
          init: BinaryExpression[152,167] operator="+"
            left: Identifier[152,158] name="before"
            right: Identifier[161,167] name="object"
      body[2]: ReturnStatement[170,182]
        argument: Identifier[177,181] name="text"
  body[3]: ExpressionStatement[185,203]
    expression: CallExpression[185,202]
      callee: MemberExpression[185,193]
        object: Identifier[185,188] name="log"
        property: Identifier[189,193] name="push"
      arguments: CallExpression[194,201]
        callee: Identifier[194,199] name="unset"
  body[4]: FunctionDeclaration[204,321]
    id: Identifier[213,218] name="apart"
    body: BlockStatement[221,321]
      body[0]: VariableDeclaration[224,243] kind="var"
        declarations: VariableDeclarator[228,242]
          id: Identifier[228,234] name="before"
          init: Identifier[237,242] name="later"
      body[1]: VariableDeclaration[245,261] kind="var"
        declarations: VariableDeclarator[249,260]
          id: Identifier[249,255] name="object"
          init: ObjectExpression[258,260]
      body[2]: VariableDeclaration[263,277] kind="var"
        declarations: VariableDeclarator[267,276]
          id: Identifier[267,272] name="later"
          init: Literal[275,276] value=0 raw="0"
      body[3]: VariableDeclaration[279,306] kind="var"
        declarations: VariableDeclarator[283,305]
          id: Identifier[283,287] name="text"
          init: BinaryExpression[290,305] operator="+"
            left: Identifier[290,296] name="before"
            right: Identifier[299,305] name="object"
      body[4]: ExpressionStatement[308,319]
        expression: CallExpression[308,318]
          callee: Identifier[308,312] name="show"
          arguments: Identifier[313,317] name="text"
  body[5]: ExpressionStatement[322,330]
    expression: CallExpression[322,329]
      callee: Identifier[322,327] name="apart"
  body[6]: FunctionDeclaration[331,471]
    id: Identifier[340,346] name="called"
    body: BlockStatement[349,471]
      body[0]: VariableDeclaration[352,445] kind="var"
        declarations[0]: VariableDeclarator[356,377]
          id: Identifier[356,361] name="first"
          init: CallExpression[364,377]
            callee: Identifier[364,368] name="show"
            arguments: Literal[369,376] value="first" raw="\"first\""
        declarations[1]: VariableDeclarator[381,392]
          id: Identifier[381,387] name="object"
          init: ObjectExpression[390,392]
        declarations[2]: VariableDeclarator[396,419]
          id: Identifier[396,402] name="second"
          init: CallExpression[405,419]
            callee: Identifier[405,409] name="show"
            arguments: Literal[410,418] value="second" raw="\"second\""
        declarations[3]: VariableDeclarator[423,444]
          id: Identifier[423,427] name="text"
          init: BinaryExpression[430,444] operator="+"
            left: Identifier[430,435] name="first"
            right: Identifier[438,444] name="object"
      body[1]: ReturnStatement[447,469]
        argument: ArrayExpression[454,468]
          elements[0]: Identifier[455,461] name="second"
          elements[1]: Identifier[463,467] name="text"
  body[7]: ExpressionStatement[472,498]
    expression: CallExpression[472,497]
      callee: MemberExpression[472,480]
        object: Identifier[472,475] name="log"
        property: Identifier[476,480] name="push"
      arguments: CallExpression[481,496]
        callee: MemberExpression[481,494]
          object: CallExpression[481,489]
            callee: Identifier[481,487] name="called"
          property: Identifier[490,494] name="join"
  body[8]: ExpressionStatement[499,526]
    expression: CallExpression[499,525]
      callee: MemberExpression[499,510]
        object: Identifier[499,506] name="console"
        property: Identifier[507,510] name="log"
      arguments: CallExpression[511,524]
        callee: MemberExpression[511,519]
          object: Identifier[511,514] name="log"
          property: Identifier[515,519] name="join"
        arguments: Literal[520,523] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function show(value) {
  log.push(value);
  return value;
}
function unset() {
  var before = later, object = {}, later = 0;
  var text = before + object;
  return text;
}
log.push(unset());
function apart() {
  var before = later;
  var object = {};
  var later = 0;
  var text = before + object;
  show(text);
}
apart();
function called() {
  var first = show("first"),
  object = {},
  second = show("second"),
  text = first + object;
  return [second, text];
}
log.push(called().join());
console.log(log.join("|"));
```

## prints {"mode":"minify"}: code

```
var log=[];function show(value){log.push(value);return value}function unset(){var before=later,object={},later=0;var text=before+object;return text}log.push(unset());function apart(){var before=later;var object={};var later=0;var text=before+object;show(text)}apart();function called(){var first=show("first"),object={},second=show("second"),text=first+object;return[second,text]}log.push(called().join());console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var log=[];function show(value){return log.push(value),value}function unset(){var before=later,later=0;return before+{}}log.push(unset());function apart(){var before=later,later=0;show(before+{})}apart();function called(){var first=show("first");return[show("second"),first+{}]}log.push(called().join()),console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":true}: code

```
var log=[];function show(o){return log.push(o),o}function unset(){var o=n,n=0;return o+{}}log.push(unset());function apart(){var o=n,n=0;show(o+{})}apart();function called(){var o=show(`first`);return[show(`second`),o+{}]}log.push(called().join()),console.log(log.join(`|`));
```

## prints {"mode":"copy"}: code

```
var log = [];
function show(value) {
	log.push(value);
	return value;
}
function unset() {
	var before = later,
		object = {},
		later = 0;
	var text = before + object;
	return text;
}
log.push(unset());
function apart() {
	var before = later;
	var object = {};
	var later = 0;
	var text = before + object;
	show(text);
}
apart();
function called() {
	var first = show("first"),
		object = {},
		second = show("second"),
		text = first + object;
	return [second, text];
}
log.push(called().join());
console.log(log.join("|"));

```
