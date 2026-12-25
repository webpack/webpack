## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] name[17,21] :[21,22] false[23,28] ,[28,29] name[30,33] :[33,34] name[35,42] .[42,43] name[43,46] }[47,48] ;[48,49] function[50,58] name[59,63] ([63,64] name[64,70] ,[70,71] name[72,78] )[78,79] {[80,81] if[83,85] ([86,87] name[87,93] .[93,94] name[94,98] )[98,99] {[100,101] name[104,110] .[110,111] name[111,114] ([114,115] name[115,121] [[121,122] num[122,123] ][123,124] )[124,125] ;[125,126] return[129,135] ;[135,136] }[138,139] for[141,144] ([145,146] const[146,151] name[152,157] name[158,160] name[161,167] )[167,168] name[169,175] .[175,176] name[176,179] ([179,180] name[180,185] )[185,186] ;[186,187] }[188,189] function[190,198] name[199,202] ([202,203] name[203,209] ,[209,210] name[211,216] )[216,217] {[218,219] if[221,223] ([224,225] name[225,231] .[231,232] name[232,236] )[236,237] {[238,239] name[242,248] .[248,249] name[249,252] ([252,253] name[253,258] .[258,259] name[259,261] )[261,262] ;[262,263] return[266,272] ;[272,273] }[275,276] name[278,284] .[284,285] name[285,288] ([288,289] name[289,294] .[294,295] name[295,297] +/-[298,299] num[300,301] )[301,302] ;[302,303] }[304,305] function[306,314] name[315,320] ([320,321] name[321,327] ,[327,328] name[329,334] )[334,335] {[336,337] if[339,341] ([342,343] name[343,348] .[348,349] name[349,356] ([356,357] name[357,362] .[362,363] name[363,367] )[367,368] )[368,369] {[370,371] name[374,378] ([378,379] name[379,385] ,[385,386] name[387,392] .[392,393] name[393,397] )[397,398] ;[398,399] return[402,408] ;[408,409] }[411,412] name[414,417] ([417,418] name[418,424] ,[424,425] name[426,431] )[431,432] ;[432,433] }[434,435] name[436,441] ([441,442] name[442,448] ,[448,449] {[450,451] name[452,456] :[456,457] [[458,459] num[459,460] ,[460,461] num[462,463] ][463,464] }[465,466] )[466,467] ;[467,468] name[469,474] ([474,475] name[475,481] ,[481,482] {[483,484] name[485,487] :[487,488] num[489,490] }[491,492] )[492,493] ;[493,494] function[496,504] name[505,509] ([509,510] name[510,515] )[515,516] {[517,518] if[520,522] ([523,524] name[524,529] )[529,530] {[531,532] name[535,542] .[542,543] name[543,546] ([546,547] string[547,555|548,554]="before" )[555,556] ;[556,557] return[560,566] name[567,574] .[574,575] name[575,578] ([578,579] string[579,587|580,586]="return" )[587,588] ;[588,589] }[591,592] name[594,601] .[601,602] name[602,605] ([605,606] string[606,612|607,611]="rest" )[612,613] ;[613,614] }[615,616] name[617,621] ([621,622] true[622,626] )[626,627] ;[627,628] name[629,633] ([633,634] false[634,639] )[639,640] ;[640,641] const[643,648] name[649,655] =[656,657] {[658,659] name[660,665] :[665,666] name[667,674] .[674,675] name[675,678] }[679,680] ;[680,681] function[682,690] name[691,701] ([701,702] name[702,708] ,[708,709] name[710,716] )[716,717] {[718,719] name[721,724] name[725,731] =[732,733] name[734,740] +/-[741,742] num[743,744] ;[744,745] name[747,753] .[753,754] name[754,759] ([759,760] name[760,766] )[766,767] ;[767,768] }[769,770] function[771,779] name[780,785] ([785,786] name[786,792] ,[792,793] name[794,800] )[800,801] {[802,803] if[805,807] ([808,809] name[809,815] </>/<=/>=[816,817] num[818,819] )[819,820] {[821,822] name[825,835] ([835,836] name[836,842] ,[842,843] name[844,850] )[850,851] ;[851,852] return[855,861] ;[861,862] }[864,865] name[867,873] .[873,874] name[874,879] ([879,880] name[880,886] )[886,887] ;[887,888] }[889,890] name[891,896] ([896,897] name[897,903] ,[903,904] num[905,906] )[906,907] ;[907,908] name[909,914] ([914,915] name[915,921] ,[921,922] num[923,924] )[924,925] ;[925,926] end=927
```

## parses: tree

```
Program[0,927] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,12] name="output"
      init: ObjectExpression[15,48]
        properties[0]: Property[17,28] kind="init"
          key: Identifier[17,21] name="fast"
          value: Literal[23,28] value=false raw="false"
        properties[1]: Property[30,46] kind="init"
          key: Identifier[30,33] name="log"
          value: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
  body[1]: FunctionDeclaration[50,189]
    id: Identifier[59,63] name="many"
    params[0]: Identifier[64,70] name="target"
    params[1]: Identifier[72,78] name="values"
    body: BlockStatement[80,189]
      body[0]: IfStatement[83,139]
        test: MemberExpression[87,98]
          object: Identifier[87,93] name="target"
          property: Identifier[94,98] name="fast"
        consequent: BlockStatement[100,139]
          body[0]: ExpressionStatement[104,126]
            expression: CallExpression[104,125]
              callee: MemberExpression[104,114]
                object: Identifier[104,110] name="target"
                property: Identifier[111,114] name="log"
              arguments: MemberExpression[115,124] computed
                object: Identifier[115,121] name="values"
                property: Literal[122,123] value=0 raw="0"
          body[1]: ReturnStatement[129,136]
      body[1]: ForOfStatement[141,187]
        left: VariableDeclaration[146,157] kind="const"
          declarations: VariableDeclarator[152,157]
            id: Identifier[152,157] name="value"
        right: Identifier[161,167] name="values"
        body: ExpressionStatement[169,187]
          expression: CallExpression[169,186]
            callee: MemberExpression[169,179]
              object: Identifier[169,175] name="target"
              property: Identifier[176,179] name="log"
            arguments: Identifier[180,185] name="value"
  body[2]: FunctionDeclaration[190,305]
    id: Identifier[199,202] name="one"
    params[0]: Identifier[203,209] name="target"
    params[1]: Identifier[211,216] name="value"
    body: BlockStatement[218,305]
      body[0]: IfStatement[221,276]
        test: MemberExpression[225,236]
          object: Identifier[225,231] name="target"
          property: Identifier[232,236] name="fast"
        consequent: BlockStatement[238,276]
          body[0]: ExpressionStatement[242,263]
            expression: CallExpression[242,262]
              callee: MemberExpression[242,252]
                object: Identifier[242,248] name="target"
                property: Identifier[249,252] name="log"
              arguments: MemberExpression[253,261]
                object: Identifier[253,258] name="value"
                property: Identifier[259,261] name="id"
          body[1]: ReturnStatement[266,273]
      body[1]: ExpressionStatement[278,303]
        expression: CallExpression[278,302]
          callee: MemberExpression[278,288]
            object: Identifier[278,284] name="target"
            property: Identifier[285,288] name="log"
          arguments: BinaryExpression[289,301] operator="+"
            left: MemberExpression[289,297]
              object: Identifier[289,294] name="value"
              property: Identifier[295,297] name="id"
            right: Literal[300,301] value=1 raw="1"
  body[3]: FunctionDeclaration[306,435]
    id: Identifier[315,320] name="write"
    params[0]: Identifier[321,327] name="target"
    params[1]: Identifier[329,334] name="value"
    body: BlockStatement[336,435]
      body[0]: IfStatement[339,412]
        test: CallExpression[343,368]
          callee: MemberExpression[343,356]
            object: Identifier[343,348] name="Array"
            property: Identifier[349,356] name="isArray"
          arguments: MemberExpression[357,367]
            object: Identifier[357,362] name="value"
            property: Identifier[363,367] name="data"
        consequent: BlockStatement[370,412]
          body[0]: ExpressionStatement[374,399]
            expression: CallExpression[374,398]
              callee: Identifier[374,378] name="many"
              arguments[0]: Identifier[379,385] name="target"
              arguments[1]: MemberExpression[387,397]
                object: Identifier[387,392] name="value"
                property: Identifier[393,397] name="data"
          body[1]: ReturnStatement[402,409]
      body[1]: ExpressionStatement[414,433]
        expression: CallExpression[414,432]
          callee: Identifier[414,417] name="one"
          arguments[0]: Identifier[418,424] name="target"
          arguments[1]: Identifier[426,431] name="value"
  body[4]: ExpressionStatement[436,468]
    expression: CallExpression[436,467]
      callee: Identifier[436,441] name="write"
      arguments[0]: Identifier[442,448] name="output"
      arguments[1]: ObjectExpression[450,466]
        properties: Property[452,464] kind="init"
          key: Identifier[452,456] name="data"
          value: ArrayExpression[458,464]
            elements[0]: Literal[459,460] value=1 raw="1"
            elements[1]: Literal[462,463] value=2 raw="2"
  body[5]: ExpressionStatement[469,494]
    expression: CallExpression[469,493]
      callee: Identifier[469,474] name="write"
      arguments[0]: Identifier[475,481] name="output"
      arguments[1]: ObjectExpression[483,492]
        properties: Property[485,490] kind="init"
          key: Identifier[485,487] name="id"
          value: Literal[489,490] value=5 raw="5"
  body[6]: FunctionDeclaration[496,616]
    id: Identifier[505,509] name="keep"
    params: Identifier[510,515] name="value"
    body: BlockStatement[517,616]
      body[0]: IfStatement[520,592]
        test: Identifier[524,529] name="value"
        consequent: BlockStatement[531,592]
          body[0]: ExpressionStatement[535,557]
            expression: CallExpression[535,556]
              callee: MemberExpression[535,546]
                object: Identifier[535,542] name="console"
                property: Identifier[543,546] name="log"
              arguments: Literal[547,555] value="before" raw="\"before\""
          body[1]: ReturnStatement[560,589]
            argument: CallExpression[567,588]
              callee: MemberExpression[567,578]
                object: Identifier[567,574] name="console"
                property: Identifier[575,578] name="log"
              arguments: Literal[579,587] value="return" raw="\"return\""
      body[1]: ExpressionStatement[594,614]
        expression: CallExpression[594,613]
          callee: MemberExpression[594,605]
            object: Identifier[594,601] name="console"
            property: Identifier[602,605] name="log"
          arguments: Literal[606,612] value="rest" raw="\"rest\""
  body[7]: ExpressionStatement[617,628]
    expression: CallExpression[617,627]
      callee: Identifier[617,621] name="keep"
      arguments: Literal[622,626] value=true raw="true"
  body[8]: ExpressionStatement[629,641]
    expression: CallExpression[629,640]
      callee: Identifier[629,633] name="keep"
      arguments: Literal[634,639] value=false raw="false"
  body[9]: VariableDeclaration[643,681] kind="const"
    declarations: VariableDeclarator[649,680]
      id: Identifier[649,655] name="report"
      init: ObjectExpression[658,680]
        properties: Property[660,678] kind="init"
          key: Identifier[660,665] name="write"
          value: MemberExpression[667,678]
            object: Identifier[667,674] name="console"
            property: Identifier[675,678] name="log"
  body[10]: FunctionDeclaration[682,770]
    id: Identifier[691,701] name="calculates"
    params[0]: Identifier[702,708] name="target"
    params[1]: Identifier[710,716] name="number"
    body: BlockStatement[718,770]
      body[0]: VariableDeclaration[721,745] kind="let"
        declarations: VariableDeclarator[725,744]
          id: Identifier[725,731] name="result"
          init: BinaryExpression[734,744] operator="+"
            left: Identifier[734,740] name="number"
            right: Literal[743,744] value=1 raw="1"
      body[1]: ExpressionStatement[747,768]
        expression: CallExpression[747,767]
          callee: MemberExpression[747,759]
            object: Identifier[747,753] name="target"
            property: Identifier[754,759] name="write"
          arguments: Identifier[760,766] name="result"
  body[11]: FunctionDeclaration[771,890]
    id: Identifier[780,785] name="trace"
    params[0]: Identifier[786,792] name="target"
    params[1]: Identifier[794,800] name="number"
    body: BlockStatement[802,890]
      body[0]: IfStatement[805,865]
        test: BinaryExpression[809,819] operator=">"
          left: Identifier[809,815] name="number"
          right: Literal[818,819] value=1 raw="1"
        consequent: BlockStatement[821,865]
          body[0]: ExpressionStatement[825,852]
            expression: CallExpression[825,851]
              callee: Identifier[825,835] name="calculates"
              arguments[0]: Identifier[836,842] name="target"
              arguments[1]: Identifier[844,850] name="number"
          body[1]: ReturnStatement[855,862]
      body[1]: ExpressionStatement[867,888]
        expression: CallExpression[867,887]
          callee: MemberExpression[867,879]
            object: Identifier[867,873] name="target"
            property: Identifier[874,879] name="write"
          arguments: Identifier[880,886] name="number"
  body[12]: ExpressionStatement[891,908]
    expression: CallExpression[891,907]
      callee: Identifier[891,896] name="trace"
      arguments[0]: Identifier[897,903] name="report"
      arguments[1]: Literal[905,906] value=0 raw="0"
  body[13]: ExpressionStatement[909,926]
    expression: CallExpression[909,925]
      callee: Identifier[909,914] name="trace"
      arguments[0]: Identifier[915,921] name="report"
      arguments[1]: Literal[923,924] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const output = { fast: false, log: console.log };
function many(target, values) {
  if (target.fast) {
    target.log(values[0]);
    return;
  }
  for (const value of values) target.log(value);
}
function one(target, value) {
  if (target.fast) {
    target.log(value.id);
    return;
  }
  target.log(value.id + 1);
}
function write(target, value) {
  if (Array.isArray(value.data)) {
    many(target, value.data);
    return;
  }
  one(target, value);
}
write(output, { data: [1, 2] });
write(output, { id: 5 });

function keep(value) {
  if (value) {
    console.log("before");
    return console.log("return");
  }
  console.log("rest");
}
keep(true);
keep(false);

const report = { write: console.log };
function calculates(target, number) {
  let result = number + 1;
  target.write(result);
}
function trace(target, number) {
  if (number > 1) {
    calculates(target, number);
    return;
  }
  target.write(number);
}
trace(report, 0);
trace(report, 3);
```

## prints {"mode":"minify"}: code

```
const output={fast:false,log:console.log};function many(target,values){if(target.fast){target.log(values[0]);return}for(const value of values)target.log(value)}function one(target,value){if(target.fast){target.log(value.id);return}target.log(value.id+1)}function write(target,value){if(Array.isArray(value.data)){many(target,value.data);return}one(target,value)}write(output,{data:[1,2]});write(output,{id:5});function keep(value){if(value){console.log("before");return console.log("return")}console.log("rest")}keep(true);keep(false);const report={write:console.log};function calculates(target,number){let result=number+1;target.write(result)}function trace(target,number){if(number>1){calculates(target,number);return}target.write(number)}trace(report,0);trace(report,3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const output={fast:!1,log:console.log};function many(target,values){if(target.fast)target.log(values[0]);else for(let value of values)target.log(value)}function one(target,value){target.fast?target.log(value.id):target.log(value.id+1)}function write(target,value){Array.isArray(value.data)?many(target,value.data):one(target,value)}write(output,{data:[1,2]}),write(output,{id:5});function keep(value){if(value)return console.log("before"),console.log("return");console.log("rest")}keep(!0),keep(!1);const report={write:console.log};function calculates(target,number){let result=number+1;target.write(result)}function trace(target,number){number>1?calculates(target,number):target.write(number)}trace(report,0),trace(report,3);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const output={fast:!1,log:console.log};function many(e,t){if(e.fast)e.log(t[0]);else for(let r of t)e.log(r)}function one(e,t){e.fast?e.log(t.id):e.log(t.id+1)}function write(e,t){Array.isArray(t.data)?many(e,t.data):one(e,t)}write(output,{data:[1,2]}),write(output,{id:5});function keep(e){if(e)return console.log("before"),console.log("return");console.log("rest")}keep(!0),keep(!1);const report={write:console.log};function calculates(e,t){let r=t+1;e.write(r)}function trace(e,t){t>1?calculates(e,t):e.write(t)}trace(report,0),trace(report,3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let output={fast:!1,log:console.log};function write(target,value){if(Array.isArray(value.data))!function(target,values){if(target.fast)target.log(values[0]);else for(let value of values)target.log(value)}(target,value.data);else!function(target,value){target.fast?target.log(value.id):target.log(value.id+1)}(target,value)}write(output,{data:[1,2]}),write(output,{id:5});function keep(value){if(value)return console.log("before"),console.log("return");console.log("rest")}keep(!0),keep(!1);let report={write:console.log};function trace(target,number){if(number>1){let result=number+1;target.write(result)}else target.write(number)}trace(report,0),trace(report,3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let e={fast:!1,log:console.log};function t(e,t){if(Array.isArray(t.data))!function(e,t){if(e.fast)e.log(t[0]);else for(let r of t)e.log(r)}(e,t.data);else!function(e,t){e.fast?e.log(t.id):e.log(t.id+1)}(e,t)}t(e,{data:[1,2]}),t(e,{id:5});function r(e){if(e)return console.log("before"),console.log("return");console.log("rest")}r(!0),r(!1);let a={write:console.log};function u(e,t){t>1?function(e,t){let r=t+1;e.write(r)}(e,t):e.write(t)}u(a,0),u(a,3);
```

## prints {"mode":"copy"}: code

```
const output = { fast: false, log: console.log };
function many(target, values) {
	if (target.fast) {
		target.log(values[0]);
		return;
	}
	for (const value of values) target.log(value);
}
function one(target, value) {
	if (target.fast) {
		target.log(value.id);
		return;
	}
	target.log(value.id + 1);
}
function write(target, value) {
	if (Array.isArray(value.data)) {
		many(target, value.data);
		return;
	}
	one(target, value);
}
write(output, { data: [1, 2] });
write(output, { id: 5 });

function keep(value) {
	if (value) {
		console.log("before");
		return console.log("return");
	}
	console.log("rest");
}
keep(true);
keep(false);

const report = { write: console.log };
function calculates(target, number) {
	let result = number + 1;
	target.write(result);
}
function trace(target, number) {
	if (number > 1) {
		calculates(target, number);
		return;
	}
	target.write(number);
}
trace(report, 0);
trace(report, 3);

```
