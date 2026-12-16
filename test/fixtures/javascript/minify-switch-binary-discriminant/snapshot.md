## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,21] ([21,22] )[22,23] {[24,25] name[28,35] .[35,36] name[36,39] ([39,40] string[40,51|41,50]="converted" )[51,52] ;[52,53] return[56,62] num[63,64] ;[64,65] }[67,68] }[69,70] ;[70,71] function[72,80] name[81,89] ([89,90] )[90,91] {[92,93] name[95,102] .[102,103] name[103,106] ([106,107] string[107,118|108,117]="case test" )[118,119] ;[119,120] return[122,128] num[129,130] ;[130,131] }[132,133] function[134,142] name[143,146] ([146,147] name[147,152] )[152,153] {[154,155] switch[157,163] ([164,165] name[165,170] +/-[171,172] num[173,174] )[174,175] {[176,177] case[180,184] name[185,193] ([193,194] )[194,195] :[195,196] name[200,207] .[207,208] name[208,211] ([211,212] string[212,225|213,224]="sum matched" )[225,226] ;[226,227] }[229,230] }[231,232] function[233,241] name[242,248] ([248,249] name[249,254] )[254,255] {[256,257] var[259,262] name[263,268] =[269,270] string[271,276|272,275]="Bar" +/-[277,278] name[279,284] /[285,286] num[287,288] ;[288,289] switch[291,297] ([298,299] name[299,304] )[304,305] {[306,307] case[310,314] string[315,321|316,320]="Bar1" :[321,322] name[326,333] .[333,334] name[334,337] ([337,338] string[338,354|339,353]="folded matched" ,[354,355] name[356,361] )[361,362] ;[362,363] }[365,366] }[367,368] function[369,377] name[378,384] ([384,385] name[385,386] ,[386,387] name[388,389] )[389,390] {[391,392] var[394,397] name[398,404] =[405,406] name[407,408] ||[409,411] name[412,413] ;[413,414] switch[416,422] ([423,424] name[424,430] )[430,431] {[432,433] case[436,440] num[441,442] :[442,443] name[447,454] .[454,455] name[455,458] ([458,459] string[459,472|460,471]="either zero" )[472,473] ;[473,474] }[476,477] }[478,479] name[480,483] ([483,484] name[484,488] )[488,489] ;[489,490] name[491,494] ([494,495] num[495,496] )[496,497] ;[497,498] name[499,505] ([505,506] num[506,507] )[507,508] ;[508,509] name[510,516] ([516,517] num[517,518] )[518,519] ;[519,520] name[521,527] ([527,528] num[528,529] ,[529,530] num[531,532] )[532,533] ;[533,534] name[535,541] ([541,542] num[542,543] ,[543,544] num[545,546] )[546,547] ;[547,548] function[549,557] name[558,564] ([564,565] name[565,570] )[570,571] {[572,573] switch[575,581] ([582,583] name[583,588] &[589,590] num[591,592] )[592,593] {[594,595] case[598,602] num[603,604] :[604,605] name[609,616] .[616,617] name[617,620] ([620,621] string[621,634|622,633]="masked zero" ,[634,635] name[636,641] )[641,642] ;[642,643] }[645,646] }[647,648] name[649,655] ([655,656] num[656,657] )[657,658] ;[658,659] name[660,666] ([666,667] num[667,668] )[668,669] ;[669,670] end=671
```

## parses: tree

```
Program[0,671] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="var"
    declarations: VariableDeclarator[4,70]
      id: Identifier[4,8] name="loud"
      init: ObjectExpression[11,70]
        properties: Property[14,68] method kind="init"
          key: Identifier[14,21] name="valueOf"
          value: FunctionExpression[21,68]
            body: BlockStatement[24,68]
              body[0]: ExpressionStatement[28,53]
                expression: CallExpression[28,52]
                  callee: MemberExpression[28,39]
                    object: Identifier[28,35] name="console"
                    property: Identifier[36,39] name="log"
                  arguments: Literal[40,51] value="converted" raw="\"converted\""
              body[1]: ReturnStatement[56,65]
                argument: Literal[63,64] value=1 raw="1"
  body[1]: FunctionDeclaration[72,133]
    id: Identifier[81,89] name="expected"
    body: BlockStatement[92,133]
      body[0]: ExpressionStatement[95,120]
        expression: CallExpression[95,119]
          callee: MemberExpression[95,106]
            object: Identifier[95,102] name="console"
            property: Identifier[103,106] name="log"
          arguments: Literal[107,118] value="case test" raw="\"case test\""
      body[1]: ReturnStatement[122,131]
        argument: Literal[129,130] value=2 raw="2"
  body[2]: FunctionDeclaration[134,232]
    id: Identifier[143,146] name="sum"
    params: Identifier[147,152] name="value"
    body: BlockStatement[154,232]
      body: SwitchStatement[157,230]
        discriminant: BinaryExpression[165,174] operator="+"
          left: Identifier[165,170] name="value"
          right: Literal[173,174] value=1 raw="1"
        cases: SwitchCase[180,227]
          test: CallExpression[185,195]
            callee: Identifier[185,193] name="expected"
          consequent: ExpressionStatement[200,227]
            expression: CallExpression[200,226]
              callee: MemberExpression[200,211]
                object: Identifier[200,207] name="console"
                property: Identifier[208,211] name="log"
              arguments: Literal[212,225] value="sum matched" raw="\"sum matched\""
  body[3]: FunctionDeclaration[233,368]
    id: Identifier[242,248] name="folded"
    params: Identifier[249,254] name="value"
    body: BlockStatement[256,368]
      body[0]: VariableDeclaration[259,289] kind="var"
        declarations: VariableDeclarator[263,288]
          id: Identifier[263,268] name="label"
          init: BinaryExpression[271,288] operator="+"
            left: Literal[271,276] value="Bar" raw="\"Bar\""
            right: BinaryExpression[279,288] operator="/"
              left: Identifier[279,284] name="value"
              right: Literal[287,288] value=4 raw="4"
      body[1]: SwitchStatement[291,366]
        discriminant: Identifier[299,304] name="label"
        cases: SwitchCase[310,363]
          test: Literal[315,321] value="Bar1" raw="\"Bar1\""
          consequent: ExpressionStatement[326,363]
            expression: CallExpression[326,362]
              callee: MemberExpression[326,337]
                object: Identifier[326,333] name="console"
                property: Identifier[334,337] name="log"
              arguments[0]: Literal[338,354] value="folded matched" raw="\"folded matched\""
              arguments[1]: Identifier[356,361] name="value"
  body[4]: FunctionDeclaration[369,479]
    id: Identifier[378,384] name="either"
    params[0]: Identifier[385,386] name="a"
    params[1]: Identifier[388,389] name="b"
    body: BlockStatement[391,479]
      body[0]: VariableDeclaration[394,414] kind="var"
        declarations: VariableDeclarator[398,413]
          id: Identifier[398,404] name="picked"
          init: LogicalExpression[407,413] operator="||"
            left: Identifier[407,408] name="a"
            right: Identifier[412,413] name="b"
      body[1]: SwitchStatement[416,477]
        discriminant: Identifier[424,430] name="picked"
        cases: SwitchCase[436,474]
          test: Literal[441,442] value=0 raw="0"
          consequent: ExpressionStatement[447,474]
            expression: CallExpression[447,473]
              callee: MemberExpression[447,458]
                object: Identifier[447,454] name="console"
                property: Identifier[455,458] name="log"
              arguments: Literal[459,472] value="either zero" raw="\"either zero\""
  body[5]: ExpressionStatement[480,490]
    expression: CallExpression[480,489]
      callee: Identifier[480,483] name="sum"
      arguments: Identifier[484,488] name="loud"
  body[6]: ExpressionStatement[491,498]
    expression: CallExpression[491,497]
      callee: Identifier[491,494] name="sum"
      arguments: Literal[495,496] value=5 raw="5"
  body[7]: ExpressionStatement[499,509]
    expression: CallExpression[499,508]
      callee: Identifier[499,505] name="folded"
      arguments: Literal[506,507] value=4 raw="4"
  body[8]: ExpressionStatement[510,520]
    expression: CallExpression[510,519]
      callee: Identifier[510,516] name="folded"
      arguments: Literal[517,518] value=8 raw="8"
  body[9]: ExpressionStatement[521,534]
    expression: CallExpression[521,533]
      callee: Identifier[521,527] name="either"
      arguments[0]: Literal[528,529] value=0 raw="0"
      arguments[1]: Literal[531,532] value=0 raw="0"
  body[10]: ExpressionStatement[535,548]
    expression: CallExpression[535,547]
      callee: Identifier[535,541] name="either"
      arguments[0]: Literal[542,543] value=0 raw="0"
      arguments[1]: Literal[545,546] value=3 raw="3"
  body[11]: FunctionDeclaration[549,648]
    id: Identifier[558,564] name="masked"
    params: Identifier[565,570] name="value"
    body: BlockStatement[572,648]
      body: SwitchStatement[575,646]
        discriminant: BinaryExpression[583,592] operator="&"
          left: Identifier[583,588] name="value"
          right: Literal[591,592] value=4 raw="4"
        cases: SwitchCase[598,643]
          test: Literal[603,604] value=0 raw="0"
          consequent: ExpressionStatement[609,643]
            expression: CallExpression[609,642]
              callee: MemberExpression[609,620]
                object: Identifier[609,616] name="console"
                property: Identifier[617,620] name="log"
              arguments[0]: Literal[621,634] value="masked zero" raw="\"masked zero\""
              arguments[1]: Identifier[636,641] name="value"
  body[12]: ExpressionStatement[649,659]
    expression: CallExpression[649,658]
      callee: Identifier[649,655] name="masked"
      arguments: Literal[656,657] value=1 raw="1"
  body[13]: ExpressionStatement[660,670]
    expression: CallExpression[660,669]
      callee: Identifier[660,666] name="masked"
      arguments: Literal[667,668] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
var loud =
  {
    valueOf() {
      console.log("converted");
      return 1;
    }
  };
function expected() {
  console.log("case test");
  return 2;
}
function sum(value) {
  switch (value + 1) {
    case expected():
    console.log("sum matched");
  }
}
function folded(value) {
  var label = "Bar" + value / 4;
  switch (label) {
    case "Bar1":
    console.log("folded matched", value);
  }
}
function either(a, b) {
  var picked = a || b;
  switch (picked) {
    case 0:
    console.log("either zero");
  }
}
sum(loud);
sum(5);
folded(4);
folded(8);
either(0, 0);
either(0, 3);
function masked(value) {
  switch (value & 4) {
    case 0:
    console.log("masked zero", value);
  }
}
masked(1);
masked(4);
```

## prints {"mode":"minify"}: code

```
var loud={valueOf(){console.log("converted");return 1}};function expected(){console.log("case test");return 2}function sum(value){switch(value+1){case expected():console.log("sum matched")}}function folded(value){var label="Bar"+value/4;switch(label){case"Bar1":console.log("folded matched",value)}}function either(a,b){var picked=a||b;switch(picked){case 0:console.log("either zero")}}sum(loud);sum(5);folded(4);folded(8);either(0,0);either(0,3);function masked(value){switch(value&4){case 0:console.log("masked zero",value)}}masked(1);masked(4);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var loud={valueOf:()=>(console.log("converted"),1)};function expected(){return console.log("case test"),2}function sum(value){value+1===expected()&&console.log("sum matched")}function folded(value){"Bar"+value/4==="Bar1"&&console.log("folded matched",value)}function either(a,b){switch(a||b){case 0:console.log("either zero")}}sum(loud),sum(5),folded(4),folded(8),either(0,0),either(0,3);function masked(value){switch(value&4){case 0:console.log("masked zero",value)}}masked(1),masked(4);
```

## prints {"mode":"copy"}: code

```
var loud = {
	valueOf() {
		console.log("converted");
		return 1;
	}
};
function expected() {
	console.log("case test");
	return 2;
}
function sum(value) {
	switch (value + 1) {
		case expected():
			console.log("sum matched");
	}
}
function folded(value) {
	var label = "Bar" + value / 4;
	switch (label) {
		case "Bar1":
			console.log("folded matched", value);
	}
}
function either(a, b) {
	var picked = a || b;
	switch (picked) {
		case 0:
			console.log("either zero");
	}
}
sum(loud);
sum(5);
folded(4);
folded(8);
either(0, 0);
either(0, 3);
function masked(value) {
	switch (value & 4) {
		case 0:
			console.log("masked zero", value);
	}
}
masked(1);
masked(4);

```
