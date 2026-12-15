## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] return[44,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,75] ([75,76] )[76,77] {[78,79] var[81,84] name[85,90] =[91,92] ([93,94] name[94,97] ([97,98] string[98,105|99,104]="first" )[105,106] ,[106,107] void[108,112] name[113,116] ([116,117] string[117,125|118,124]="second" )[125,126] )[126,127] ;[127,128] name[130,135] &&[136,138] name[139,144] [[144,145] num[145,146] ][146,147] ;[147,148] if[150,152] ([153,154] name[154,159] )[159,160] name[161,164] ([164,165] string[165,172|166,171]="never" )[172,173] ;[173,174] }[175,176] function[177,185] name[186,190] ([190,191] )[191,192] {[193,194] var[196,199] name[200,205] =[206,207] ([208,209] name[209,212] ([212,213] string[213,219|214,218]="zero" )[219,220] ,[220,221] num[222,223] )[223,224] ;[224,225] return[227,233] name[234,239] ?[240,241] string[242,247|243,246]="set" :[248,249] string[250,257|251,256]="unset" ;[257,258] }[259,260] function[261,269] name[270,277] ([277,278] name[278,282] )[282,283] {[284,285] var[287,290] name[291,296] =[297,298] void[299,303] num[304,305] ;[305,306] if[308,310] ([311,312] name[312,316] )[316,317] name[318,323] =[324,325] string[326,335|327,334]="written" ;[335,336] name[338,343] &&[344,346] name[347,350] ([350,351] name[351,356] )[356,357] ;[357,358] }[359,360] function[361,369] name[370,380] ([380,381] )[381,382] {[383,384] var[386,389] name[390,395] =[396,397] void[398,402] num[403,404] ;[404,405] var[407,410] name[411,416] =[417,418] name[419,422] ([422,423] string[423,430|424,429]="again" )[430,431] ;[431,432] name[434,439] &&[440,442] name[443,446] ([446,447] string[447,453|448,452]="read" )[453,454] ;[454,455] }[456,457] function[458,466] name[467,473] ([473,474] )[474,475] {[476,477] var[479,482] name[483,486] =[487,488] ([489,490] name[490,493] ([493,494] string[494,502|495,501]="truthy" )[502,503] ,[503,504] num[505,506] )[506,507] ;[507,508] name[510,513] &&[514,516] name[517,520] ([520,521] string[521,527|522,526]="kept" )[527,528] ;[528,529] }[530,531] name[532,538] ([538,539] )[539,540] ;[540,541] name[542,549] .[549,550] name[550,553] ([553,554] name[554,558] ([558,559] )[559,560] )[560,561] ;[561,562] name[563,570] ([570,571] true[571,575] )[575,576] ;[576,577] name[578,588] ([588,589] )[589,590] ;[590,591] name[592,598] ([598,599] )[599,600] ;[600,601] end=602
```

## parses: tree

```
Program[0,602] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,12] name="log"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,59]
      body[0]: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
      body[1]: ReturnStatement[44,57]
        argument: Identifier[51,56] name="value"
  body[1]: FunctionDeclaration[60,176]
    id: Identifier[69,75] name="voided"
    body: BlockStatement[78,176]
      body[0]: VariableDeclaration[81,128] kind="var"
        declarations: VariableDeclarator[85,127]
          id: Identifier[85,90] name="empty"
          init: SequenceExpression[94,126]
            expressions[0]: CallExpression[94,106]
              callee: Identifier[94,97] name="log"
              arguments: Literal[98,105] value="first" raw="\"first\""
            expressions[1]: UnaryExpression[108,126] prefix operator="void"
              argument: CallExpression[113,126]
                callee: Identifier[113,116] name="log"
                arguments: Literal[117,125] value="second" raw="\"second\""
      body[1]: ExpressionStatement[130,148]
        expression: LogicalExpression[130,147] operator="&&"
          left: Identifier[130,135] name="empty"
          right: MemberExpression[139,147] computed
            object: Identifier[139,144] name="empty"
            property: Literal[145,146] value=0 raw="0"
      body[2]: IfStatement[150,174]
        test: Identifier[154,159] name="empty"
        consequent: ExpressionStatement[161,174]
          expression: CallExpression[161,173]
            callee: Identifier[161,164] name="log"
            arguments: Literal[165,172] value="never" raw="\"never\""
  body[2]: FunctionDeclaration[177,260]
    id: Identifier[186,190] name="zero"
    body: BlockStatement[193,260]
      body[0]: VariableDeclaration[196,225] kind="var"
        declarations: VariableDeclarator[200,224]
          id: Identifier[200,205] name="count"
          init: SequenceExpression[209,223]
            expressions[0]: CallExpression[209,220]
              callee: Identifier[209,212] name="log"
              arguments: Literal[213,219] value="zero" raw="\"zero\""
            expressions[1]: Literal[222,223] value=0 raw="0"
      body[1]: ReturnStatement[227,258]
        argument: ConditionalExpression[234,257]
          test: Identifier[234,239] name="count"
          consequent: Literal[242,247] value="set" raw="\"set\""
          alternate: Literal[250,257] value="unset" raw="\"unset\""
  body[3]: FunctionDeclaration[261,360]
    id: Identifier[270,277] name="written"
    params: Identifier[278,282] name="flag"
    body: BlockStatement[284,360]
      body[0]: VariableDeclaration[287,306] kind="var"
        declarations: VariableDeclarator[291,305]
          id: Identifier[291,296] name="value"
          init: UnaryExpression[299,305] prefix operator="void"
            argument: Literal[304,305] value=0 raw="0"
      body[1]: IfStatement[308,336]
        test: Identifier[312,316] name="flag"
        consequent: ExpressionStatement[318,336]
          expression: AssignmentExpression[318,335] operator="="
            left: Identifier[318,323] name="value"
            right: Literal[326,335] value="written" raw="\"written\""
      body[2]: ExpressionStatement[338,358]
        expression: LogicalExpression[338,357] operator="&&"
          left: Identifier[338,343] name="value"
          right: CallExpression[347,357]
            callee: Identifier[347,350] name="log"
            arguments: Identifier[351,356] name="value"
  body[4]: FunctionDeclaration[361,457]
    id: Identifier[370,380] name="redeclared"
    body: BlockStatement[383,457]
      body[0]: VariableDeclaration[386,405] kind="var"
        declarations: VariableDeclarator[390,404]
          id: Identifier[390,395] name="twice"
          init: UnaryExpression[398,404] prefix operator="void"
            argument: Literal[403,404] value=0 raw="0"
      body[1]: VariableDeclaration[407,432] kind="var"
        declarations: VariableDeclarator[411,431]
          id: Identifier[411,416] name="twice"
          init: CallExpression[419,431]
            callee: Identifier[419,422] name="log"
            arguments: Literal[423,430] value="again" raw="\"again\""
      body[2]: ExpressionStatement[434,455]
        expression: LogicalExpression[434,454] operator="&&"
          left: Identifier[434,439] name="twice"
          right: CallExpression[443,454]
            callee: Identifier[443,446] name="log"
            arguments: Literal[447,453] value="read" raw="\"read\""
  body[5]: FunctionDeclaration[458,531]
    id: Identifier[467,473] name="truthy"
    body: BlockStatement[476,531]
      body[0]: VariableDeclaration[479,508] kind="var"
        declarations: VariableDeclarator[483,507]
          id: Identifier[483,486] name="set"
          init: SequenceExpression[490,506]
            expressions[0]: CallExpression[490,503]
              callee: Identifier[490,493] name="log"
              arguments: Literal[494,502] value="truthy" raw="\"truthy\""
            expressions[1]: Literal[505,506] value=1 raw="1"
      body[1]: ExpressionStatement[510,529]
        expression: LogicalExpression[510,528] operator="&&"
          left: Identifier[510,513] name="set"
          right: CallExpression[517,528]
            callee: Identifier[517,520] name="log"
            arguments: Literal[521,527] value="kept" raw="\"kept\""
  body[6]: ExpressionStatement[532,541]
    expression: CallExpression[532,540]
      callee: Identifier[532,538] name="voided"
  body[7]: ExpressionStatement[542,562]
    expression: CallExpression[542,561]
      callee: MemberExpression[542,553]
        object: Identifier[542,549] name="console"
        property: Identifier[550,553] name="log"
      arguments: CallExpression[554,560]
        callee: Identifier[554,558] name="zero"
  body[8]: ExpressionStatement[563,577]
    expression: CallExpression[563,576]
      callee: Identifier[563,570] name="written"
      arguments: Literal[571,575] value=true raw="true"
  body[9]: ExpressionStatement[578,591]
    expression: CallExpression[578,590]
      callee: Identifier[578,588] name="redeclared"
  body[10]: ExpressionStatement[592,601]
    expression: CallExpression[592,600]
      callee: Identifier[592,598] name="truthy"
```

## prints {"mode":"beautify"}: code

```
function log(value) {
  console.log(value);
  return value;
}
function voided() {
  var empty = (log("first"), void log("second"));
  empty && empty[0];
  if (empty) log("never");
}
function zero() {
  var count = (log("zero"), 0);
  return count ? "set" : "unset";
}
function written(flag) {
  var value = void 0;
  if (flag) value = "written";
  value && log(value);
}
function redeclared() {
  var twice = void 0;
  var twice = log("again");
  twice && log("read");
}
function truthy() {
  var set = (log("truthy"), 1);
  set && log("kept");
}
voided();
console.log(zero());
written(true);
redeclared();
truthy();
```

## prints {"mode":"minify"}: code

```
function log(value){console.log(value);return value}function voided(){var empty=(log("first"),void log("second"));empty&&empty[0];if(empty)log("never")}function zero(){var count=(log("zero"),0);return count?"set":"unset"}function written(flag){var value=void 0;if(flag)value="written";value&&log(value)}function redeclared(){var twice=void 0;var twice=log("again");twice&&log("read")}function truthy(){var set=(log("truthy"),1);set&&log("kept")}voided();console.log(zero());written(true);redeclared();truthy();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function log(value){return console.log(value),value}function voided(){log("first"),log("second")}function zero(){return(log("zero"),0)?"set":"unset"}function written(flag){var value=void 0;if(flag)value="written";value&&log(value)}function redeclared(){log("again")&&log("read")}function truthy(){(log("truthy"),1)&&log("kept")}voided(),console.log(zero()),written(!0),redeclared(),truthy();
```

## prints {"mode":"copy"}: code

```
function log(value) {
	console.log(value);
	return value;
}
function voided() {
	var empty = (log("first"), void log("second"));
	empty && empty[0];
	if (empty) log("never");
}
function zero() {
	var count = (log("zero"), 0);
	return count ? "set" : "unset";
}
function written(flag) {
	var value = void 0;
	if (flag) value = "written";
	value && log(value);
}
function redeclared() {
	var twice = void 0;
	var twice = log("again");
	twice && log("read");
}
function truthy() {
	var set = (log("truthy"), 1);
	set && log("kept");
}
voided();
console.log(zero());
written(true);
redeclared();
truthy();

```
