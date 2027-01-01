## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] [[32,33] ][33,34] ;[34,35] try[37,40] {[41,42] for[45,48] ([49,50] var[50,53] name[54,55] =[56,57] num[58,59] ;[59,60] name[61,62] </>/<=/>=[63,64] name[65,74] .[74,75] name[75,81] ;[81,82] name[83,84] ++/--[84,86] )[86,87] name[88,93] .[93,94] name[94,98] ([98,99] name[99,108] [[108,109] name[109,110] ][110,111] )[111,112] ;[112,113] }[115,116] catch[117,122] ([123,124] name[124,129] )[129,130] {[131,132] }[132,133] name[135,142] .[142,143] name[143,146] ([146,147] name[147,152] .[152,153] name[153,157] ([157,158] num[158,159] )[159,160] )[160,161] ;[161,162] }[163,164] function[165,173] name[174,177] ([177,178] ...[178,181] name[181,187] )[187,188] {[189,190] name[192,197] ([197,198] ...[198,201] name[201,207] )[207,208] ;[208,209] }[210,211] function[212,220] name[221,226] ([226,227] name[227,232] )[232,233] {[234,235] return[237,243] name[244,250] ([250,251] name[251,256] ([256,257] name[257,262] )[262,263] ,[263,264] num[265,266] )[266,267] ;[267,268] }[269,270] function[271,279] name[280,285] ([285,286] name[286,291] )[291,292] {[293,294] if[296,298] ([299,300] [[300,301] name[301,306] ,[306,307] name[308,311] ][311,312] )[312,313] return[314,320] name[321,326] ;[326,327] return[329,335] num[336,337] ;[337,338] }[339,340] function[341,349] name[350,356] ([356,357] name[357,360] )[360,361] {[362,363] name[365,371] ([371,372] name[372,375] )[375,376] ;[376,377] }[378,379] function[380,388] name[389,395] ([395,396] name[396,401] )[401,402] {[403,404] name[406,409] ([409,410] name[410,415] )[415,416] ;[416,417] }[418,419] name[420,425] ([425,426] num[426,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="module"
  body[0]: FunctionDeclaration[0,164]
    id: Identifier[9,14] name="print"
    body: BlockStatement[17,164]
      body[0]: VariableDeclaration[20,35] kind="var"
        declarations: VariableDeclarator[24,34]
          id: Identifier[24,29] name="parts"
          init: ArrayExpression[32,34]
      body[1]: TryStatement[37,133]
        block: BlockStatement[41,116]
          body: ForStatement[45,113]
            init: VariableDeclaration[50,59] kind="var"
              declarations: VariableDeclarator[54,59]
                id: Identifier[54,55] name="i"
                init: Literal[58,59] value=0 raw="0"
            test: BinaryExpression[61,81] operator="<"
              left: Identifier[61,62] name="i"
              right: MemberExpression[65,81]
                object: Identifier[65,74] name="arguments"
                property: Identifier[75,81] name="length"
            update: UpdateExpression[83,86] operator="++"
              argument: Identifier[83,84] name="i"
            body: ExpressionStatement[88,113]
              expression: CallExpression[88,112]
                callee: MemberExpression[88,98]
                  object: Identifier[88,93] name="parts"
                  property: Identifier[94,98] name="push"
                arguments: MemberExpression[99,111] computed
                  object: Identifier[99,108] name="arguments"
                  property: Identifier[109,110] name="i"
        handler: CatchClause[117,133]
          param: Identifier[124,129] name="error"
          body: BlockStatement[131,133]
      body[2]: ExpressionStatement[135,162]
        expression: CallExpression[135,161]
          callee: MemberExpression[135,146]
            object: Identifier[135,142] name="console"
            property: Identifier[143,146] name="log"
          arguments: CallExpression[147,160]
            callee: MemberExpression[147,157]
              object: Identifier[147,152] name="parts"
              property: Identifier[153,157] name="join"
            arguments: Literal[158,159] value=0 raw="0"
  body[1]: FunctionDeclaration[165,211]
    id: Identifier[174,177] name="log"
    params: RestElement[178,187]
      argument: Identifier[181,187] name="values"
    body: BlockStatement[189,211]
      body: ExpressionStatement[192,209]
        expression: CallExpression[192,208]
          callee: Identifier[192,197] name="print"
          arguments: SpreadElement[198,207]
            argument: Identifier[201,207] name="values"
  body[2]: FunctionDeclaration[212,270]
    id: Identifier[221,226] name="first"
    params: Identifier[227,232] name="value"
    body: BlockStatement[234,270]
      body: ReturnStatement[237,268]
        argument: CallExpression[244,267]
          callee: Identifier[244,250] name="second"
          arguments[0]: CallExpression[251,263]
            callee: Identifier[251,256] name="third"
            arguments: Identifier[257,262] name="value"
          arguments[1]: Literal[265,266] value=0 raw="0"
  body[3]: FunctionDeclaration[271,340]
    id: Identifier[280,285] name="third"
    params: Identifier[286,291] name="value"
    body: BlockStatement[293,340]
      body[0]: IfStatement[296,327]
        test: ArrayExpression[300,312]
          elements[0]: Identifier[301,306] name="value"
          elements[1]: Identifier[308,311] name="log"
        consequent: ReturnStatement[314,327]
          argument: Identifier[321,326] name="value"
      body[1]: ReturnStatement[329,338]
        argument: Literal[336,337] value=0 raw="0"
  body[4]: FunctionDeclaration[341,379]
    id: Identifier[350,356] name="second"
    params: Identifier[357,360] name="one"
    body: BlockStatement[362,379]
      body: ExpressionStatement[365,377]
        expression: CallExpression[365,376]
          callee: Identifier[365,371] name="fourth"
          arguments: Identifier[372,375] name="one"
  body[5]: FunctionDeclaration[380,419]
    id: Identifier[389,395] name="fourth"
    params: Identifier[396,401] name="value"
    body: BlockStatement[403,419]
      body: ExpressionStatement[406,417]
        expression: CallExpression[406,416]
          callee: Identifier[406,409] name="log"
          arguments: Identifier[410,415] name="value"
  body[6]: ExpressionStatement[420,429]
    expression: CallExpression[420,428]
      callee: Identifier[420,425] name="first"
      arguments: Literal[426,427] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function print() {
  var parts = [];
  try {
    for (var i = 0; i < arguments.length; i++) parts.push(arguments[i]);
  } catch (error) {}
  console.log(parts.join(0));
}
function log(...values) {
  print(...values);
}
function first(value) {
  return second(third(value), 0);
}
function third(value) {
  if ([value, log]) return value;
  return 0;
}
function second(one) {
  fourth(one);
}
function fourth(value) {
  log(value);
}
first(1);
```

## prints {"mode":"minify"}: code

```
function print(){var parts=[];try{for(var i=0;i<arguments.length;i++)parts.push(arguments[i])}catch(error){}console.log(parts.join(0))}function log(...values){print(...values)}function first(value){return second(third(value),0)}function third(value){if([value,log])return value;return 0}function second(one){fourth(one)}function fourth(value){log(value)}first(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"safari10":true,"module":true}: code

```
function r(...r){(function(){var n=[];try{for(var r=0;r<arguments.length;r++)n.push(arguments[r])}catch(t){}console.log(n.join(0))})(...r)}function e(n){(function(n){r(n)})(n)}(function(n){return e(n)})(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
function n(...n){!function(){var n=[];try{for(var r=0;r<arguments.length;r++)n.push(arguments[r])}catch(n){}console.log(n.join(0))}(...n)}n(1);
```

## prints {"mode":"copy"}: code

```
function print() {
	var parts = [];
	try {
		for (var i = 0; i < arguments.length; i++) parts.push(arguments[i]);
	} catch (error) {}
	console.log(parts.join(0));
}
function log(...values) {
	print(...values);
}
function first(value) {
	return second(third(value), 0);
}
function third(value) {
	if ([value, log]) return value;
	return 0;
}
function second(one) {
	fourth(one);
}
function fourth(value) {
	log(value);
}
first(1);

```
