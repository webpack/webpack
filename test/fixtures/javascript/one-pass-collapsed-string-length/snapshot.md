## tokenizes: tokens

```
comment[0,85|2,85|0,2]// function[86,94] name[95,100] ([100,101] )[101,102] {[103,104] var[106,109] name[110,111] =[112,113] string[114,119|115,118]="abc" ;[119,120] return[122,128] name[129,130] .[130,131] name[131,137] ;[137,138] }[139,140] function[141,149] name[150,155] ([155,156] )[156,157] {[158,159] var[161,164] name[165,166] =[167,168] string[169,174|170,173]="abc" ;[174,175] return[177,183] name[184,185] .[185,186] name[186,192] +/-[193,194] num[195,196] ;[196,197] }[198,199] function[200,208] name[209,215] ([215,216] )[216,217] {[218,219] var[221,224] name[225,226] =[227,228] string[229,234|230,233]="abc" ;[234,235] return[237,243] name[244,245] .[245,246] name[246,252] </>/<=/>=[253,254] num[255,256] ?[257,258] string[259,262|260,261]="y" :[263,264] string[265,268|266,267]="n" ;[268,269] }[270,271] function[272,280] name[281,286] ([286,287] )[287,288] {[289,290] var[292,295] name[296,297] =[298,299] string[300,305|301,304]="abc" ;[305,306] name[308,312] .[312,313] name[313,317] ([317,318] num[318,319] )[319,320] ;[320,321] return[323,329] name[330,331] .[331,332] name[332,338] ;[338,339] }[340,341] function[342,350] name[351,357] ([357,358] name[358,359] )[359,360] {[361,362] var[364,367] name[368,369] =[370,371] name[372,373] ;[373,374] return[376,382] name[383,384] .[384,385] name[385,391] ;[391,392] }[393,394] function[395,403] name[404,410] ([410,411] )[411,412] {[413,414] var[416,419] name[420,421] =[422,423] num[424,425] ;[425,426] return[428,434] name[435,436] .[436,437] name[437,443] ;[443,444] }[445,446] var[447,450] name[451,455] =[456,457] [[458,459] ][459,460] ;[460,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,479] ([479,480] )[480,481] ,[481,482] name[483,488] ([488,489] )[489,490] ,[490,491] name[492,498] ([498,499] )[499,500] ,[500,501] name[502,507] ([507,508] )[508,509] ,[509,510] name[511,517] ([517,518] name[518,522] )[522,523] ,[523,524] name[525,531] ([531,532] )[532,533] ,[533,534] name[535,539] )[539,540] ;[540,541] end=542
```

## parses: tree

```
Program[0,542] sourceType="module"
  body[0]: FunctionDeclaration[86,140]
    id: Identifier[95,100] name="plain"
    body: BlockStatement[103,140]
      body[0]: VariableDeclaration[106,120] kind="var"
        declarations: VariableDeclarator[110,119]
          id: Identifier[110,111] name="s"
          init: Literal[114,119] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[122,138]
        argument: MemberExpression[129,137]
          object: Identifier[129,130] name="s"
          property: Identifier[131,137] name="length"
  body[1]: FunctionDeclaration[141,199]
    id: Identifier[150,155] name="added"
    body: BlockStatement[158,199]
      body[0]: VariableDeclaration[161,175] kind="var"
        declarations: VariableDeclarator[165,174]
          id: Identifier[165,166] name="s"
          init: Literal[169,174] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[177,197]
        argument: BinaryExpression[184,196] operator="+"
          left: MemberExpression[184,192]
            object: Identifier[184,185] name="s"
            property: Identifier[186,192] name="length"
          right: Literal[195,196] value=1 raw="1"
  body[2]: FunctionDeclaration[200,271]
    id: Identifier[209,215] name="tested"
    body: BlockStatement[218,271]
      body[0]: VariableDeclaration[221,235] kind="var"
        declarations: VariableDeclarator[225,234]
          id: Identifier[225,226] name="s"
          init: Literal[229,234] value="abc" raw="\"abc\""
      body[1]: ReturnStatement[237,269]
        argument: ConditionalExpression[244,268]
          test: BinaryExpression[244,256] operator=">"
            left: MemberExpression[244,252]
              object: Identifier[244,245] name="s"
              property: Identifier[246,252] name="length"
            right: Literal[255,256] value=2 raw="2"
          consequent: Literal[259,262] value="y" raw="\"y\""
          alternate: Literal[265,268] value="n" raw="\"n\""
  body[3]: FunctionDeclaration[272,341]
    id: Identifier[281,286] name="after"
    body: BlockStatement[289,341]
      body[0]: VariableDeclaration[292,306] kind="var"
        declarations: VariableDeclarator[296,305]
          id: Identifier[296,297] name="s"
          init: Literal[300,305] value="abc" raw="\"abc\""
      body[1]: ExpressionStatement[308,321]
        expression: CallExpression[308,320]
          callee: MemberExpression[308,317]
            object: Identifier[308,312] name="seen"
            property: Identifier[313,317] name="push"
          arguments: Literal[318,319] value=1 raw="1"
      body[2]: ReturnStatement[323,339]
        argument: MemberExpression[330,338]
          object: Identifier[330,331] name="s"
          property: Identifier[332,338] name="length"
  body[4]: FunctionDeclaration[342,394]
    id: Identifier[351,357] name="passed"
    params: Identifier[358,359] name="a"
    body: BlockStatement[361,394]
      body[0]: VariableDeclaration[364,374] kind="var"
        declarations: VariableDeclarator[368,373]
          id: Identifier[368,369] name="s"
          init: Identifier[372,373] name="a"
      body[1]: ReturnStatement[376,392]
        argument: MemberExpression[383,391]
          object: Identifier[383,384] name="s"
          property: Identifier[385,391] name="length"
  body[5]: FunctionDeclaration[395,446]
    id: Identifier[404,410] name="number"
    body: BlockStatement[413,446]
      body[0]: VariableDeclaration[416,426] kind="var"
        declarations: VariableDeclarator[420,425]
          id: Identifier[420,421] name="s"
          init: Literal[424,425] value=1 raw="1"
      body[1]: ReturnStatement[428,444]
        argument: MemberExpression[435,443]
          object: Identifier[435,436] name="s"
          property: Identifier[437,443] name="length"
  body[6]: VariableDeclaration[447,461] kind="var"
    declarations: VariableDeclarator[451,460]
      id: Identifier[451,455] name="seen"
      init: ArrayExpression[458,460]
  body[7]: ExpressionStatement[462,541]
    expression: CallExpression[462,540]
      callee: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
      arguments[0]: CallExpression[474,481]
        callee: Identifier[474,479] name="plain"
      arguments[1]: CallExpression[483,490]
        callee: Identifier[483,488] name="added"
      arguments[2]: CallExpression[492,500]
        callee: Identifier[492,498] name="tested"
      arguments[3]: CallExpression[502,509]
        callee: Identifier[502,507] name="after"
      arguments[4]: CallExpression[511,523]
        callee: Identifier[511,517] name="passed"
        arguments: Identifier[518,522] name="seen"
      arguments[5]: CallExpression[525,533]
        callee: Identifier[525,531] name="number"
      arguments[6]: Identifier[535,539] name="seen"
```

## prints {"mode":"beautify"}: code

```
function plain() {
  var s = "abc";
  return s.length;
}
function added() {
  var s = "abc";
  return s.length + 1;
}
function tested() {
  var s = "abc";
  return s.length > 2 ? "y" : "n";
}
function after() {
  var s = "abc";
  seen.push(1);
  return s.length;
}
function passed(a) {
  var s = a;
  return s.length;
}
function number() {
  var s = 1;
  return s.length;
}
var seen = [];
console.log(plain(), added(), tested(), after(), passed(seen), number(), seen);
```

## prints {"mode":"minify"}: code

```
function plain(){var s="abc";return s.length}function added(){var s="abc";return s.length+1}function tested(){var s="abc";return s.length>2?"y":"n"}function after(){var s="abc";seen.push(1);return s.length}function passed(a){var s=a;return s.length}function number(){var s=1;return s.length}var seen=[];console.log(plain(),added(),tested(),after(),passed(seen),number(),seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(){return 3}function added(){return 4}function tested(){return"y"}function after(){return seen.push(1),3}function passed(a){return a.length}function number(){return 1..length}var seen=[];console.log(plain(),added(),tested(),after(),passed(seen),number(),seen);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var seen=[];console.log(3,4,"y",(seen.push(1),3),seen.length,1..length,seen);
```

## prints {"mode":"copy"}: code

```
// A string a name collapses into reads its `length`, where an operator around folds.
function plain() {
	var s = "abc";
	return s.length;
}
function added() {
	var s = "abc";
	return s.length + 1;
}
function tested() {
	var s = "abc";
	return s.length > 2 ? "y" : "n";
}
function after() {
	var s = "abc";
	seen.push(1);
	return s.length;
}
function passed(a) {
	var s = a;
	return s.length;
}
function number() {
	var s = 1;
	return s.length;
}
var seen = [];
console.log(plain(), added(), tested(), after(), passed(seen), number(), seen);

```
