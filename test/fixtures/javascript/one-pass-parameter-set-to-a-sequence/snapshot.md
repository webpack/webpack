## tokenizes: tokens

```
comment[0,111|2,111|0,2]// var[112,115] name[116,119] =[120,121] [[122,123] ][123,124] ;[124,125] function[126,134] name[135,138] ([138,139] name[139,144] )[144,145] {[146,147] name[149,152] .[152,153] name[153,157] ([157,158] name[158,163] )[163,164] ;[164,165] return[167,173] name[174,179] ;[179,180] }[181,182] function[183,191] name[192,200] ([200,201] name[201,202] )[202,203] {[204,205] name[207,208] =[209,210] ([211,212] name[212,215] ([215,216] num[216,217] )[217,218] ,[218,219] num[220,221] )[221,222] ;[222,223] return[225,231] name[232,233] ;[233,234] }[235,236] function[237,245] name[246,253] ([253,254] name[254,255] )[255,256] {[257,258] name[260,261] =[262,263] ([264,265] name[265,268] ([268,269] num[269,270] )[270,271] ,[271,272] num[273,274] )[274,275] ;[275,276] return[278,284] [[285,286] name[286,287] ][287,288] ;[288,289] }[290,291] function[292,300] name[301,309] ([309,310] name[310,311] )[311,312] {[313,314] name[316,317] =[318,319] ([320,321] name[321,324] ([324,325] num[325,326] )[326,327] ,[327,328] num[329,330] )[330,331] ;[331,332] return[334,340] name[341,344] ([344,345] name[345,346] ,[346,347] num[348,349] )[349,350] ;[350,351] }[352,353] function[354,362] name[363,369] ([369,370] name[370,371] )[371,372] {[373,374] name[376,377] =[378,379] ([380,381] name[381,384] ([384,385] num[385,386] )[386,387] ,[387,388] string[389,395|390,394]="nine" )[395,396] ;[396,397] return[399,405] name[406,407] .[407,408] name[408,414] ;[414,415] }[416,417] function[418,426] name[427,434] ([434,435] name[435,436] )[436,437] {[438,439] name[441,442] =[443,444] ([445,446] name[446,449] ([449,450] num[450,452] )[452,453] ,[453,454] num[455,456] )[456,457] ;[457,458] return[460,466] !/~[467,468] name[468,469] ;[469,470] }[471,472] function[473,481] name[482,488] ([488,489] name[489,490] ,[490,491] name[492,493] )[493,494] {[495,496] if[498,500] ([501,502] name[502,503] )[503,504] {[505,506] name[509,510] =[511,512] ([513,514] name[514,517] ([517,518] num[518,520] )[520,521] ,[521,522] num[523,525] )[525,526] ;[526,527] return[530,536] name[537,538] ;[538,539] }[541,542] }[543,544] name[545,552] .[552,553] name[553,556] ([556,557] name[557,565] ([565,566] )[566,567] ,[567,568] name[569,576] ([576,577] )[577,578] ,[578,579] name[580,588] ([588,589] )[589,590] ,[590,591] name[592,598] ([598,599] )[599,600] ,[600,601] name[602,609] ([609,610] )[610,611] ,[611,612] name[613,619] ([619,620] num[620,621] ,[621,622] num[623,624] )[624,625] ,[625,626] name[627,630] )[630,631] ;[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: VariableDeclaration[112,125] kind="var"
    declarations: VariableDeclarator[116,124]
      id: Identifier[116,119] name="log"
      init: ArrayExpression[122,124]
  body[1]: FunctionDeclaration[126,182]
    id: Identifier[135,138] name="run"
    params: Identifier[139,144] name="value"
    body: BlockStatement[146,182]
      body[0]: ExpressionStatement[149,165]
        expression: CallExpression[149,164]
          callee: MemberExpression[149,157]
            object: Identifier[149,152] name="log"
            property: Identifier[153,157] name="push"
          arguments: Identifier[158,163] name="value"
      body[1]: ReturnStatement[167,180]
        argument: Identifier[174,179] name="value"
  body[2]: FunctionDeclaration[183,236]
    id: Identifier[192,200] name="returned"
    params: Identifier[201,202] name="x"
    body: BlockStatement[204,236]
      body[0]: ExpressionStatement[207,223]
        expression: AssignmentExpression[207,222] operator="="
          left: Identifier[207,208] name="x"
          right: SequenceExpression[212,221]
            expressions[0]: CallExpression[212,218]
              callee: Identifier[212,215] name="run"
              arguments: Literal[216,217] value=1 raw="1"
            expressions[1]: Literal[220,221] value=2 raw="2"
      body[1]: ReturnStatement[225,234]
        argument: Identifier[232,233] name="x"
  body[3]: FunctionDeclaration[237,291]
    id: Identifier[246,253] name="element"
    params: Identifier[254,255] name="x"
    body: BlockStatement[257,291]
      body[0]: ExpressionStatement[260,276]
        expression: AssignmentExpression[260,275] operator="="
          left: Identifier[260,261] name="x"
          right: SequenceExpression[265,274]
            expressions[0]: CallExpression[265,271]
              callee: Identifier[265,268] name="run"
              arguments: Literal[269,270] value=3 raw="3"
            expressions[1]: Literal[273,274] value=4 raw="4"
      body[1]: ReturnStatement[278,289]
        argument: ArrayExpression[285,288]
          elements: Identifier[286,287] name="x"
  body[4]: FunctionDeclaration[292,353]
    id: Identifier[301,309] name="argument"
    params: Identifier[310,311] name="x"
    body: BlockStatement[313,353]
      body[0]: ExpressionStatement[316,332]
        expression: AssignmentExpression[316,331] operator="="
          left: Identifier[316,317] name="x"
          right: SequenceExpression[321,330]
            expressions[0]: CallExpression[321,327]
              callee: Identifier[321,324] name="run"
              arguments: Literal[325,326] value=5 raw="5"
            expressions[1]: Literal[329,330] value=6 raw="6"
      body[1]: ReturnStatement[334,351]
        argument: CallExpression[341,350]
          callee: Identifier[341,344] name="run"
          arguments[0]: Identifier[345,346] name="x"
          arguments[1]: Literal[348,349] value=7 raw="7"
  body[5]: FunctionDeclaration[354,417]
    id: Identifier[363,369] name="member"
    params: Identifier[370,371] name="x"
    body: BlockStatement[373,417]
      body[0]: ExpressionStatement[376,397]
        expression: AssignmentExpression[376,396] operator="="
          left: Identifier[376,377] name="x"
          right: SequenceExpression[381,395]
            expressions[0]: CallExpression[381,387]
              callee: Identifier[381,384] name="run"
              arguments: Literal[385,386] value=8 raw="8"
            expressions[1]: Literal[389,395] value="nine" raw="\"nine\""
      body[1]: ReturnStatement[399,415]
        argument: MemberExpression[406,414]
          object: Identifier[406,407] name="x"
          property: Identifier[408,414] name="length"
  body[6]: FunctionDeclaration[418,472]
    id: Identifier[427,434] name="negated"
    params: Identifier[435,436] name="x"
    body: BlockStatement[438,472]
      body[0]: ExpressionStatement[441,458]
        expression: AssignmentExpression[441,457] operator="="
          left: Identifier[441,442] name="x"
          right: SequenceExpression[446,456]
            expressions[0]: CallExpression[446,453]
              callee: Identifier[446,449] name="run"
              arguments: Literal[450,452] value=10 raw="10"
            expressions[1]: Literal[455,456] value=0 raw="0"
      body[1]: ReturnStatement[460,470]
        argument: UnaryExpression[467,469] prefix operator="!"
          argument: Identifier[468,469] name="x"
  body[7]: FunctionDeclaration[473,544]
    id: Identifier[482,488] name="branch"
    params[0]: Identifier[489,490] name="x"
    params[1]: Identifier[492,493] name="c"
    body: BlockStatement[495,544]
      body: IfStatement[498,542]
        test: Identifier[502,503] name="c"
        consequent: BlockStatement[505,542]
          body[0]: ExpressionStatement[509,527]
            expression: AssignmentExpression[509,526] operator="="
              left: Identifier[509,510] name="x"
              right: SequenceExpression[514,525]
                expressions[0]: CallExpression[514,521]
                  callee: Identifier[514,517] name="run"
                  arguments: Literal[518,520] value=11 raw="11"
                expressions[1]: Literal[523,525] value=12 raw="12"
          body[1]: ReturnStatement[530,539]
            argument: Identifier[537,538] name="x"
  body[8]: ExpressionStatement[545,632]
    expression: CallExpression[545,631]
      callee: MemberExpression[545,556]
        object: Identifier[545,552] name="console"
        property: Identifier[553,556] name="log"
      arguments[0]: CallExpression[557,567]
        callee: Identifier[557,565] name="returned"
      arguments[1]: CallExpression[569,578]
        callee: Identifier[569,576] name="element"
      arguments[2]: CallExpression[580,590]
        callee: Identifier[580,588] name="argument"
      arguments[3]: CallExpression[592,600]
        callee: Identifier[592,598] name="member"
      arguments[4]: CallExpression[602,611]
        callee: Identifier[602,609] name="negated"
      arguments[5]: CallExpression[613,625]
        callee: Identifier[613,619] name="branch"
        arguments[0]: Literal[620,621] value=0 raw="0"
        arguments[1]: Literal[623,624] value=1 raw="1"
      arguments[6]: Identifier[627,630] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(value) {
  log.push(value);
  return value;
}
function returned(x) {
  x = (run(1), 2);
  return x;
}
function element(x) {
  x = (run(3), 4);
  return [x];
}
function argument(x) {
  x = (run(5), 6);
  return run(x, 7);
}
function member(x) {
  x = (run(8), "nine");
  return x.length;
}
function negated(x) {
  x = (run(10), 0);
  return !x;
}
function branch(x, c) {
  if (c) {
    x = (run(11), 12);
    return x;
  }
}
console.log(
  returned(),
  element(),
  argument(),
  member(),
  negated(),
  branch(0, 1),
  log
);
```

## prints {"mode":"minify"}: code

```
var log=[];function run(value){log.push(value);return value}function returned(x){x=(run(1),2);return x}function element(x){x=(run(3),4);return[x]}function argument(x){x=(run(5),6);return run(x,7)}function member(x){x=(run(8),"nine");return x.length}function negated(x){x=(run(10),0);return!x}function branch(x,c){if(c){x=(run(11),12);return x}}console.log(returned(),element(),argument(),member(),negated(),branch(0,1),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(value){return log.push(value),value}function returned(x){return run(1),2}function element(x){return[(run(3),4)]}function argument(x){return x=(run(5),6),run(x)}function member(x){return(run(8),"nine").length}function negated(x){return!(run(10),0)}function branch(x,c){if(c)return run(11),12}console.log(returned(),element(),argument(),member(),negated(),branch(0,1),log);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var log=[];function run(n){return log.push(n),n}console.log((run(1),2),[(run(3),4)],run((run(5),6)),(run(8),"nine").length,!(run(10),0),function(n){return run(11),12}(),log);
```

## prints {"mode":"copy"}: code

```
// A parameter set to a sequence, then read once, prints the sequence in parentheses where its read needs them.
var log = [];
function run(value) {
	log.push(value);
	return value;
}
function returned(x) {
	x = (run(1), 2);
	return x;
}
function element(x) {
	x = (run(3), 4);
	return [x];
}
function argument(x) {
	x = (run(5), 6);
	return run(x, 7);
}
function member(x) {
	x = (run(8), "nine");
	return x.length;
}
function negated(x) {
	x = (run(10), 0);
	return !x;
}
function branch(x, c) {
	if (c) {
		x = (run(11), 12);
		return x;
	}
}
console.log(returned(), element(), argument(), member(), negated(), branch(0, 1), log);

```
