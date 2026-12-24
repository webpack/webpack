## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,24] )[24,25] {[26,27] var[29,32] name[33,37] ;[37,38] name[40,44] =[45,46] name[47,52] ?[53,54] num[55,56] :[57,58] num[59,60] ;[60,61] if[63,65] ([66,67] ([67,68] num[68,69] ,[69,70] name[71,75] )[75,76] )[76,77] return[78,84] string[85,90|86,89]="yes" ;[90,91] else[93,97] return[98,104] string[105,109|106,108]="no" ;[109,110] }[111,112] function[113,121] name[122,128] ([128,129] name[129,134] ,[134,135] name[136,141] )[141,142] {[143,144] var[146,149] name[150,156] ;[156,157] if[159,161] ([162,163] ([163,164] name[164,171] ([171,172] )[172,173] ,[173,174] name[175,179] ([179,180] name[180,185] ,[185,186] name[187,192] )[192,193] )[193,194] )[194,195] name[196,202] =[203,204] string[205,210|206,209]="yes" ;[210,211] else[213,217] name[218,224] =[225,226] string[227,231|228,230]="no" ;[231,232] return[234,240] name[241,247] ;[247,248] function[250,258] name[259,266] ([266,267] )[267,268] {[269,270] }[270,271] function[273,281] name[282,286] ([286,287] name[287,292] ,[292,293] name[294,300] )[300,301] {[302,303] return[306,312] name[313,318] ?[319,320] name[321,327] :[328,329] num[330,331] ;[331,332] }[334,335] }[336,337] function[338,346] name[347,351] ([351,352] name[352,357] )[357,358] {[359,360] var[362,365] name[366,369] =[370,371] [[372,373] ][373,374] ;[374,375] var[377,380] name[381,385] =[386,387] name[388,393] ?[394,395] num[396,397] :[398,399] num[400,401] ;[401,402] if[404,406] ([407,408] ([408,409] void[409,413] num[414,415] ,[415,416] name[417,421] )[421,422] )[422,423] name[424,427] .[427,428] name[428,432] ([432,433] string[433,439|434,438]="kept" )[439,440] ;[440,441] else[443,447] name[448,451] .[451,452] name[452,456] ([456,457] name[457,462] )[462,463] ;[463,464] return[466,472] name[473,476] .[476,477] name[477,481] ([481,482] )[482,483] ;[483,484] }[485,486] name[487,494] .[494,495] name[495,498] ([498,499] name[501,510] ([510,511] num[511,512] )[512,513] ,[513,514] name[516,525] ([525,526] num[526,527] )[527,528] ,[528,529] name[531,537] ([537,538] num[538,539] ,[539,540] num[541,542] )[542,543] ,[543,544] name[546,552] ([552,553] num[553,554] ,[554,555] num[556,557] )[557,558] ,[558,559] name[561,567] ([567,568] num[568,569] ,[569,570] num[571,572] )[572,573] ,[573,574] name[576,580] ([580,581] num[581,582] )[582,583] ,[583,584] name[586,590] ([590,591] num[591,592] )[592,593] )[594,595] ;[595,596] end=597
```

## parses: tree

```
Program[0,597] sourceType="module"
  body[0]: FunctionDeclaration[0,112]
    id: Identifier[9,18] name="collapsed"
    params: Identifier[19,24] name="value"
    body: BlockStatement[26,112]
      body[0]: VariableDeclaration[29,38] kind="var"
        declarations: VariableDeclarator[33,37]
          id: Identifier[33,37] name="held"
      body[1]: ExpressionStatement[40,61]
        expression: AssignmentExpression[40,60] operator="="
          left: Identifier[40,44] name="held"
          right: ConditionalExpression[47,60]
            test: Identifier[47,52] name="value"
            consequent: Literal[55,56] value=0 raw="0"
            alternate: Literal[59,60] value=2 raw="2"
      body[2]: IfStatement[63,110]
        test: SequenceExpression[68,75]
          expressions[0]: Literal[68,69] value=1 raw="1"
          expressions[1]: Identifier[71,75] name="held"
        consequent: ReturnStatement[78,91]
          argument: Literal[85,90] value="yes" raw="\"yes\""
        alternate: ReturnStatement[98,110]
          argument: Literal[105,109] value="no" raw="\"no\""
  body[1]: FunctionDeclaration[113,337]
    id: Identifier[122,128] name="called"
    params[0]: Identifier[129,134] name="value"
    params[1]: Identifier[136,141] name="other"
    body: BlockStatement[143,337]
      body[0]: VariableDeclaration[146,157] kind="var"
        declarations: VariableDeclarator[150,156]
          id: Identifier[150,156] name="result"
      body[1]: IfStatement[159,232]
        test: SequenceExpression[164,193]
          expressions[0]: CallExpression[164,173]
            callee: Identifier[164,171] name="nothing"
          expressions[1]: CallExpression[175,193]
            callee: Identifier[175,179] name="pick"
            arguments[0]: Identifier[180,185] name="value"
            arguments[1]: Identifier[187,192] name="other"
        consequent: ExpressionStatement[196,211]
          expression: AssignmentExpression[196,210] operator="="
            left: Identifier[196,202] name="result"
            right: Literal[205,210] value="yes" raw="\"yes\""
        alternate: ExpressionStatement[218,232]
          expression: AssignmentExpression[218,231] operator="="
            left: Identifier[218,224] name="result"
            right: Literal[227,231] value="no" raw="\"no\""
      body[2]: ReturnStatement[234,248]
        argument: Identifier[241,247] name="result"
      body[3]: FunctionDeclaration[250,271]
        id: Identifier[259,266] name="nothing"
        body: BlockStatement[269,271]
      body[4]: FunctionDeclaration[273,335]
        id: Identifier[282,286] name="pick"
        params[0]: Identifier[287,292] name="first"
        params[1]: Identifier[294,300] name="second"
        body: BlockStatement[302,335]
          body: ReturnStatement[306,332]
            argument: ConditionalExpression[313,331]
              test: Identifier[313,318] name="first"
              consequent: Identifier[321,327] name="second"
              alternate: Literal[330,331] value=1 raw="1"
  body[2]: FunctionDeclaration[338,486]
    id: Identifier[347,351] name="kept"
    params: Identifier[352,357] name="value"
    body: BlockStatement[359,486]
      body[0]: VariableDeclaration[362,375] kind="var"
        declarations: VariableDeclarator[366,374]
          id: Identifier[366,369] name="log"
          init: ArrayExpression[372,374]
      body[1]: VariableDeclaration[377,402] kind="var"
        declarations: VariableDeclarator[381,401]
          id: Identifier[381,385] name="held"
          init: ConditionalExpression[388,401]
            test: Identifier[388,393] name="value"
            consequent: Literal[396,397] value=0 raw="0"
            alternate: Literal[400,401] value=1 raw="1"
      body[2]: IfStatement[404,464]
        test: SequenceExpression[409,421]
          expressions[0]: UnaryExpression[409,415] prefix operator="void"
            argument: Literal[414,415] value=0 raw="0"
          expressions[1]: Identifier[417,421] name="held"
        consequent: ExpressionStatement[424,441]
          expression: CallExpression[424,440]
            callee: MemberExpression[424,432]
              object: Identifier[424,427] name="log"
              property: Identifier[428,432] name="push"
            arguments: Literal[433,439] value="kept" raw="\"kept\""
        alternate: ExpressionStatement[448,464]
          expression: CallExpression[448,463]
            callee: MemberExpression[448,456]
              object: Identifier[448,451] name="log"
              property: Identifier[452,456] name="push"
            arguments: Identifier[457,462] name="value"
      body[3]: ReturnStatement[466,484]
        argument: CallExpression[473,483]
          callee: MemberExpression[473,481]
            object: Identifier[473,476] name="log"
            property: Identifier[477,481] name="join"
  body[3]: ExpressionStatement[487,596]
    expression: CallExpression[487,595]
      callee: MemberExpression[487,498]
        object: Identifier[487,494] name="console"
        property: Identifier[495,498] name="log"
      arguments[0]: CallExpression[501,513]
        callee: Identifier[501,510] name="collapsed"
        arguments: Literal[511,512] value=1 raw="1"
      arguments[1]: CallExpression[516,528]
        callee: Identifier[516,525] name="collapsed"
        arguments: Literal[526,527] value=0 raw="0"
      arguments[2]: CallExpression[531,543]
        callee: Identifier[531,537] name="called"
        arguments[0]: Literal[538,539] value=1 raw="1"
        arguments[1]: Literal[541,542] value=0 raw="0"
      arguments[3]: CallExpression[546,558]
        callee: Identifier[546,552] name="called"
        arguments[0]: Literal[553,554] value=1 raw="1"
        arguments[1]: Literal[556,557] value=1 raw="1"
      arguments[4]: CallExpression[561,573]
        callee: Identifier[561,567] name="called"
        arguments[0]: Literal[568,569] value=0 raw="0"
        arguments[1]: Literal[571,572] value=0 raw="0"
      arguments[5]: CallExpression[576,583]
        callee: Identifier[576,580] name="kept"
        arguments: Literal[581,582] value=1 raw="1"
      arguments[6]: CallExpression[586,593]
        callee: Identifier[586,590] name="kept"
        arguments: Literal[591,592] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function collapsed(value) {
  var held;
  held = value ? 0 : 2;
  if (1, held) return "yes"; else return "no";
}
function called(value, other) {
  var result;
  if (nothing(), pick(value, other)) result = "yes"; else result = "no";
  return result;
  function nothing() {}
  function pick(first, second) {
    return first ? second : 1;
  }
}
function kept(value) {
  var log = [];
  var held = value ? 0 : 1;
  if (void 0, held) log.push("kept"); else log.push(value);
  return log.join();
}
console.log(
  collapsed(1),
  collapsed(0),
  called(1, 0),
  called(1, 1),
  called(0, 0),
  kept(1),
  kept(0)
);
```

## prints {"mode":"minify"}: code

```
function collapsed(value){var held;held=value?0:2;if(1,held)return"yes";else return"no"}function called(value,other){var result;if(nothing(),pick(value,other))result="yes";else result="no";return result;function nothing(){}function pick(first,second){return first?second:1}}function kept(value){var log=[];var held=value?0:1;if(void 0,held)log.push("kept");else log.push(value);return log.join()}console.log(collapsed(1),collapsed(0),called(1,0),called(1,1),called(0,0),kept(1),kept(0));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function collapsed(e){return(1,e?0:2)?"yes":"no"}function called(e,l){return(void 0,e?l:1)?"yes":"no"}function kept(e){var l=[];return(+!e)?l.push("kept"):l.push(e),l.join()}console.log(collapsed(1),collapsed(0),called(1,0),called(1,1),called(0,0),kept(1),kept(0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function collapsed(value){return(1,value?0:2)?"yes":"no"}function called(value,other){return(void 0,value?other:1)?"yes":"no"}function kept(value){var log=[];return(+!value)?log.push("kept"):log.push(value),log.join()}console.log(collapsed(1),collapsed(0),called(1,0),called(1,1),called(0,0),kept(1),kept(0));
```

## prints {"mode":"copy"}: code

```
function collapsed(value) {
	var held;
	held = value ? 0 : 2;
	if ((1, held)) return "yes";
	else return "no";
}
function called(value, other) {
	var result;
	if ((nothing(), pick(value, other))) result = "yes";
	else result = "no";
	return result;
	function nothing() {}
	function pick(first, second) {
		return first ? second : 1;
	}
}
function kept(value) {
	var log = [];
	var held = value ? 0 : 1;
	if ((void 0, held)) log.push("kept");
	else log.push(value);
	return log.join();
}
console.log(
	collapsed(1),
	collapsed(0),
	called(1, 0),
	called(1, 1),
	called(0, 0),
	kept(1),
	kept(0)
);

```
