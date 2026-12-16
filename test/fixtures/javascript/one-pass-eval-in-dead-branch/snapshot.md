## tokenizes: tokens

```
comment[0,68|2,68|0,2]// comment[69,109|71,109|69,71]// function[110,118] name[119,124] ([124,125] )[125,126] {[127,128] function[130,138] name[139,144] ([144,145] )[145,146] {[147,148] if[151,153] ([154,155] false[155,160] )[160,161] name[162,166] ([166,167] string[167,175|168,174]="unused" )[175,176] ;[176,177] }[179,180] name[182,187] ([187,188] )[188,189] ;[189,190] var[192,195] name[196,202] =[203,204] num[205,206] ;[206,207] return[209,215] string[216,223|217,222]="outer" ;[223,224] }[225,226] function[227,235] name[236,242] ([242,243] name[243,248] )[248,249] {[250,251] while[253,258] ([259,260] num[260,261] )[261,262] name[263,267] ([267,268] string[268,275|269,274]="value" )[275,276] ;[276,277] var[279,282] name[283,290] =[291,292] name[293,298] *[299,300] num[301,302] ;[302,303] return[305,311] name[312,319] ;[319,320] }[321,322] comment[323,358|325,358|323,325]// function[359,367] name[368,372] ([372,373] name[373,377] )[377,378] {[379,380] var[382,385] name[386,390] =[391,392] string[393,399|394,398]="kept" ;[399,400] if[402,404] ([405,406] name[406,410] )[410,411] return[412,418] name[419,423] ([423,424] string[424,430|425,429]="kept" )[430,431] ;[431,432] return[434,440] name[441,445] ;[445,446] }[447,448] name[449,456] .[456,457] name[457,460] ([460,461] name[461,466] ([466,467] )[467,468] ,[468,469] name[470,476] ([476,477] num[477,478] )[478,479] ,[479,480] name[481,485] ([485,486] true[486,490] )[490,491] ,[491,492] name[493,497] ([497,498] false[498,503] )[503,504] )[504,505] ;[505,506] end=507
```

## parses: tree

```
Program[0,507] sourceType="module"
  body[0]: FunctionDeclaration[110,226]
    id: Identifier[119,124] name="outer"
    body: BlockStatement[127,226]
      body[0]: FunctionDeclaration[130,180]
        id: Identifier[139,144] name="inner"
        body: BlockStatement[147,180]
          body: IfStatement[151,177]
            test: Literal[155,160] value=false raw="false"
            consequent: ExpressionStatement[162,177]
              expression: CallExpression[162,176]
                callee: Identifier[162,166] name="eval"
                arguments: Literal[167,175] value="unused" raw="\"unused\""
      body[1]: ExpressionStatement[182,190]
        expression: CallExpression[182,189]
          callee: Identifier[182,187] name="inner"
      body[2]: VariableDeclaration[192,207] kind="var"
        declarations: VariableDeclarator[196,206]
          id: Identifier[196,202] name="unused"
          init: Literal[205,206] value=1 raw="1"
      body[3]: ReturnStatement[209,224]
        argument: Literal[216,223] value="outer" raw="\"outer\""
  body[1]: FunctionDeclaration[227,322]
    id: Identifier[236,242] name="looped"
    params: Identifier[243,248] name="value"
    body: BlockStatement[250,322]
      body[0]: WhileStatement[253,277]
        test: Literal[260,261] value=0 raw="0"
        body: ExpressionStatement[263,277]
          expression: CallExpression[263,276]
            callee: Identifier[263,267] name="eval"
            arguments: Literal[268,275] value="value" raw="\"value\""
      body[1]: VariableDeclaration[279,303] kind="var"
        declarations: VariableDeclarator[283,302]
          id: Identifier[283,290] name="doubled"
          init: BinaryExpression[293,302] operator="*"
            left: Identifier[293,298] name="value"
            right: Literal[301,302] value=2 raw="2"
      body[2]: ReturnStatement[305,320]
        argument: Identifier[312,319] name="doubled"
  body[2]: FunctionDeclaration[359,448]
    id: Identifier[368,372] name="live"
    params: Identifier[373,377] name="flag"
    body: BlockStatement[379,448]
      body[0]: VariableDeclaration[382,400] kind="var"
        declarations: VariableDeclarator[386,399]
          id: Identifier[386,390] name="kept"
          init: Literal[393,399] value="kept" raw="\"kept\""
      body[1]: IfStatement[402,432]
        test: Identifier[406,410] name="flag"
        consequent: ReturnStatement[412,432]
          argument: CallExpression[419,431]
            callee: Identifier[419,423] name="eval"
            arguments: Literal[424,430] value="kept" raw="\"kept\""
      body[2]: ReturnStatement[434,446]
        argument: Identifier[441,445] name="kept"
  body[3]: ExpressionStatement[449,506]
    expression: CallExpression[449,505]
      callee: MemberExpression[449,460]
        object: Identifier[449,456] name="console"
        property: Identifier[457,460] name="log"
      arguments[0]: CallExpression[461,468]
        callee: Identifier[461,466] name="outer"
      arguments[1]: CallExpression[470,479]
        callee: Identifier[470,476] name="looped"
        arguments: Literal[477,478] value=2 raw="2"
      arguments[2]: CallExpression[481,491]
        callee: Identifier[481,485] name="live"
        arguments: Literal[486,490] value=true raw="true"
      arguments[3]: CallExpression[493,504]
        callee: Identifier[493,497] name="live"
        arguments: Literal[498,503] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  function inner() {
    if (false) eval("unused");
  }
  inner();
  var unused = 1;
  return "outer";
}
function looped(value) {
  while (0) eval("value");
  var doubled = value * 2;
  return doubled;
}
function live(flag) {
  var kept = "kept";
  if (flag) return eval("kept");
  return kept;
}
console.log(outer(), looped(2), live(true), live(false));
```

## prints {"mode":"minify"}: code

```
function outer(){function inner(){if(false)eval("unused")}inner();var unused=1;return"outer"}function looped(value){while(0)eval("value");var doubled=value*2;return doubled}function live(flag){var kept="kept";if(flag)return eval("kept");return kept}console.log(outer(),looped(2),live(true),live(false));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function outer(){return"outer"}function looped(value){return value*2}function live(flag){var kept="kept";return flag?eval("kept"):kept}console.log(outer(),looped(2),live(!0),live(!1));
```

## prints {"mode":"minify","compress":{}}: code

```
function outer(){return"outer"}function looped(value){return value*2}function live(flag){var kept="kept";return flag?eval("kept"):kept}console.log(outer(),looped(2),live(!0),live(!1));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function outer(){return"outer"}function looped(value){return value*2}function live(flag){var kept="kept";return flag?eval("kept"):kept}console.log(outer(),looped(2),live(!0),live(!1));
```

## prints {"mode":"copy"}: code

```
// An `eval` a literal test never runs reads no name: what the scope
// declares goes or renames as anywhere.
function outer() {
	function inner() {
		if (false) eval("unused");
	}
	inner();
	var unused = 1;
	return "outer";
}
function looped(value) {
	while (0) eval("value");
	var doubled = value * 2;
	return doubled;
}
// One that may run pins the scope.
function live(flag) {
	var kept = "kept";
	if (flag) return eval("kept");
	return kept;
}
console.log(outer(), looped(2), live(true), live(false));

```
