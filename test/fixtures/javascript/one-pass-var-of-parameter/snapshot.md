## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,31] )[31,32] {[33,34] var[36,39] name[40,45] =[46,47] num[48,49] ;[49,50] name[52,60] &&[61,63] name[64,72] ([72,73] name[73,78] )[78,79] ;[79,80] return[82,88] name[89,94] ++/--[94,96] ;[96,97] }[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,118] ([118,119] )[119,120] )[120,121] ;[121,122] function[124,132] name[133,141] ([141,142] name[142,147] )[147,148] {[149,150] if[152,154] ([155,156] name[156,161] </>/<=/>=[162,163] num[164,165] )[165,166] var[167,170] name[171,176] =[177,178] name[179,184] *[185,186] num[187,188] ;[188,189] else[191,195] var[196,199] name[200,205] =[206,207] +/-[208,209] name[209,214] ;[214,215] return[217,223] name[224,229] ;[229,230] }[231,232] name[233,240] .[240,241] name[241,244] ([244,245] name[245,253] ([253,254] num[254,255] )[255,256] ,[256,257] name[258,266] ([266,267] +/-[267,268] num[268,269] )[269,270] )[270,271] ;[271,272] function[274,282] name[283,291] ([291,292] name[292,297] ,[297,298] name[299,303] =[304,305] ([306,307] )[307,308] =>[309,311] name[312,317] )[317,318] {[319,320] var[322,325] name[326,331] =[332,333] num[334,335] ;[335,336] return[338,344] [[345,346] name[346,351] ,[351,352] name[353,357] ([357,358] )[358,359] ][359,360] .[360,361] name[361,365] ([365,366] )[366,367] ;[367,368] }[369,370] name[371,378] .[378,379] name[379,382] ([382,383] name[383,391] ([391,392] num[392,393] )[393,394] )[394,395] ;[395,396] function[398,406] name[407,413] ([413,414] name[414,419] )[419,420] {[421,422] var[424,427] name[428,433] =[434,435] num[436,437] ;[437,438] return[440,446] name[447,456] [[456,457] num[457,458] ][458,459] ;[459,460] }[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,481] ([481,482] num[482,483] )[483,484] )[484,485] ;[485,486] function[488,496] name[497,503] ([503,504] name[504,509] )[509,510] {[511,512] var[514,517] name[518,523] =[524,525] name[526,531] +/-[532,533] num[534,535] ;[535,536] {[538,539] var[542,545] name[546,551] =[552,553] name[554,559] *[560,561] num[562,563] ;[563,564] var[567,570] name[571,575] =[576,577] name[578,583] ;[583,584] }[586,587] return[589,595] [[596,597] name[597,602] ,[602,603] name[604,609] ,[609,610] name[611,615] ][615,616] .[616,617] name[617,621] ([621,622] )[622,623] ;[623,624] }[625,626] name[627,634] .[634,635] name[635,638] ([638,639] name[639,645] ([645,646] num[646,647] )[647,648] )[648,649] ;[649,650] end=651
```

## parses: tree

```
Program[0,651] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,15] name="counts"
    params[0]: Identifier[16,21] name="value"
    params[1]: Identifier[23,31] name="callback"
    body: BlockStatement[33,99]
      body[0]: VariableDeclaration[36,50] kind="var"
        declarations: VariableDeclarator[40,49]
          id: Identifier[40,45] name="value"
          init: Literal[48,49] value=0 raw="0"
      body[1]: ExpressionStatement[52,80]
        expression: LogicalExpression[52,79] operator="&&"
          left: Identifier[52,60] name="callback"
          right: CallExpression[64,79]
            callee: Identifier[64,72] name="callback"
            arguments: Identifier[73,78] name="value"
      body[2]: ReturnStatement[82,97]
        argument: UpdateExpression[89,96] operator="++"
          argument: Identifier[89,94] name="value"
  body[1]: ExpressionStatement[100,122]
    expression: CallExpression[100,121]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: CallExpression[112,120]
        callee: Identifier[112,118] name="counts"
  body[2]: FunctionDeclaration[124,232]
    id: Identifier[133,141] name="branches"
    params: Identifier[142,147] name="value"
    body: BlockStatement[149,232]
      body[0]: IfStatement[152,215]
        test: BinaryExpression[156,165] operator=">"
          left: Identifier[156,161] name="value"
          right: Literal[164,165] value=0 raw="0"
        consequent: VariableDeclaration[167,189] kind="var"
          declarations: VariableDeclarator[171,188]
            id: Identifier[171,176] name="value"
            init: BinaryExpression[179,188] operator="*"
              left: Identifier[179,184] name="value"
              right: Literal[187,188] value=2 raw="2"
        alternate: VariableDeclaration[196,215] kind="var"
          declarations: VariableDeclarator[200,214]
            id: Identifier[200,205] name="value"
            init: UnaryExpression[208,214] prefix operator="-"
              argument: Identifier[209,214] name="value"
      body[1]: ReturnStatement[217,230]
        argument: Identifier[224,229] name="value"
  body[3]: ExpressionStatement[233,272]
    expression: CallExpression[233,271]
      callee: MemberExpression[233,244]
        object: Identifier[233,240] name="console"
        property: Identifier[241,244] name="log"
      arguments[0]: CallExpression[245,256]
        callee: Identifier[245,253] name="branches"
        arguments: Literal[254,255] value=2 raw="2"
      arguments[1]: CallExpression[258,270]
        callee: Identifier[258,266] name="branches"
        arguments: UnaryExpression[267,269] prefix operator="-"
          argument: Literal[268,269] value=3 raw="3"
  body[4]: FunctionDeclaration[274,370]
    id: Identifier[283,291] name="defaults"
    params[0]: Identifier[292,297] name="value"
    params[1]: AssignmentPattern[299,317]
      left: Identifier[299,303] name="read"
      right: ArrowFunctionExpression[306,317] expression
        body: Identifier[312,317] name="value"
    body: BlockStatement[319,370]
      body[0]: VariableDeclaration[322,336] kind="var"
        declarations: VariableDeclarator[326,335]
          id: Identifier[326,331] name="value"
          init: Literal[334,335] value=2 raw="2"
      body[1]: ReturnStatement[338,368]
        argument: CallExpression[345,367]
          callee: MemberExpression[345,365]
            object: ArrayExpression[345,360]
              elements[0]: Identifier[346,351] name="value"
              elements[1]: CallExpression[353,359]
                callee: Identifier[353,357] name="read"
            property: Identifier[361,365] name="join"
  body[5]: ExpressionStatement[371,396]
    expression: CallExpression[371,395]
      callee: MemberExpression[371,382]
        object: Identifier[371,378] name="console"
        property: Identifier[379,382] name="log"
      arguments: CallExpression[383,394]
        callee: Identifier[383,391] name="defaults"
        arguments: Literal[392,393] value=1 raw="1"
  body[6]: FunctionDeclaration[398,462]
    id: Identifier[407,413] name="mapped"
    params: Identifier[414,419] name="value"
    body: BlockStatement[421,462]
      body[0]: VariableDeclaration[424,438] kind="var"
        declarations: VariableDeclarator[428,437]
          id: Identifier[428,433] name="value"
          init: Literal[436,437] value=2 raw="2"
      body[1]: ReturnStatement[440,460]
        argument: MemberExpression[447,459] computed
          object: Identifier[447,456] name="arguments"
          property: Literal[457,458] value=0 raw="0"
  body[7]: ExpressionStatement[463,486]
    expression: CallExpression[463,485]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,484]
        callee: Identifier[475,481] name="mapped"
        arguments: Literal[482,483] value=1 raw="1"
  body[8]: FunctionDeclaration[488,626]
    id: Identifier[497,503] name="blocks"
    params: Identifier[504,509] name="value"
    body: BlockStatement[511,626]
      body[0]: VariableDeclaration[514,536] kind="var"
        declarations: VariableDeclarator[518,535]
          id: Identifier[518,523] name="other"
          init: BinaryExpression[526,535] operator="+"
            left: Identifier[526,531] name="value"
            right: Literal[534,535] value=1 raw="1"
      body[1]: BlockStatement[538,587]
        body[0]: VariableDeclaration[542,564] kind="var"
          declarations: VariableDeclarator[546,563]
            id: Identifier[546,551] name="value"
            init: BinaryExpression[554,563] operator="*"
              left: Identifier[554,559] name="other"
              right: Literal[562,563] value=2 raw="2"
        body[1]: VariableDeclaration[567,584] kind="var"
          declarations: VariableDeclarator[571,583]
            id: Identifier[571,575] name="last"
            init: Identifier[578,583] name="value"
      body[2]: ReturnStatement[589,624]
        argument: CallExpression[596,623]
          callee: MemberExpression[596,621]
            object: ArrayExpression[596,616]
              elements[0]: Identifier[597,602] name="value"
              elements[1]: Identifier[604,609] name="other"
              elements[2]: Identifier[611,615] name="last"
            property: Identifier[617,621] name="join"
  body[9]: ExpressionStatement[627,650]
    expression: CallExpression[627,649]
      callee: MemberExpression[627,638]
        object: Identifier[627,634] name="console"
        property: Identifier[635,638] name="log"
      arguments: CallExpression[639,648]
        callee: Identifier[639,645] name="blocks"
        arguments: Literal[646,647] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function counts(value, callback) {
  var value = 0;
  callback && callback(value);
  return value++;
}
console.log(counts());

function branches(value) {
  if (value > 0) var value = value * 2; else var value = -value;
  return value;
}
console.log(branches(2), branches(-3));

function defaults(value, read = () => value) {
  var value = 2;
  return [value, read()].join();
}
console.log(defaults(1));

function mapped(value) {
  var value = 2;
  return arguments[0];
}
console.log(mapped(1));

function blocks(value) {
  var other = value + 1;
  {
    var value = other * 2;
    var last = value;
  }
  return [value, other, last].join();
}
console.log(blocks(1));
```

## prints {"mode":"minify"}: code

```
function counts(value,callback){var value=0;callback&&callback(value);return value++}console.log(counts());function branches(value){if(value>0)var value=value*2;else var value=-value;return value}console.log(branches(2),branches(-3));function defaults(value,read=()=>value){var value=2;return[value,read()].join()}console.log(defaults(1));function mapped(value){var value=2;return arguments[0]}console.log(mapped(1));function blocks(value){var other=value+1;{var value=other*2;var last=value}return[value,other,last].join()}console.log(blocks(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(value){value=0;return value++}());function branches(value){if(value>0)value=value*2;else value=-value;return value}console.log(branches(2),branches(-3)),console.log(function(value,read=()=>value){var value=2;return[value,read()].join()}(1)),console.log(function(value){value=2;return arguments[0]}(1)),console.log(function(value){var other=value+1,value=other*2;return[value,other,value].join()}(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function counts(value,callback){value=0;return callback&&callback(value),value++}console.log(counts());function branches(value){if(value>0)value=value*2;else value=-value;return value}console.log(branches(2),branches(-3));function defaults(value,read=()=>value){var value=2;return[value,read()].join()}console.log(defaults(1));function mapped(value){value=2;return arguments[0]}console.log(mapped(1));function blocks(value){var other=value+1,value=other*2;return[value,other,value].join()}console.log(blocks(1));
```

## prints {"mode":"copy"}: code

```
function counts(value, callback) {
	var value = 0;
	callback && callback(value);
	return value++;
}
console.log(counts());

function branches(value) {
	if (value > 0) var value = value * 2;
	else var value = -value;
	return value;
}
console.log(branches(2), branches(-3));

function defaults(value, read = () => value) {
	var value = 2;
	return [value, read()].join();
}
console.log(defaults(1));

function mapped(value) {
	var value = 2;
	return arguments[0];
}
console.log(mapped(1));

function blocks(value) {
	var other = value + 1;
	{
		var value = other * 2;
		var last = value;
	}
	return [value, other, last].join();
}
console.log(blocks(1));

```
