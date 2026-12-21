## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] name[25,30] .[30,31] name[31,35] ([35,36] name[36,41] )[41,42] ;[42,43] return[45,51] {[52,53] name[54,59] }[60,61] ;[61,62] }[63,64] var[65,68] name[69,74] =[75,76] [[77,78] ][78,79] ;[79,80] comment[81,159|83,159|81,83]// name[160,170] .[170,171] name[171,176] =[177,178] function[179,187] ([188,189] name[189,195] ,[195,196] name[197,206] )[206,207] {[208,209] const[211,216] name[217,220] =[221,222] ([223,224] ([224,225] name[225,231] ,[231,232] name[233,237] )[237,238] =>[239,241] ([244,245] ([245,246] name[246,252] ,[252,253] name[254,260] )[260,261] =>[262,264] [[265,266] name[266,272] ,[272,273] name[274,280] ][280,281] )[281,282] ([282,283] name[283,289] ,[289,290] name[291,295] )[295,296] )[296,297] ([297,298] name[301,310] .[310,311] name[311,317] ,[317,318] name[321,327] )[329,330] ;[330,331] return[333,339] name[340,343] ;[343,344] }[345,346] ;[346,347] comment[348,419|350,419|348,350]// name[420,430] .[430,431] name[431,440] =[441,442] function[443,451] ([452,453] name[453,458] )[458,459] {[460,461] return[463,469] ([470,471] ([471,472] name[472,477] )[477,478] =>[479,481] [[482,483] name[483,488] ][488,489] )[489,490] ([490,491] ([494,495] ([495,496] name[496,502] )[502,503] =>[504,506] ([507,508] ([508,509] name[509,514] )[514,515] =>[516,518] [[519,520] name[520,525] ][525,526] )[526,527] ([527,528] name[528,534] )[534,535] )[535,536] ([536,537] ([537,538] ([538,539] name[539,540] )[540,541] =>[542,544] [[545,546] name[546,547] ][547,548] )[548,549] ([549,550] name[550,555] .[555,556] name[556,557] )[557,558] )[558,559] )[561,562] ;[562,563] }[564,565] ;[565,566] comment[567,642|569,642|567,569]// name[643,653] .[653,654] name[654,661] =[662,663] function[664,672] ([673,674] name[674,679] )[679,680] {[681,682] const[684,689] name[690,694] =[695,696] ([697,698] name[698,703] )[703,704] =>[705,707] [[708,709] name[709,714] ][714,715] ;[715,716] function[718,726] name[727,731] ([731,732] name[732,737] )[737,738] {[739,740] return[743,749] {[750,751] name[752,753] :[753,754] name[755,760] ,[760,761] name[762,763] :[763,764] name[765,770] }[771,772] ;[772,773] }[775,776] return[778,784] ([785,786] ([786,787] name[787,792] )[792,793] =>[794,796] name[797,801] ([801,802] name[802,806] ([806,807] name[807,812] )[812,813] )[813,814] )[814,815] ([815,816] name[816,821] ([821,822] name[822,827] )[827,828] )[828,829] ;[829,830] }[831,832] ;[832,833] name[834,841] .[841,842] name[842,845] ([845,846] name[848,852] .[852,853] name[853,862] ([862,863] [[863,864] name[867,877] .[877,878] name[878,883] ([883,884] num[884,885] ,[885,886] {[887,888] name[889,895] :[895,896] num[897,898] }[899,900] )[900,901] ,[901,902] name[905,915] .[915,916] name[916,925] ([925,926] {[926,927] name[928,929] :[929,930] num[931,932] }[933,934] )[934,935] ,[935,936] name[939,949] .[949,950] name[950,957] ([957,958] num[958,959] )[959,960] ,[960,961] name[964,969] ][971,972] )[972,973] )[974,975] ;[975,976] end=977
```

## parses: tree

```
Program[0,977] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,14] name="track"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,64]
      body[0]: ExpressionStatement[25,43]
        expression: CallExpression[25,42]
          callee: MemberExpression[25,35]
            object: Identifier[25,30] name="order"
            property: Identifier[31,35] name="push"
          arguments: Identifier[36,41] name="value"
      body[1]: ReturnStatement[45,62]
        argument: ObjectExpression[52,61]
          properties: Property[54,59] shorthand kind="init"
            key: Identifier[54,59] name="value"
            value: Identifier[54,59] name="value"
  body[1]: VariableDeclaration[65,80] kind="var"
    declarations: VariableDeclarator[69,79]
      id: Identifier[69,74] name="order"
      init: ArrayExpression[77,79]
  body[2]: ExpressionStatement[160,347]
    expression: AssignmentExpression[160,346] operator="="
      left: MemberExpression[160,176]
        object: Identifier[160,170] name="globalThis"
        property: Identifier[171,176] name="place"
      right: FunctionExpression[179,346]
        params[0]: Identifier[189,195] name="origin"
        params[1]: Identifier[197,206] name="anchoring"
        body: BlockStatement[208,346]
          body[0]: VariableDeclaration[211,331] kind="const"
            declarations: VariableDeclarator[217,330]
              id: Identifier[217,220] name="box"
              init: CallExpression[223,330]
                callee: ArrowFunctionExpression[224,296] expression
                  params[0]: Identifier[225,231] name="corner"
                  params[1]: Identifier[233,237] name="from"
                  body: CallExpression[244,296]
                    callee: ArrowFunctionExpression[245,281] expression
                      params[0]: Identifier[246,252] name="corner"
                      params[1]: Identifier[254,260] name="origin"
                      body: ArrayExpression[265,281]
                        elements[0]: Identifier[266,272] name="corner"
                        elements[1]: Identifier[274,280] name="origin"
                    arguments[0]: Identifier[283,289] name="corner"
                    arguments[1]: Identifier[291,295] name="from"
                arguments[0]: MemberExpression[301,317]
                  object: Identifier[301,310] name="anchoring"
                  property: Identifier[311,317] name="corner"
                arguments[1]: Identifier[321,327] name="origin"
          body[1]: ReturnStatement[333,344]
            argument: Identifier[340,343] name="box"
  body[3]: ExpressionStatement[420,566]
    expression: AssignmentExpression[420,565] operator="="
      left: MemberExpression[420,440]
        object: Identifier[420,430] name="globalThis"
        property: Identifier[431,440] name="collapsed"
      right: FunctionExpression[443,565]
        params: Identifier[453,458] name="point"
        body: BlockStatement[460,565]
          body: ReturnStatement[463,563]
            argument: CallExpression[470,562]
              callee: ArrowFunctionExpression[471,489] expression
                params: Identifier[472,477] name="outer"
                body: ArrayExpression[482,489]
                  elements: Identifier[483,488] name="outer"
              arguments: CallExpression[494,559]
                callee: ArrowFunctionExpression[495,535] expression
                  params: Identifier[496,502] name="passed"
                  body: CallExpression[507,535]
                    callee: ArrowFunctionExpression[508,526] expression
                      params: Identifier[509,514] name="value"
                      body: ArrayExpression[519,526]
                        elements: Identifier[520,525] name="value"
                    arguments: Identifier[528,534] name="passed"
                arguments: CallExpression[537,558]
                  callee: ArrowFunctionExpression[538,548] expression
                    params: Identifier[539,540] name="z"
                    body: ArrayExpression[545,548]
                      elements: Identifier[546,547] name="z"
                  arguments: MemberExpression[550,557]
                    object: Identifier[550,555] name="point"
                    property: Identifier[556,557] name="x"
  body[4]: ExpressionStatement[643,833]
    expression: AssignmentExpression[643,832] operator="="
      left: MemberExpression[643,661]
        object: Identifier[643,653] name="globalThis"
        property: Identifier[654,661] name="wrapped"
      right: FunctionExpression[664,832]
        params: Identifier[674,679] name="point"
        body: BlockStatement[681,832]
          body[0]: VariableDeclaration[684,716] kind="const"
            declarations: VariableDeclarator[690,715]
              id: Identifier[690,694] name="read"
              init: ArrowFunctionExpression[697,715] expression
                params: Identifier[698,703] name="value"
                body: ArrayExpression[708,715]
                  elements: Identifier[709,714] name="value"
          body[1]: FunctionDeclaration[718,776]
            id: Identifier[727,731] name="wrap"
            params: Identifier[732,737] name="value"
            body: BlockStatement[739,776]
              body: ReturnStatement[743,773]
                argument: ObjectExpression[750,772]
                  properties[0]: Property[752,760] kind="init"
                    key: Identifier[752,753] name="x"
                    value: Identifier[755,760] name="value"
                  properties[1]: Property[762,770] kind="init"
                    key: Identifier[762,763] name="y"
                    value: Identifier[765,770] name="value"
          body[2]: ReturnStatement[778,830]
            argument: CallExpression[785,829]
              callee: ArrowFunctionExpression[786,814] expression
                params: Identifier[787,792] name="outer"
                body: CallExpression[797,814]
                  callee: Identifier[797,801] name="read"
                  arguments: CallExpression[802,813]
                    callee: Identifier[802,806] name="wrap"
                    arguments: Identifier[807,812] name="outer"
              arguments: CallExpression[816,828]
                callee: Identifier[816,821] name="track"
                arguments: Identifier[822,827] name="point"
  body[5]: ExpressionStatement[834,976]
    expression: CallExpression[834,975]
      callee: MemberExpression[834,845]
        object: Identifier[834,841] name="console"
        property: Identifier[842,845] name="log"
      arguments: CallExpression[848,973]
        callee: MemberExpression[848,862]
          object: Identifier[848,852] name="JSON"
          property: Identifier[853,862] name="stringify"
        arguments: ArrayExpression[863,972]
          elements[0]: CallExpression[867,901]
            callee: MemberExpression[867,883]
              object: Identifier[867,877] name="globalThis"
              property: Identifier[878,883] name="place"
            arguments[0]: Literal[884,885] value=1 raw="1"
            arguments[1]: ObjectExpression[887,900]
              properties: Property[889,898] kind="init"
                key: Identifier[889,895] name="corner"
                value: Literal[897,898] value=2 raw="2"
          elements[1]: CallExpression[905,935]
            callee: MemberExpression[905,925]
              object: Identifier[905,915] name="globalThis"
              property: Identifier[916,925] name="collapsed"
            arguments: ObjectExpression[926,934]
              properties: Property[928,932] kind="init"
                key: Identifier[928,929] name="x"
                value: Literal[931,932] value=4 raw="4"
          elements[2]: CallExpression[939,960]
            callee: MemberExpression[939,957]
              object: Identifier[939,949] name="globalThis"
              property: Identifier[950,957] name="wrapped"
            arguments: Literal[958,959] value=5 raw="5"
          elements[3]: Identifier[964,969] name="order"
```

## prints {"mode":"beautify"}: code

```
function track(value) {
  order.push(value);
  return { value: value };
}
var order = [];
globalThis.place = function (origin, anchoring) {
  const box =
    ((corner, from) => ((corner, origin) => [corner, origin])(corner, from))(
      anchoring.corner,
      origin
    );
  return box;
};
globalThis.collapsed = function (point) {
  return ((outer) => [outer])(
    ((passed) => ((value) => [value])(passed))(((z) => [z])(point.x))
  );
};
globalThis.wrapped = function (point) {
  const read = (value) => [value];
  function wrap(value) {
    return { x: value, y: value };
  }
  return ((outer) => read(wrap(outer)))(track(point));
};
console.log(
  JSON.stringify(
    [
      globalThis.place(1, { corner: 2 }),
      globalThis.collapsed({ x: 4 }),
      globalThis.wrapped(5),
      order
    ]
  )
);
```

## prints {"mode":"minify"}: code

```
function track(value){order.push(value);return{value:value}}var order=[];globalThis.place=function(origin,anchoring){const box=((corner,from)=>((corner,origin)=>[corner,origin])(corner,from))(anchoring.corner,origin);return box};globalThis.collapsed=function(point){return(outer=>[outer])((passed=>(value=>[value])(passed))((z=>[z])(point.x)))};globalThis.wrapped=function(point){const read=value=>[value];function wrap(value){return{x:value,y:value}}return(outer=>read(wrap(outer)))(track(point))};console.log(JSON.stringify([globalThis.place(1,{corner:2}),globalThis.collapsed({x:4}),globalThis.wrapped(5),order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
var order=[];globalThis.place=function(origin,anchoring){return[anchoring.corner,origin]},globalThis.collapsed=function(point){return[[[point.x]]]},globalThis.wrapped=function(point){return[function(value){return{x:value,y:value}}((order.push(point),{value:point}))]},console.log(JSON.stringify([globalThis.place(1,{corner:2}),globalThis.collapsed({x:4}),globalThis.wrapped(5),order]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
var order=[];globalThis.place=function(r,o){return[o.corner,r]},globalThis.collapsed=function(r){return[[[r.x]]]},globalThis.wrapped=function(r){return[function(r){return{x:r,y:r}}((order.push(r),{value:r}))]},console.log(JSON.stringify([globalThis.place(1,{corner:2}),globalThis.collapsed({x:4}),globalThis.wrapped(5),order]));
```

## prints {"mode":"copy"}: code

```
function track(value) {
	order.push(value);
	return { value };
}
var order = [];
// A parameter passed on to an inner function prints the argument moved there.
globalThis.place = function (origin, anchoring) {
	const box = ((corner, from) =>
		((corner, origin) => [corner, origin])(corner, from))(
		anchoring.corner,
		origin
	);
	return box;
};
// The moved argument itself holds a call passing on a collapsed value.
globalThis.collapsed = function (point) {
	return ((outer) => [outer])(
		((passed) => ((value) => [value])(passed))(((z) => [z])(point.x))
	);
};
// The moved argument calls a function moved there, written after the read.
globalThis.wrapped = function (point) {
	const read = (value) => [value];
	function wrap(value) {
		return { x: value, y: value };
	}
	return ((outer) => read(wrap(outer)))(track(point));
};
console.log(
	JSON.stringify([
		globalThis.place(1, { corner: 2 }),
		globalThis.collapsed({ x: 4 }),
		globalThis.wrapped(5),
		order
	])
);

```
