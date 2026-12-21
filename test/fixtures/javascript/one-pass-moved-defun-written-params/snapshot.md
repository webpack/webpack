## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,138|77,138|75,77]// function[139,147] name[148,154] ([154,155] name[155,160] )[160,161] {[162,163] name[165,170] ++/--[170,172] ;[172,173] name[175,182] .[182,183] name[183,186] ([186,187] name[187,192] *[193,194] num[195,196] )[196,197] ;[197,198] }[199,200] name[201,207] ([207,208] num[208,209] )[209,210] ;[210,211] function[212,220] name[221,226] ([226,227] name[227,231] ,[231,232] name[233,237] )[237,238] {[239,240] name[242,246] =[247,248] name[249,253] +/-[254,255] string[256,259|257,258]="b" ;[259,260] name[262,266] _=[267,269] num[270,271] ;[271,272] name[274,281] .[281,282] name[282,285] ([285,286] name[286,290] ,[290,291] name[292,296] )[296,297] ;[297,298] }[299,300] name[301,306] ([306,307] string[307,310|308,309]="a" ,[310,311] num[312,313] )[313,314] ;[314,315] function[316,324] name[325,330] ([330,331] )[331,332] {[333,334] function[336,344] name[345,350] ([350,351] name[351,355] )[355,356] {[357,358] name[361,365] ++/--[365,367] ;[367,368] return[371,377] name[378,382] ;[382,383] }[385,386] return[388,394] name[395,400] ([400,401] num[401,403] )[403,404] ;[404,405] }[406,407] name[408,415] .[415,416] name[416,419] ([419,420] name[420,425] ([425,426] )[426,427] )[427,428] ;[428,429] comment[430,500|432,500|430,432]// function[501,509] name[510,515] ([515,516] name[516,521] )[521,522] {[523,524] name[526,531] ++/--[531,533] ;[533,534] name[536,543] .[543,544] name[544,547] ([547,548] name[548,553] )[553,554] ;[554,555] }[556,557] name[558,563] ([563,564] num[564,565] )[565,566] ;[566,567] name[568,573] ([573,574] num[574,575] )[575,576] ;[576,577] function[578,586] name[587,593] ([593,594] name[594,599] )[599,600] {[601,602] name[604,609] ++/--[609,611] ;[611,612] name[614,621] .[621,622] name[622,625] ([625,626] name[626,631] )[631,632] ;[632,633] }[634,635] name[636,642] .[642,643] name[643,648] ([648,649] null[649,653] ,[653,654] [[655,656] num[656,657] ][657,658] )[658,659] ;[659,660] function[661,669] name[670,676] ([676,677] name[677,682] )[682,683] {[684,685] name[687,692] ++/--[692,694] ;[694,695] name[697,704] .[704,705] name[705,708] ([708,709] name[709,714] ,[714,715] name[716,725] [[725,726] num[726,727] ][727,728] )[728,729] ;[729,730] }[731,732] name[733,739] ([739,740] num[740,741] )[741,742] ;[742,743] function[744,752] name[753,759] ([759,760] name[760,765] )[765,766] {[767,768] name[770,775] ++/--[775,777] ;[777,778] name[780,787] .[787,788] name[788,791] ([791,792] name[792,797] )[797,798] ;[798,799] }[800,801] for[802,805] ([806,807] var[807,810] name[811,812] =[813,814] num[815,816] ;[816,817] name[818,819] </>/<=/>=[820,821] num[822,823] ;[823,824] name[825,826] ++/--[826,828] )[828,829] name[830,836] ([836,837] name[837,838] )[838,839] ;[839,840] end=841
```

## parses: tree

```
Program[0,841] sourceType="module"
  body[0]: FunctionDeclaration[139,200]
    id: Identifier[148,154] name="bumped"
    params: Identifier[155,160] name="count"
    body: BlockStatement[162,200]
      body[0]: ExpressionStatement[165,173]
        expression: UpdateExpression[165,172] operator="++"
          argument: Identifier[165,170] name="count"
      body[1]: ExpressionStatement[175,198]
        expression: CallExpression[175,197]
          callee: MemberExpression[175,186]
            object: Identifier[175,182] name="console"
            property: Identifier[183,186] name="log"
          arguments: BinaryExpression[187,196] operator="*"
            left: Identifier[187,192] name="count"
            right: Literal[195,196] value=1 raw="1"
  body[1]: ExpressionStatement[201,211]
    expression: CallExpression[201,210]
      callee: Identifier[201,207] name="bumped"
      arguments: Literal[208,209] value=2 raw="2"
  body[2]: FunctionDeclaration[212,300]
    id: Identifier[221,226] name="added"
    params[0]: Identifier[227,231] name="text"
    params[1]: Identifier[233,237] name="more"
    body: BlockStatement[239,300]
      body[0]: ExpressionStatement[242,260]
        expression: AssignmentExpression[242,259] operator="="
          left: Identifier[242,246] name="text"
          right: BinaryExpression[249,259] operator="+"
            left: Identifier[249,253] name="text"
            right: Literal[256,259] value="b" raw="\"b\""
      body[1]: ExpressionStatement[262,272]
        expression: AssignmentExpression[262,271] operator="+="
          left: Identifier[262,266] name="more"
          right: Literal[270,271] value=1 raw="1"
      body[2]: ExpressionStatement[274,298]
        expression: CallExpression[274,297]
          callee: MemberExpression[274,285]
            object: Identifier[274,281] name="console"
            property: Identifier[282,285] name="log"
          arguments[0]: Identifier[286,290] name="text"
          arguments[1]: Identifier[292,296] name="more"
  body[3]: ExpressionStatement[301,315]
    expression: CallExpression[301,314]
      callee: Identifier[301,306] name="added"
      arguments[0]: Literal[307,310] value="a" raw="\"a\""
      arguments[1]: Literal[312,313] value=4 raw="4"
  body[4]: FunctionDeclaration[316,407]
    id: Identifier[325,330] name="outer"
    body: BlockStatement[333,407]
      body[0]: FunctionDeclaration[336,386]
        id: Identifier[345,350] name="inner"
        params: Identifier[351,355] name="step"
        body: BlockStatement[357,386]
          body[0]: ExpressionStatement[361,368]
            expression: UpdateExpression[361,367] operator="--"
              argument: Identifier[361,365] name="step"
          body[1]: ReturnStatement[371,383]
            argument: Identifier[378,382] name="step"
      body[1]: ReturnStatement[388,405]
        argument: CallExpression[395,404]
          callee: Identifier[395,400] name="inner"
          arguments: Literal[401,403] value=10 raw="10"
  body[5]: ExpressionStatement[408,429]
    expression: CallExpression[408,428]
      callee: MemberExpression[408,419]
        object: Identifier[408,415] name="console"
        property: Identifier[416,419] name="log"
      arguments: CallExpression[420,427]
        callee: Identifier[420,425] name="outer"
  body[6]: FunctionDeclaration[501,557]
    id: Identifier[510,515] name="twice"
    params: Identifier[516,521] name="value"
    body: BlockStatement[523,557]
      body[0]: ExpressionStatement[526,534]
        expression: UpdateExpression[526,533] operator="++"
          argument: Identifier[526,531] name="value"
      body[1]: ExpressionStatement[536,555]
        expression: CallExpression[536,554]
          callee: MemberExpression[536,547]
            object: Identifier[536,543] name="console"
            property: Identifier[544,547] name="log"
          arguments: Identifier[548,553] name="value"
  body[7]: ExpressionStatement[558,567]
    expression: CallExpression[558,566]
      callee: Identifier[558,563] name="twice"
      arguments: Literal[564,565] value=1 raw="1"
  body[8]: ExpressionStatement[568,577]
    expression: CallExpression[568,576]
      callee: Identifier[568,573] name="twice"
      arguments: Literal[574,575] value=2 raw="2"
  body[9]: FunctionDeclaration[578,635]
    id: Identifier[587,593] name="spread"
    params: Identifier[594,599] name="value"
    body: BlockStatement[601,635]
      body[0]: ExpressionStatement[604,612]
        expression: UpdateExpression[604,611] operator="++"
          argument: Identifier[604,609] name="value"
      body[1]: ExpressionStatement[614,633]
        expression: CallExpression[614,632]
          callee: MemberExpression[614,625]
            object: Identifier[614,621] name="console"
            property: Identifier[622,625] name="log"
          arguments: Identifier[626,631] name="value"
  body[10]: ExpressionStatement[636,660]
    expression: CallExpression[636,659]
      callee: MemberExpression[636,648]
        object: Identifier[636,642] name="spread"
        property: Identifier[643,648] name="apply"
      arguments[0]: Literal[649,653] raw="null"
      arguments[1]: ArrayExpression[655,658]
        elements: Literal[656,657] value=5 raw="5"
  body[11]: FunctionDeclaration[661,732]
    id: Identifier[670,676] name="mapped"
    params: Identifier[677,682] name="value"
    body: BlockStatement[684,732]
      body[0]: ExpressionStatement[687,695]
        expression: UpdateExpression[687,694] operator="++"
          argument: Identifier[687,692] name="value"
      body[1]: ExpressionStatement[697,730]
        expression: CallExpression[697,729]
          callee: MemberExpression[697,708]
            object: Identifier[697,704] name="console"
            property: Identifier[705,708] name="log"
          arguments[0]: Identifier[709,714] name="value"
          arguments[1]: MemberExpression[716,728] computed
            object: Identifier[716,725] name="arguments"
            property: Literal[726,727] value=0 raw="0"
  body[12]: ExpressionStatement[733,743]
    expression: CallExpression[733,742]
      callee: Identifier[733,739] name="mapped"
      arguments: Literal[740,741] value=7 raw="7"
  body[13]: FunctionDeclaration[744,801]
    id: Identifier[753,759] name="looped"
    params: Identifier[760,765] name="value"
    body: BlockStatement[767,801]
      body[0]: ExpressionStatement[770,778]
        expression: UpdateExpression[770,777] operator="++"
          argument: Identifier[770,775] name="value"
      body[1]: ExpressionStatement[780,799]
        expression: CallExpression[780,798]
          callee: MemberExpression[780,791]
            object: Identifier[780,787] name="console"
            property: Identifier[788,791] name="log"
          arguments: Identifier[792,797] name="value"
  body[14]: ForStatement[802,840]
    init: VariableDeclaration[807,816] kind="var"
      declarations: VariableDeclarator[811,816]
        id: Identifier[811,812] name="i"
        init: Literal[815,816] value=0 raw="0"
    test: BinaryExpression[818,823] operator="<"
      left: Identifier[818,819] name="i"
      right: Literal[822,823] value=2 raw="2"
    update: UpdateExpression[825,828] operator="++"
      argument: Identifier[825,826] name="i"
    body: ExpressionStatement[830,840]
      expression: CallExpression[830,839]
        callee: Identifier[830,836] name="looped"
        arguments: Identifier[837,838] name="i"
```

## prints {"mode":"beautify"}: code

```
function bumped(count) {
  count++;
  console.log(count * 1);
}
bumped(2);
function added(text, more) {
  text = text + "b";
  more += 1;
  console.log(text, more);
}
added("a", 4);
function outer() {
  function inner(step) {
    step--;
    return step;
  }
  return inner(10);
}
console.log(outer());
function twice(value) {
  value++;
  console.log(value);
}
twice(1);
twice(2);
function spread(value) {
  value++;
  console.log(value);
}
spread.apply(null, [5]);
function mapped(value) {
  value++;
  console.log(value, arguments[0]);
}
mapped(7);
function looped(value) {
  value++;
  console.log(value);
}
for (var i = 0; i < 2; i++) looped(i);
```

## prints {"mode":"minify"}: code

```
function bumped(count){count++;console.log(count*1)}bumped(2);function added(text,more){text=text+"b";more+=1;console.log(text,more)}added("a",4);function outer(){function inner(step){step--;return step}return inner(10)}console.log(outer());function twice(value){value++;console.log(value)}twice(1);twice(2);function spread(value){value++;console.log(value)}spread.apply(null,[5]);function mapped(value){value++;console.log(value,arguments[0])}mapped(7);function looped(value){value++;console.log(value)}for(var i=0;i<2;i++)looped(i);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3),console.log("ab",5),console.log(function(step){return--step}(10));function twice(value){value++,console.log(value)}twice(1),twice(2),function(value){value++,console.log(value)}.apply(null,[5]),function(value){value++,console.log(value,arguments[0])}(7);function looped(value){value++,console.log(value)}for(var i=0;i<2;i++)looped(i);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function bumped(count){count++,console.log(count*1)}bumped(2);function added(text,more){text+="b",more+=1,console.log(text,more)}added("a",4);function outer(){return function(step){return--step}(10)}console.log(outer());function twice(value){value++,console.log(value)}twice(1),twice(2);function spread(value){value++,console.log(value)}spread.apply(null,[5]);function mapped(value){value++,console.log(value,arguments[0])}mapped(7);function looped(value){value++,console.log(value)}for(var i=0;i<2;i++)looped(i);
```

## prints {"mode":"copy"}: code

```
// A declaration whose one read is a call takes what the call passes for a
// parameter it writes, as a function written at its call does.
function bumped(count) {
	count++;
	console.log(count * 1);
}
bumped(2);
function added(text, more) {
	text = text + "b";
	more += 1;
	console.log(text, more);
}
added("a", 4);
function outer() {
	function inner(step) {
		step--;
		return step;
	}
	return inner(10);
}
console.log(outer());
// Each read of its name, a spread or `arguments` keeps the parameter.
function twice(value) {
	value++;
	console.log(value);
}
twice(1);
twice(2);
function spread(value) {
	value++;
	console.log(value);
}
spread.apply(null, [5]);
function mapped(value) {
	value++;
	console.log(value, arguments[0]);
}
mapped(7);
function looped(value) {
	value++;
	console.log(value);
}
for (var i = 0; i < 2; i++) looped(i);

```
