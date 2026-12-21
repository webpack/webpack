## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] function[11,19] ([20,21] )[21,22] {[23,24] }[24,25] ;[25,26] {[27,28] var[30,33] name[34,39] =[40,41] num[42,43] ,[43,44] name[47,53] =[54,55] [[56,57] name[57,62] ][62,63] ;[63,64] }[65,66] function[67,75] name[76,83] ([83,84] name[84,88] )[88,89] {[90,91] var[93,96] name[97,102] =[103,104] num[105,106] ;[106,107] if[109,111] ([112,113] true[113,117] )[117,118] {[119,120] var[123,126] name[127,131] =[132,133] name[134,138] .[138,139] name[139,145] ;[145,146] name[149,154] _=[155,157] name[158,162] ;[162,163] }[165,166] var[168,171] name[172,176] =[177,178] name[179,183] [[183,184] name[184,188] +/-[189,190] num[191,192] ][192,193] ;[193,194] return[196,202] [[203,204] name[204,209] ,[209,210] name[211,215] ][215,216] ;[216,217] }[218,219] function[220,228] name[229,235] ([235,236] name[236,240] )[240,241] {[242,243] var[245,248] name[249,252] =[253,254] name[255,259] .[259,260] name[260,265] ([265,266] num[266,267] ,[267,268] num[269,270] )[270,271] ;[271,272] name[274,277] ([277,278] )[278,279] ;[279,280] function[282,290] name[291,294] ([294,295] )[295,296] {[297,298] var[301,304] name[305,310] =[311,312] name[313,317] .[317,318] name[318,324] +/-[325,326] num[327,328] ;[328,329] name[332,336] .[336,337] name[337,344] ([344,345] function[345,353] ([354,355] name[355,359] ,[359,360] name[361,366] )[366,367] {[368,369] if[373,375] ([376,377] name[377,382] </>/<=/>=[383,384] name[385,390] )[390,391] name[392,395] .[395,396] name[396,400] ([400,401] name[401,405] )[405,406] ;[406,407] }[410,411] )[411,412] ;[412,413] name[416,423] .[423,424] name[424,427] ([427,428] name[428,431] )[431,432] ;[432,433] }[435,436] }[437,438] name[439,446] .[446,447] name[447,450] ([450,451] name[451,455] ([455,456] )[456,457] ,[457,458] name[459,464] ,[464,465] name[466,472] ,[472,473] name[474,481] ([481,482] [[482,483] num[483,484] ,[484,485] num[486,487] ][487,488] )[488,489] )[489,490] ;[490,491] name[492,498] ([498,499] [[499,500] num[500,501] ,[501,502] num[503,504] ,[504,505] num[506,507] ][507,508] )[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="var"
    declarations: VariableDeclarator[4,25]
      id: Identifier[4,8] name="join"
      init: FunctionExpression[11,25]
        body: BlockStatement[23,25]
  body[1]: BlockStatement[27,66]
    body: VariableDeclaration[30,64] kind="var"
      declarations[0]: VariableDeclarator[34,43]
        id: Identifier[34,39] name="first"
        init: Literal[42,43] value=1 raw="1"
      declarations[1]: VariableDeclarator[47,63]
        id: Identifier[47,53] name="second"
        init: ArrayExpression[56,63]
          elements: Identifier[57,62] name="first"
  body[2]: FunctionDeclaration[67,219]
    id: Identifier[76,83] name="counted"
    params: Identifier[84,88] name="list"
    body: BlockStatement[90,219]
      body[0]: VariableDeclaration[93,107] kind="var"
        declarations: VariableDeclarator[97,106]
          id: Identifier[97,102] name="total"
          init: Literal[105,106] value=0 raw="0"
      body[1]: IfStatement[109,166]
        test: Literal[113,117] value=true raw="true"
        consequent: BlockStatement[119,166]
          body[0]: VariableDeclaration[123,146] kind="var"
            declarations: VariableDeclarator[127,145]
              id: Identifier[127,131] name="seen"
              init: MemberExpression[134,145]
                object: Identifier[134,138] name="list"
                property: Identifier[139,145] name="length"
          body[1]: ExpressionStatement[149,163]
            expression: AssignmentExpression[149,162] operator="+="
              left: Identifier[149,154] name="total"
              right: Identifier[158,162] name="seen"
      body[2]: VariableDeclaration[168,194] kind="var"
        declarations: VariableDeclarator[172,193]
          id: Identifier[172,176] name="last"
          init: MemberExpression[179,193] computed
            object: Identifier[179,183] name="list"
            property: BinaryExpression[184,192] operator="-"
              left: Identifier[184,188] name="seen"
              right: Literal[191,192] value=1 raw="1"
      body[3]: ReturnStatement[196,217]
        argument: ArrayExpression[203,216]
          elements[0]: Identifier[204,209] name="total"
          elements[1]: Identifier[211,215] name="last"
  body[3]: FunctionDeclaration[220,438]
    id: Identifier[229,235] name="gather"
    params: Identifier[236,240] name="list"
    body: BlockStatement[242,438]
      body[0]: VariableDeclaration[245,272] kind="var"
        declarations: VariableDeclarator[249,271]
          id: Identifier[249,252] name="out"
          init: CallExpression[255,271]
            callee: MemberExpression[255,265]
              object: Identifier[255,259] name="list"
              property: Identifier[260,265] name="slice"
            arguments[0]: Literal[266,267] value=0 raw="0"
            arguments[1]: Literal[269,270] value=0 raw="0"
      body[1]: ExpressionStatement[274,280]
        expression: CallExpression[274,279]
          callee: Identifier[274,277] name="add"
      body[2]: FunctionDeclaration[282,436]
        id: Identifier[291,294] name="add"
        body: BlockStatement[297,436]
          body[0]: VariableDeclaration[301,329] kind="var"
            declarations: VariableDeclarator[305,328]
              id: Identifier[305,310] name="limit"
              init: BinaryExpression[313,328] operator="-"
                left: MemberExpression[313,324]
                  object: Identifier[313,317] name="list"
                  property: Identifier[318,324] name="length"
                right: Literal[327,328] value=1 raw="1"
          body[1]: ExpressionStatement[332,413]
            expression: CallExpression[332,412]
              callee: MemberExpression[332,344]
                object: Identifier[332,336] name="list"
                property: Identifier[337,344] name="forEach"
              arguments: FunctionExpression[345,411]
                params[0]: Identifier[355,359] name="item"
                params[1]: Identifier[361,366] name="index"
                body: BlockStatement[368,411]
                  body: IfStatement[373,407]
                    test: BinaryExpression[377,390] operator="<"
                      left: Identifier[377,382] name="index"
                      right: Identifier[385,390] name="limit"
                    consequent: ExpressionStatement[392,407]
                      expression: CallExpression[392,406]
                        callee: MemberExpression[392,400]
                          object: Identifier[392,395] name="out"
                          property: Identifier[396,400] name="push"
                        arguments: Identifier[401,405] name="item"
          body[2]: ExpressionStatement[416,433]
            expression: CallExpression[416,432]
              callee: MemberExpression[416,427]
                object: Identifier[416,423] name="console"
                property: Identifier[424,427] name="log"
              arguments: Identifier[428,431] name="out"
  body[4]: ExpressionStatement[439,491]
    expression: CallExpression[439,490]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments[0]: CallExpression[451,457]
        callee: Identifier[451,455] name="join"
      arguments[1]: Identifier[459,464] name="first"
      arguments[2]: Identifier[466,472] name="second"
      arguments[3]: CallExpression[474,489]
        callee: Identifier[474,481] name="counted"
        arguments: ArrayExpression[482,488]
          elements[0]: Literal[483,484] value=1 raw="1"
          elements[1]: Literal[486,487] value=2 raw="2"
  body[5]: ExpressionStatement[492,510]
    expression: CallExpression[492,509]
      callee: Identifier[492,498] name="gather"
      arguments: ArrayExpression[499,508]
        elements[0]: Literal[500,501] value=3 raw="3"
        elements[1]: Literal[503,504] value=4 raw="4"
        elements[2]: Literal[506,507] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
var join = function () {};
{
  var first = 1, second = [first];
}
function counted(list) {
  var total = 0;
  if (true) {
    var seen = list.length;
    total += seen;
  }
  var last = list[seen - 1];
  return [total, last];
}
function gather(list) {
  var out = list.slice(0, 0);
  add();
  function add() {
    var limit = list.length - 1;
    list.forEach(function (item, index) {
      if (index < limit) out.push(item);
    });
    console.log(out);
  }
}
console.log(join(), first, second, counted([1, 2]));
gather([3, 4, 5]);
```

## prints {"mode":"minify"}: code

```
var join=function(){};{var first=1,second=[first]}function counted(list){var total=0;if(true){var seen=list.length;total+=seen}var last=list[seen-1];return[total,last]}function gather(list){var out=list.slice(0,0);add();function add(){var limit=list.length-1;list.forEach(function(item,index){if(index<limit)out.push(item)});console.log(out)}}console.log(join(),first,second,counted([1,2]));gather([3,4,5]);
```

## prints {"mode":"copy"}: code

```
var join = function () {};
{
	var first = 1,
		second = [first];
}
function counted(list) {
	var total = 0;
	if (true) {
		var seen = list.length;
		total += seen;
	}
	var last = list[seen - 1];
	return [total, last];
}
function gather(list) {
	var out = list.slice(0, 0);
	add();
	function add() {
		var limit = list.length - 1;
		list.forEach(function (item, index) {
			if (index < limit) out.push(item);
		});
		console.log(out);
	}
}
console.log(join(), first, second, counted([1, 2]));
gather([3, 4, 5]);

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var join=function(){},first=1,second=[first];function counted(list){var total=0,seen=list.length;total+=seen;var last=list[seen-1];return[total,last]}function gather(list){var out=list.slice(0,0),limit=list.length-1;list.forEach(function(item,index){index<limit&&out.push(item)}),console.log(out)}console.log(join(),first,second,counted([1,2])),gather([3,4,5]);
```
