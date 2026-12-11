## tokenizes: tokens

```
comment[0,94|2,94|0,2]// var[95,98] name[99,104] =[105,106] num[107,108] ;[108,109] function[110,118] name[119,124] ([124,125] )[125,126] {[127,128] name[130,135] ++/--[135,137] ;[137,138] return[140,146] num[147,148] ;[148,149] }[150,151] while[152,157] ([158,159] name[159,164] ([164,165] )[165,166] &&[167,169] num[170,171] )[171,172] name[173,178] ([178,179] )[179,180] ;[180,181] function[182,190] name[191,199] ([199,200] )[200,201] {[202,203] while[205,210] ([211,212] name[212,217] ([217,218] )[218,219] &&[220,222] num[223,224] )[224,225] {[226,227] var[230,233] name[234,241] =[242,243] num[244,245] ;[245,246] name[249,254] ([254,255] )[255,256] ;[256,257] }[259,260] return[262,268] name[269,276] ;[276,277] }[278,279] function[280,288] name[289,296] ([296,297] )[297,298] {[299,300] name[302,307] :[307,308] while[309,314] ([315,316] name[316,321] ([321,322] )[322,323] &&[324,326] num[327,328] )[328,329] {[330,331] name[334,339] ([339,340] )[340,341] ;[341,342] break[345,350] name[351,356] ;[356,357] }[359,360] return[362,368] name[369,374] ;[374,375] }[376,377] function[378,386] name[387,391] ([391,392] name[392,397] )[397,398] {[399,400] var[402,405] name[406,412] =[413,414] num[415,416] ;[416,417] while[419,424] ([425,426] name[426,431] .[431,432] name[432,433] &&[434,436] num[437,438] )[438,439] {[440,441] var[444,447] name[448,453] ;[453,454] }[456,457] var[459,462] name[463,468] =[469,470] num[471,472] ;[472,473] return[475,481] [[482,483] name[483,489] ,[489,490] name[491,496] ,[496,497] name[498,503] ][503,504] ;[504,505] }[506,507] function[508,516] name[517,523] ([523,524] name[524,525] )[525,526] {[527,528] if[530,532] ([533,534] name[534,535] )[535,536] while[537,542] ([543,544] name[544,549] ([549,550] )[550,551] &&[552,554] num[555,556] )[556,557] name[558,563] ([563,564] )[564,565] ;[565,566] else[568,572] name[573,578] ([578,579] )[579,580] ;[580,581] return[583,589] name[590,595] ;[595,596] }[597,598] name[599,606] .[606,607] name[607,610] ([610,611] name[611,616] ,[616,617] name[618,626] ([626,627] )[627,628] ,[628,629] name[630,637] ([637,638] )[638,639] ,[639,640] name[641,645] ([645,646] {[646,647] name[648,651] name[652,653] ([653,654] )[654,655] {[656,657] name[658,663] _=[664,666] num[667,669] ;[669,670] return[671,677] num[678,679] ;[679,680] }[681,682] }[683,684] )[684,685] ,[685,686] name[687,693] ([693,694] num[694,695] )[695,696] ,[696,697] name[698,704] ([704,705] num[705,706] )[706,707] ,[707,708] name[709,714] )[714,715] ;[715,716] end=717
```

## parses: tree

```
Program[0,717] sourceType="module"
  body[0]: VariableDeclaration[95,109] kind="var"
    declarations: VariableDeclarator[99,108]
      id: Identifier[99,104] name="calls"
      init: Literal[107,108] value=0 raw="0"
  body[1]: FunctionDeclaration[110,151]
    id: Identifier[119,124] name="count"
    body: BlockStatement[127,151]
      body[0]: ExpressionStatement[130,138]
        expression: UpdateExpression[130,137] operator="++"
          argument: Identifier[130,135] name="calls"
      body[1]: ReturnStatement[140,149]
        argument: Literal[147,148] value=1 raw="1"
  body[2]: WhileStatement[152,181]
    test: LogicalExpression[159,171] operator="&&"
      left: CallExpression[159,166]
        callee: Identifier[159,164] name="count"
      right: Literal[170,171] value=0 raw="0"
    body: ExpressionStatement[173,181]
      expression: CallExpression[173,180]
        callee: Identifier[173,178] name="count"
  body[3]: FunctionDeclaration[182,279]
    id: Identifier[191,199] name="declares"
    body: BlockStatement[202,279]
      body[0]: WhileStatement[205,260]
        test: LogicalExpression[212,224] operator="&&"
          left: CallExpression[212,219]
            callee: Identifier[212,217] name="count"
          right: Literal[223,224] value=0 raw="0"
        body: BlockStatement[226,260]
          body[0]: VariableDeclaration[230,246] kind="var"
            declarations: VariableDeclarator[234,245]
              id: Identifier[234,241] name="hoisted"
              init: Literal[244,245] value=1 raw="1"
          body[1]: ExpressionStatement[249,257]
            expression: CallExpression[249,256]
              callee: Identifier[249,254] name="count"
      body[1]: ReturnStatement[262,277]
        argument: Identifier[269,276] name="hoisted"
  body[4]: FunctionDeclaration[280,377]
    id: Identifier[289,296] name="labeled"
    body: BlockStatement[299,377]
      body[0]: LabeledStatement[302,360]
        label: Identifier[302,307] name="outer"
        body: WhileStatement[309,360]
          test: LogicalExpression[316,328] operator="&&"
            left: CallExpression[316,323]
              callee: Identifier[316,321] name="count"
            right: Literal[327,328] value=0 raw="0"
          body: BlockStatement[330,360]
            body[0]: ExpressionStatement[334,342]
              expression: CallExpression[334,341]
                callee: Identifier[334,339] name="count"
            body[1]: BreakStatement[345,357]
              label: Identifier[351,356] name="outer"
      body[1]: ReturnStatement[362,375]
        argument: Identifier[369,374] name="calls"
  body[5]: FunctionDeclaration[378,507]
    id: Identifier[387,391] name="read"
    params: Identifier[392,397] name="probe"
    body: BlockStatement[399,507]
      body[0]: VariableDeclaration[402,417] kind="var"
        declarations: VariableDeclarator[406,416]
          id: Identifier[406,412] name="before"
          init: Literal[415,416] value=1 raw="1"
      body[1]: WhileStatement[419,457]
        test: LogicalExpression[426,438] operator="&&"
          left: MemberExpression[426,433]
            object: Identifier[426,431] name="probe"
            property: Identifier[432,433] name="x"
          right: Literal[437,438] value=0 raw="0"
        body: BlockStatement[440,457]
          body: VariableDeclaration[444,454] kind="var"
            declarations: VariableDeclarator[448,453]
              id: Identifier[448,453] name="inner"
      body[2]: VariableDeclaration[459,473] kind="var"
        declarations: VariableDeclarator[463,472]
          id: Identifier[463,468] name="after"
          init: Literal[471,472] value=2 raw="2"
      body[3]: ReturnStatement[475,505]
        argument: ArrayExpression[482,504]
          elements[0]: Identifier[483,489] name="before"
          elements[1]: Identifier[491,496] name="inner"
          elements[2]: Identifier[498,503] name="after"
  body[6]: FunctionDeclaration[508,598]
    id: Identifier[517,523] name="branch"
    params: Identifier[524,525] name="c"
    body: BlockStatement[527,598]
      body[0]: IfStatement[530,581]
        test: Identifier[534,535] name="c"
        consequent: WhileStatement[537,566]
          test: LogicalExpression[544,556] operator="&&"
            left: CallExpression[544,551]
              callee: Identifier[544,549] name="count"
            right: Literal[555,556] value=0 raw="0"
          body: ExpressionStatement[558,566]
            expression: CallExpression[558,565]
              callee: Identifier[558,563] name="count"
        alternate: ExpressionStatement[573,581]
          expression: CallExpression[573,580]
            callee: Identifier[573,578] name="count"
      body[1]: ReturnStatement[583,596]
        argument: Identifier[590,595] name="calls"
  body[7]: ExpressionStatement[599,716]
    expression: CallExpression[599,715]
      callee: MemberExpression[599,610]
        object: Identifier[599,606] name="console"
        property: Identifier[607,610] name="log"
      arguments[0]: Identifier[611,616] name="calls"
      arguments[1]: CallExpression[618,628]
        callee: Identifier[618,626] name="declares"
      arguments[2]: CallExpression[630,639]
        callee: Identifier[630,637] name="labeled"
      arguments[3]: CallExpression[641,685]
        callee: Identifier[641,645] name="read"
        arguments: ObjectExpression[646,684]
          properties: Property[648,682] kind="get"
            key: Identifier[652,653] name="x"
            value: FunctionExpression[653,682]
              body: BlockStatement[656,682]
                body[0]: ExpressionStatement[658,670]
                  expression: AssignmentExpression[658,669] operator="+="
                    left: Identifier[658,663] name="calls"
                    right: Literal[667,669] value=10 raw="10"
                body[1]: ReturnStatement[671,680]
                  argument: Literal[678,679] value=1 raw="1"
      arguments[4]: CallExpression[687,696]
        callee: Identifier[687,693] name="branch"
        arguments: Literal[694,695] value=1 raw="1"
      arguments[5]: CallExpression[698,707]
        callee: Identifier[698,704] name="branch"
        arguments: Literal[705,706] value=0 raw="0"
      arguments[6]: Identifier[709,714] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function count() {
  calls++;
  return 1;
}
while (count() && 0) count();
function declares() {
  while (count() && 0) {
    var hoisted = 1;
    count();
  }
  return hoisted;
}
function labeled() {
  outer: while (count() && 0) {
    count();
    break outer;
  }
  return calls;
}
function read(probe) {
  var before = 1;
  while (probe.x && 0) {
    var inner;
  }
  var after = 2;
  return [before, inner, after];
}
function branch(c) {
  if (c) while (count() && 0) count(); else count();
  return calls;
}
console.log(
  calls,
  declares(),
  labeled(),
  read(
    {
      get x() {
        calls += 10;
        return 1;
      }
    }
  ),
  branch(1),
  branch(0),
  calls
);
```

## prints {"mode":"minify"}: code

```
var calls=0;function count(){calls++;return 1}while(count()&&0)count();function declares(){while(count()&&0){var hoisted=1;count()}return hoisted}function labeled(){outer:while(count()&&0){count();break outer}return calls}function read(probe){var before=1;while(probe.x&&0){var inner}var after=2;return[before,inner,after]}function branch(c){if(c)while(count()&&0)count();else count();return calls}console.log(calls,declares(),labeled(),read({get x(){calls+=10;return 1}}),branch(1),branch(0),calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function count(){return calls++,1}count();function declares(){var hoisted;count();return hoisted}function labeled(){return count(),calls}function read(probe){var inner;probe.x;return[1,inner,2]}function branch(c){if(c)while(count()&&0)count();else count();return calls}console.log(calls,declares(),labeled(),read({get x(){return calls+=10,1}}),branch(1),branch(0),calls);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var calls=0;function count(){return calls++,1}count();function branch(e){if(e)for(;count()&&0;)count();else count();return calls}console.log(calls,function(){var e;count();return e}(),function(){return count(),calls}(),function(e){var r;e.x;return[1,r,2]}({get x(){return calls+=10,1}}),branch(1),branch(0),calls);
```

## prints {"mode":"copy"}: code

```
// A `while` whose test is known false runs that test alone, declaring what its body declares.
var calls = 0;
function count() {
	calls++;
	return 1;
}
while (count() && 0) count();
function declares() {
	while (count() && 0) {
		var hoisted = 1;
		count();
	}
	return hoisted;
}
function labeled() {
	outer: while (count() && 0) {
		count();
		break outer;
	}
	return calls;
}
function read(probe) {
	var before = 1;
	while (probe.x && 0) {
		var inner;
	}
	var after = 2;
	return [before, inner, after];
}
function branch(c) {
	if (c) while (count() && 0) count();
	else count();
	return calls;
}
console.log(calls, declares(), labeled(), read({ get x() { calls += 10; return 1; } }), branch(1), branch(0), calls);

```
