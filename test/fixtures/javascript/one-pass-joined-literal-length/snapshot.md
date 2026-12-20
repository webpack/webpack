## tokenizes: tokens

```
comment[0,70|2,70|0,2]// function[71,79] name[80,86] ([86,87] )[87,88] {[89,90] var[92,95] name[96,97] =[98,99] {[100,101] }[101,102] ;[102,103] if[105,107] ([108,109] ([109,110] name[110,111] .[111,112] name[112,113] =[114,115] string[116,122|117,121]="PASS" )[122,123] )[123,124] return[125,131] name[132,133] .[133,134] name[134,135] ;[135,136] }[137,138] name[139,146] .[146,147] name[147,150] ([150,151] name[151,157] ([157,158] )[158,159] )[159,160] ;[160,161] function[162,170] name[171,177] ([177,178] )[178,179] {[180,181] var[183,186] name[187,188] =[189,190] {[191,192] }[192,193] ;[193,194] name[196,197] .[197,198] name[198,199] =[200,201] string[202,208|203,207]="PASS" ;[208,209] return[211,217] name[218,219] .[219,220] name[220,221] +/-[222,223] name[224,225] .[225,226] name[226,227] ;[227,228] }[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,249] ([249,250] )[250,251] )[251,252] ;[252,253] function[254,262] name[263,267] ([267,268] name[268,269] )[269,270] {[271,272] var[274,277] name[278,279] =[280,281] {[282,283] }[283,284] ;[284,285] name[287,288] .[288,289] name[289,290] =[291,292] string[293,305|294,304]="long value" ;[305,306] name[308,309] .[309,310] name[310,311] =[312,313] num[314,315] ;[315,316] return[318,324] [[325,326] name[326,327] .[327,328] name[328,329] ,[329,330] name[331,332] .[332,333] name[333,334] ,[334,335] name[336,337] .[337,338] name[338,339] ,[339,340] name[341,342] .[342,343] name[343,344] ,[344,345] name[346,347] .[347,348] name[348,349] ,[349,350] name[351,352] ][352,353] ;[353,354] }[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,373] ([373,374] num[374,375] )[375,376] )[376,377] ;[377,378] function[379,387] name[388,395] ([395,396] )[396,397] {[398,399] var[401,404] name[405,406] =[407,408] {[409,410] }[410,411] ;[411,412] name[414,415] .[415,416] name[416,417] =[418,419] string[420,426|421,425]="PASS" ;[426,427] name[429,430] .[430,431] name[431,432] _=[433,435] string[436,439|437,438]="!" ;[439,440] return[442,448] name[449,450] .[450,451] name[451,452] +/-[453,454] name[455,456] .[456,457] name[457,458] ;[458,459] }[460,461] name[462,469] .[469,470] name[470,473] ([473,474] name[474,481] ([481,482] )[482,483] )[483,484] ;[484,485] end=486
```

## parses: tree

```
Program[0,486] sourceType="module"
  body[0]: FunctionDeclaration[71,138]
    id: Identifier[80,86] name="tested"
    body: BlockStatement[89,138]
      body[0]: VariableDeclaration[92,103] kind="var"
        declarations: VariableDeclarator[96,102]
          id: Identifier[96,97] name="o"
          init: ObjectExpression[100,102]
      body[1]: IfStatement[105,136]
        test: AssignmentExpression[110,122] operator="="
          left: MemberExpression[110,113]
            object: Identifier[110,111] name="o"
            property: Identifier[112,113] name="a"
          right: Literal[116,122] value="PASS" raw="\"PASS\""
        consequent: ReturnStatement[125,136]
          argument: MemberExpression[132,135]
            object: Identifier[132,133] name="o"
            property: Identifier[134,135] name="a"
  body[1]: ExpressionStatement[139,161]
    expression: CallExpression[139,160]
      callee: MemberExpression[139,150]
        object: Identifier[139,146] name="console"
        property: Identifier[147,150] name="log"
      arguments: CallExpression[151,159]
        callee: Identifier[151,157] name="tested"
  body[2]: FunctionDeclaration[162,230]
    id: Identifier[171,177] name="summed"
    body: BlockStatement[180,230]
      body[0]: VariableDeclaration[183,194] kind="var"
        declarations: VariableDeclarator[187,193]
          id: Identifier[187,188] name="o"
          init: ObjectExpression[191,193]
      body[1]: ExpressionStatement[196,209]
        expression: AssignmentExpression[196,208] operator="="
          left: MemberExpression[196,199]
            object: Identifier[196,197] name="o"
            property: Identifier[198,199] name="a"
          right: Literal[202,208] value="PASS" raw="\"PASS\""
      body[2]: ReturnStatement[211,228]
        argument: BinaryExpression[218,227] operator="+"
          left: MemberExpression[218,221]
            object: Identifier[218,219] name="o"
            property: Identifier[220,221] name="a"
          right: MemberExpression[224,227]
            object: Identifier[224,225] name="o"
            property: Identifier[226,227] name="a"
  body[3]: ExpressionStatement[231,253]
    expression: CallExpression[231,252]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments: CallExpression[243,251]
        callee: Identifier[243,249] name="summed"
  body[4]: FunctionDeclaration[254,356]
    id: Identifier[263,267] name="kept"
    params: Identifier[268,269] name="x"
    body: BlockStatement[271,356]
      body[0]: VariableDeclaration[274,285] kind="var"
        declarations: VariableDeclarator[278,284]
          id: Identifier[278,279] name="o"
          init: ObjectExpression[282,284]
      body[1]: ExpressionStatement[287,306]
        expression: AssignmentExpression[287,305] operator="="
          left: MemberExpression[287,290]
            object: Identifier[287,288] name="o"
            property: Identifier[289,290] name="a"
          right: Literal[293,305] value="long value" raw="\"long value\""
      body[2]: ExpressionStatement[308,316]
        expression: AssignmentExpression[308,315] operator="="
          left: MemberExpression[308,311]
            object: Identifier[308,309] name="o"
            property: Identifier[310,311] name="b"
          right: Literal[314,315] value=2 raw="2"
      body[3]: ReturnStatement[318,354]
        argument: ArrayExpression[325,353]
          elements[0]: MemberExpression[326,329]
            object: Identifier[326,327] name="o"
            property: Identifier[328,329] name="a"
          elements[1]: MemberExpression[331,334]
            object: Identifier[331,332] name="o"
            property: Identifier[333,334] name="a"
          elements[2]: MemberExpression[336,339]
            object: Identifier[336,337] name="o"
            property: Identifier[338,339] name="a"
          elements[3]: MemberExpression[341,344]
            object: Identifier[341,342] name="o"
            property: Identifier[343,344] name="a"
          elements[4]: MemberExpression[346,349]
            object: Identifier[346,347] name="o"
            property: Identifier[348,349] name="b"
          elements[5]: Identifier[351,352] name="x"
  body[5]: ExpressionStatement[357,378]
    expression: CallExpression[357,377]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments: CallExpression[369,376]
        callee: Identifier[369,373] name="kept"
        arguments: Literal[374,375] value=1 raw="1"
  body[6]: FunctionDeclaration[379,461]
    id: Identifier[388,395] name="written"
    body: BlockStatement[398,461]
      body[0]: VariableDeclaration[401,412] kind="var"
        declarations: VariableDeclarator[405,411]
          id: Identifier[405,406] name="o"
          init: ObjectExpression[409,411]
      body[1]: ExpressionStatement[414,427]
        expression: AssignmentExpression[414,426] operator="="
          left: MemberExpression[414,417]
            object: Identifier[414,415] name="o"
            property: Identifier[416,417] name="a"
          right: Literal[420,426] value="PASS" raw="\"PASS\""
      body[2]: ExpressionStatement[429,440]
        expression: AssignmentExpression[429,439] operator="+="
          left: MemberExpression[429,432]
            object: Identifier[429,430] name="o"
            property: Identifier[431,432] name="a"
          right: Literal[436,439] value="!" raw="\"!\""
      body[3]: ReturnStatement[442,459]
        argument: BinaryExpression[449,458] operator="+"
          left: MemberExpression[449,452]
            object: Identifier[449,450] name="o"
            property: Identifier[451,452] name="a"
          right: MemberExpression[455,458]
            object: Identifier[455,456] name="o"
            property: Identifier[457,458] name="a"
  body[7]: ExpressionStatement[462,485]
    expression: CallExpression[462,484]
      callee: MemberExpression[462,473]
        object: Identifier[462,469] name="console"
        property: Identifier[470,473] name="log"
      arguments: CallExpression[474,483]
        callee: Identifier[474,481] name="written"
```

## prints {"mode":"beautify"}: code

```
function tested() {
  var o = {};
  if (o.a = "PASS") return o.a;
}
console.log(tested());
function summed() {
  var o = {};
  o.a = "PASS";
  return o.a + o.a;
}
console.log(summed());
function kept(x) {
  var o = {};
  o.a = "long value";
  o.b = 2;
  return [o.a, o.a, o.a, o.a, o.b, x];
}
console.log(kept(1));
function written() {
  var o = {};
  o.a = "PASS";
  o.a += "!";
  return o.a + o.a;
}
console.log(written());
```

## prints {"mode":"minify"}: code

```
function tested(){var o={};if(o.a="PASS")return o.a}console.log(tested());function summed(){var o={};o.a="PASS";return o.a+o.a}console.log(summed());function kept(x){var o={};o.a="long value";o.b=2;return[o.a,o.a,o.a,o.a,o.b,x]}console.log(kept(1));function written(){var o={};o.a="PASS";o.a+="!";return o.a+o.a}console.log(written());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){var o={};if(o.a="PASS")return o.a}()),console.log("PASSPASS"),console.log(function(){var o={a:"long value",b:2};return[o.a,o.a,o.a,o.a,2,1]}()),console.log(function(){var o={a:"PASS"};return o.a+="!",o.a+o.a}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function tested(){var o={};if(o.a="PASS")return o.a}console.log(tested());function summed(){return"PASSPASS"}console.log(summed());function kept(x){var o={a:"long value",b:2};return[o.a,o.a,o.a,o.a,2,x]}console.log(kept(1));function written(){var o={a:"PASS"};return o.a+="!",o.a+o.a}console.log(written());
```

## prints {"mode":"copy"}: code

```
// A literal joined from assignments after it counts their length too.
function tested() {
	var o = {};
	if ((o.a = "PASS")) return o.a;
}
console.log(tested());
function summed() {
	var o = {};
	o.a = "PASS";
	return o.a + o.a;
}
console.log(summed());
function kept(x) {
	var o = {};
	o.a = "long value";
	o.b = 2;
	return [o.a, o.a, o.a, o.a, o.b, x];
}
console.log(kept(1));
function written() {
	var o = {};
	o.a = "PASS";
	o.a += "!";
	return o.a + o.a;
}
console.log(written());

```
