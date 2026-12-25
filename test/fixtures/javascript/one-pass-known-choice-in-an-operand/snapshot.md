## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,129|81,129|79,81]// var[130,133] name[134,138] =[139,140] num[141,142] ;[142,143] function[144,152] name[153,156] ([156,157] )[157,158] {[159,160] return[162,168] ++/--[169,171] name[171,175] ;[175,176] }[177,178] function[179,187] name[188,198] ([198,199] )[199,200] {[201,202] var[204,207] name[208,209] =[210,211] name[212,215] ([215,216] )[216,217] ;[217,218] return[220,226] ([227,228] name[228,229] ?[230,231] string[232,235|233,234]="u" :[236,237] string[238,241|239,240]="u" )[241,242] +/-[243,244] num[245,246] ||[247,249] string[250,260|251,259]="fallback" ;[260,261] }[262,263] function[264,272] name[273,280] ([280,281] name[281,282] )[282,283] {[284,285] return[287,293] ([294,295] name[295,296] ?[297,298] string[299,302|300,301]="u" :[303,304] string[305,308|306,307]="u" )[308,309] +/-[310,311] ([312,313] +/-[313,314] num[314,315] ,[315,316] true[317,321] )[321,322] ||[323,325] name[326,327] ;[327,328] }[329,330] function[331,339] name[340,345] ([345,346] )[346,347] {[348,349] var[351,354] name[355,356] =[357,358] name[359,362] ([362,363] )[363,364] ;[364,365] return[367,373] ([374,375] ([375,376] name[376,377] ?[378,379] num[380,381] :[382,383] num[384,385] )[385,386] +/-[387,388] num[389,390] &&[391,393] string[394,400|395,399]="both" )[400,401] ||[402,404] string[405,414|406,413]="neither" ;[414,415] }[416,417] name[418,425] .[425,426] name[426,429] ([429,430] name[430,440] ([440,441] )[441,442] ,[442,443] name[444,451] ([451,452] string[452,457|453,456]="own" )[457,458] ,[458,459] name[460,465] ([465,466] )[466,467] ,[467,468] name[469,473] )[473,474] ;[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: VariableDeclaration[130,143] kind="var"
    declarations: VariableDeclarator[134,142]
      id: Identifier[134,138] name="runs"
      init: Literal[141,142] value=0 raw="0"
  body[1]: FunctionDeclaration[144,178]
    id: Identifier[153,156] name="run"
    body: BlockStatement[159,178]
      body: ReturnStatement[162,176]
        argument: UpdateExpression[169,175] prefix operator="++"
          argument: Identifier[171,175] name="runs"
  body[2]: FunctionDeclaration[179,263]
    id: Identifier[188,198] name="subtracted"
    body: BlockStatement[201,263]
      body[0]: VariableDeclaration[204,218] kind="var"
        declarations: VariableDeclarator[208,217]
          id: Identifier[208,209] name="x"
          init: CallExpression[212,217]
            callee: Identifier[212,215] name="run"
      body[1]: ReturnStatement[220,261]
        argument: LogicalExpression[227,260] operator="||"
          left: BinaryExpression[227,246] operator="-"
            left: ConditionalExpression[228,241]
              test: Identifier[228,229] name="x"
              consequent: Literal[232,235] value="u" raw="\"u\""
              alternate: Literal[238,241] value="u" raw="\"u\""
            right: Literal[245,246] value=1 raw="1"
          right: Literal[250,260] value="fallback" raw="\"fallback\""
  body[3]: FunctionDeclaration[264,330]
    id: Identifier[273,280] name="negated"
    params: Identifier[281,282] name="x"
    body: BlockStatement[284,330]
      body: ReturnStatement[287,328]
        argument: LogicalExpression[294,327] operator="||"
          left: BinaryExpression[294,322] operator="-"
            left: ConditionalExpression[295,308]
              test: Identifier[295,296] name="x"
              consequent: Literal[299,302] value="u" raw="\"u\""
              alternate: Literal[305,308] value="u" raw="\"u\""
            right: SequenceExpression[313,321]
              expressions[0]: UnaryExpression[313,315] prefix operator="-"
                argument: Literal[314,315] value=1 raw="1"
              expressions[1]: Literal[317,321] value=true raw="true"
          right: Identifier[326,327] name="x"
  body[4]: FunctionDeclaration[331,417]
    id: Identifier[340,345] name="added"
    body: BlockStatement[348,417]
      body[0]: VariableDeclaration[351,365] kind="var"
        declarations: VariableDeclarator[355,364]
          id: Identifier[355,356] name="x"
          init: CallExpression[359,364]
            callee: Identifier[359,362] name="run"
      body[1]: ReturnStatement[367,415]
        argument: LogicalExpression[374,414] operator="||"
          left: LogicalExpression[375,400] operator="&&"
            left: BinaryExpression[375,390] operator="+"
              left: ConditionalExpression[376,385]
                test: Identifier[376,377] name="x"
                consequent: Literal[380,381] value=1 raw="1"
                alternate: Literal[384,385] value=1 raw="1"
              right: Literal[389,390] value=1 raw="1"
            right: Literal[394,400] value="both" raw="\"both\""
          right: Literal[405,414] value="neither" raw="\"neither\""
  body[5]: ExpressionStatement[418,475]
    expression: CallExpression[418,474]
      callee: MemberExpression[418,429]
        object: Identifier[418,425] name="console"
        property: Identifier[426,429] name="log"
      arguments[0]: CallExpression[430,442]
        callee: Identifier[430,440] name="subtracted"
      arguments[1]: CallExpression[444,458]
        callee: Identifier[444,451] name="negated"
        arguments: Literal[452,457] value="own" raw="\"own\""
      arguments[2]: CallExpression[460,467]
        callee: Identifier[460,465] name="added"
      arguments[3]: Identifier[469,473] name="runs"
```

## prints {"mode":"beautify"}: code

```
var runs = 0;
function run() {
  return ++runs;
}
function subtracted() {
  var x = run();
  return (x ? "u" : "u") - 1 || "fallback";
}
function negated(x) {
  return (x ? "u" : "u") - (-1, true) || x;
}
function added() {
  var x = run();
  return (x ? 1 : 1) + 1 && "both" || "neither";
}
console.log(subtracted(), negated("own"), added(), runs);
```

## prints {"mode":"minify"}: code

```
var runs=0;function run(){return++runs}function subtracted(){var x=run();return(x?"u":"u")-1||"fallback"}function negated(x){return(x?"u":"u")-(-1,true)||x}function added(){var x=run();return(x?1:1)+1&&"both"||"neither"}console.log(subtracted(),negated("own"),added(),runs);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var runs=0;function run(){return++runs}function subtracted(){return run(),"fallback"}function negated(x){return x}function added(){return run(),"both"}console.log(subtracted(),negated("own"),added(),runs);
```

## prints {"mode":"copy"}: code

```
// A conditional giving one constant either way tells the operation holding it
// its value, `NaN` here, and still runs its test.
var runs = 0;
function run() {
	return ++runs;
}
function subtracted() {
	var x = run();
	return (x ? "u" : "u") - 1 || "fallback";
}
function negated(x) {
	return (x ? "u" : "u") - (-1, true) || x;
}
function added() {
	var x = run();
	return ((x ? 1 : 1) + 1 && "both") || "neither";
}
console.log(subtracted(), negated("own"), added(), runs);

```
