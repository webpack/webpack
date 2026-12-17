## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] )[24,25] {[26,27] name[29,32] name[33,37] ;[37,38] const[40,45] name[46,52] =[53,54] function[55,63] ([64,65] )[65,66] {[67,68] name[71,75] =[76,77] true[78,82] ;[82,83] }[85,86] ;[86,87] if[89,91] ([92,93] !/~[93,94] name[94,98] )[98,99] name[100,107] .[107,108] name[108,111] ([111,112] string[112,129|113,128]="dead expression" )[129,130] ;[130,131] }[132,133] name[134,148] ([148,149] )[149,150] ;[150,151] function[152,160] name[161,176] ([176,177] )[177,178] {[179,180] name[182,185] name[186,190] ;[190,191] function[193,201] name[202,208] ([208,209] )[209,210] {[211,212] name[215,219] =[220,221] true[222,226] ;[226,227] }[229,230] if[232,234] ([235,236] !/~[236,237] name[237,241] )[241,242] name[243,250] .[250,251] name[251,254] ([254,255] string[255,273|256,272]="dead declaration" )[273,274] ;[274,275] }[276,277] name[278,293] ([293,294] )[294,295] ;[295,296] function[297,305] name[306,313] ([313,314] )[314,315] {[316,317] var[319,322] name[323,328] ;[328,329] var[331,334] name[335,341] =[342,343] ([344,345] )[345,346] =>[347,349] {[350,351] name[354,359] ++/--[359,361] ;[361,362] }[364,365] ;[365,366] name[368,375] .[375,376] name[376,379] ([379,380] name[380,385] )[385,386] ;[386,387] }[388,389] name[390,397] ([397,398] )[398,399] ;[399,400] function[401,409] name[410,416] ([416,417] )[417,418] {[419,420] name[422,425] name[426,430] ;[430,431] const[433,438] name[439,442] =[443,444] function[445,453] ([454,455] )[455,456] {[457,458] name[461,465] =[466,467] true[468,472] ;[472,473] }[475,476] ;[476,477] name[479,482] ([482,483] )[483,484] ;[484,485] if[487,489] ([490,491] !/~[491,492] name[492,496] )[496,497] name[498,505] .[505,506] name[506,509] ([509,510] string[510,517|511,516]="never" )[517,518] ;[518,519] name[521,528] .[528,529] name[529,532] ([532,533] name[533,537] )[537,538] ;[538,539] }[540,541] name[542,548] ([548,549] )[549,550] ;[550,551] function[552,560] name[561,567] ([567,568] name[568,571] )[571,572] {[573,574] name[576,579] name[580,584] ;[584,585] function[587,595] name[596,599] ([599,600] )[600,601] {[602,603] name[606,610] =[611,612] true[613,617] ;[617,618] }[620,621] name[623,626] ([626,627] name[627,630] )[630,631] ;[631,632] name[634,641] .[641,642] name[642,645] ([645,646] name[646,650] )[650,651] ;[651,652] }[653,654] name[655,661] ([661,662] ([662,663] name[663,665] )[665,666] =>[667,669] name[670,672] ([672,673] )[673,674] )[674,675] ;[675,676] function[677,685] name[686,697] ([697,698] )[698,699] {[700,701] name[703,706] name[707,711] ;[711,712] const[714,719] name[720,726] =[727,728] ([729,730] )[730,731] =>[732,734] {[735,736] name[739,743] =[744,745] num[746,747] ;[747,748] }[750,751] ;[751,752] name[754,758] =[759,760] num[761,762] ;[762,763] name[765,772] .[772,773] name[773,776] ([776,777] name[777,781] )[781,782] ;[782,783] }[784,785] name[786,797] ([797,798] )[798,799] ;[799,800] end=801
```

## parses: tree

```
Program[0,801] sourceType="module"
  body[0]: FunctionDeclaration[0,133]
    id: Identifier[9,23] name="deadExpression"
    body: BlockStatement[26,133]
      body[0]: VariableDeclaration[29,38] kind="let"
        declarations: VariableDeclarator[33,37]
          id: Identifier[33,37] name="flag"
      body[1]: VariableDeclaration[40,87] kind="const"
        declarations: VariableDeclarator[46,86]
          id: Identifier[46,52] name="unused"
          init: FunctionExpression[55,86]
            body: BlockStatement[67,86]
              body: ExpressionStatement[71,83]
                expression: AssignmentExpression[71,82] operator="="
                  left: Identifier[71,75] name="flag"
                  right: Literal[78,82] value=true raw="true"
      body[2]: IfStatement[89,131]
        test: UnaryExpression[93,98] prefix operator="!"
          argument: Identifier[94,98] name="flag"
        consequent: ExpressionStatement[100,131]
          expression: CallExpression[100,130]
            callee: MemberExpression[100,111]
              object: Identifier[100,107] name="console"
              property: Identifier[108,111] name="log"
            arguments: Literal[112,129] value="dead expression" raw="\"dead expression\""
  body[1]: ExpressionStatement[134,151]
    expression: CallExpression[134,150]
      callee: Identifier[134,148] name="deadExpression"
  body[2]: FunctionDeclaration[152,277]
    id: Identifier[161,176] name="deadDeclaration"
    body: BlockStatement[179,277]
      body[0]: VariableDeclaration[182,191] kind="let"
        declarations: VariableDeclarator[186,190]
          id: Identifier[186,190] name="flag"
      body[1]: FunctionDeclaration[193,230]
        id: Identifier[202,208] name="unused"
        body: BlockStatement[211,230]
          body: ExpressionStatement[215,227]
            expression: AssignmentExpression[215,226] operator="="
              left: Identifier[215,219] name="flag"
              right: Literal[222,226] value=true raw="true"
      body[2]: IfStatement[232,275]
        test: UnaryExpression[236,241] prefix operator="!"
          argument: Identifier[237,241] name="flag"
        consequent: ExpressionStatement[243,275]
          expression: CallExpression[243,274]
            callee: MemberExpression[243,254]
              object: Identifier[243,250] name="console"
              property: Identifier[251,254] name="log"
            arguments: Literal[255,273] value="dead declaration" raw="\"dead declaration\""
  body[3]: ExpressionStatement[278,296]
    expression: CallExpression[278,295]
      callee: Identifier[278,293] name="deadDeclaration"
  body[4]: FunctionDeclaration[297,389]
    id: Identifier[306,313] name="deadVar"
    body: BlockStatement[316,389]
      body[0]: VariableDeclaration[319,329] kind="var"
        declarations: VariableDeclarator[323,328]
          id: Identifier[323,328] name="count"
      body[1]: VariableDeclaration[331,366] kind="var"
        declarations: VariableDeclarator[335,365]
          id: Identifier[335,341] name="unused"
          init: ArrowFunctionExpression[344,365]
            body: BlockStatement[350,365]
              body: ExpressionStatement[354,362]
                expression: UpdateExpression[354,361] operator="++"
                  argument: Identifier[354,359] name="count"
      body[2]: ExpressionStatement[368,387]
        expression: CallExpression[368,386]
          callee: MemberExpression[368,379]
            object: Identifier[368,375] name="console"
            property: Identifier[376,379] name="log"
          arguments: Identifier[380,385] name="count"
  body[5]: ExpressionStatement[390,400]
    expression: CallExpression[390,399]
      callee: Identifier[390,397] name="deadVar"
  body[6]: FunctionDeclaration[401,541]
    id: Identifier[410,416] name="called"
    body: BlockStatement[419,541]
      body[0]: VariableDeclaration[422,431] kind="let"
        declarations: VariableDeclarator[426,430]
          id: Identifier[426,430] name="flag"
      body[1]: VariableDeclaration[433,477] kind="const"
        declarations: VariableDeclarator[439,476]
          id: Identifier[439,442] name="set"
          init: FunctionExpression[445,476]
            body: BlockStatement[457,476]
              body: ExpressionStatement[461,473]
                expression: AssignmentExpression[461,472] operator="="
                  left: Identifier[461,465] name="flag"
                  right: Literal[468,472] value=true raw="true"
      body[2]: ExpressionStatement[479,485]
        expression: CallExpression[479,484]
          callee: Identifier[479,482] name="set"
      body[3]: IfStatement[487,519]
        test: UnaryExpression[491,496] prefix operator="!"
          argument: Identifier[492,496] name="flag"
        consequent: ExpressionStatement[498,519]
          expression: CallExpression[498,518]
            callee: MemberExpression[498,509]
              object: Identifier[498,505] name="console"
              property: Identifier[506,509] name="log"
            arguments: Literal[510,517] value="never" raw="\"never\""
      body[4]: ExpressionStatement[521,539]
        expression: CallExpression[521,538]
          callee: MemberExpression[521,532]
            object: Identifier[521,528] name="console"
            property: Identifier[529,532] name="log"
          arguments: Identifier[533,537] name="flag"
  body[7]: ExpressionStatement[542,551]
    expression: CallExpression[542,550]
      callee: Identifier[542,548] name="called"
  body[8]: FunctionDeclaration[552,654]
    id: Identifier[561,567] name="passed"
    params: Identifier[568,571] name="run"
    body: BlockStatement[573,654]
      body[0]: VariableDeclaration[576,585] kind="let"
        declarations: VariableDeclarator[580,584]
          id: Identifier[580,584] name="flag"
      body[1]: FunctionDeclaration[587,621]
        id: Identifier[596,599] name="set"
        body: BlockStatement[602,621]
          body: ExpressionStatement[606,618]
            expression: AssignmentExpression[606,617] operator="="
              left: Identifier[606,610] name="flag"
              right: Literal[613,617] value=true raw="true"
      body[2]: ExpressionStatement[623,632]
        expression: CallExpression[623,631]
          callee: Identifier[623,626] name="run"
          arguments: Identifier[627,630] name="set"
      body[3]: ExpressionStatement[634,652]
        expression: CallExpression[634,651]
          callee: MemberExpression[634,645]
            object: Identifier[634,641] name="console"
            property: Identifier[642,645] name="log"
          arguments: Identifier[646,650] name="flag"
  body[9]: ExpressionStatement[655,676]
    expression: CallExpression[655,675]
      callee: Identifier[655,661] name="passed"
      arguments: ArrowFunctionExpression[662,674] expression
        params: Identifier[663,665] name="fn"
        body: CallExpression[670,674]
          callee: Identifier[670,672] name="fn"
  body[10]: FunctionDeclaration[677,785]
    id: Identifier[686,697] name="alsoWritten"
    body: BlockStatement[700,785]
      body[0]: VariableDeclaration[703,712] kind="let"
        declarations: VariableDeclarator[707,711]
          id: Identifier[707,711] name="flag"
      body[1]: VariableDeclaration[714,752] kind="const"
        declarations: VariableDeclarator[720,751]
          id: Identifier[720,726] name="unused"
          init: ArrowFunctionExpression[729,751]
            body: BlockStatement[735,751]
              body: ExpressionStatement[739,748]
                expression: AssignmentExpression[739,747] operator="="
                  left: Identifier[739,743] name="flag"
                  right: Literal[746,747] value=1 raw="1"
      body[2]: ExpressionStatement[754,763]
        expression: AssignmentExpression[754,762] operator="="
          left: Identifier[754,758] name="flag"
          right: Literal[761,762] value=2 raw="2"
      body[3]: ExpressionStatement[765,783]
        expression: CallExpression[765,782]
          callee: MemberExpression[765,776]
            object: Identifier[765,772] name="console"
            property: Identifier[773,776] name="log"
          arguments: Identifier[777,781] name="flag"
  body[11]: ExpressionStatement[786,800]
    expression: CallExpression[786,799]
      callee: Identifier[786,797] name="alsoWritten"
```

## prints {"mode":"beautify"}: code

```
function deadExpression() {
  let flag;
  const unused = function () {
    flag = true;
  };
  if (!flag) console.log("dead expression");
}
deadExpression();
function deadDeclaration() {
  let flag;
  function unused() {
    flag = true;
  }
  if (!flag) console.log("dead declaration");
}
deadDeclaration();
function deadVar() {
  var count;
  var unused = () => {
    count++;
  };
  console.log(count);
}
deadVar();
function called() {
  let flag;
  const set = function () {
    flag = true;
  };
  set();
  if (!flag) console.log("never");
  console.log(flag);
}
called();
function passed(run) {
  let flag;
  function set() {
    flag = true;
  }
  run(set);
  console.log(flag);
}
passed((fn) => fn());
function alsoWritten() {
  let flag;
  const unused = () => {
    flag = 1;
  };
  flag = 2;
  console.log(flag);
}
alsoWritten();
```

## prints {"mode":"minify"}: code

```
function deadExpression(){let flag;const unused=function(){flag=true};if(!flag)console.log("dead expression")}deadExpression();function deadDeclaration(){let flag;function unused(){flag=true}if(!flag)console.log("dead declaration")}deadDeclaration();function deadVar(){var count;var unused=()=>{count++};console.log(count)}deadVar();function called(){let flag;const set=function(){flag=true};set();if(!flag)console.log("never");console.log(flag)}called();function passed(run){let flag;function set(){flag=true}run(set);console.log(flag)}passed(fn=>fn());function alsoWritten(){let flag;const unused=()=>{flag=1};flag=2;console.log(flag)}alsoWritten();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function deadExpression(){console.log("dead expression")}deadExpression();function deadDeclaration(){console.log("dead declaration")}deadDeclaration();function deadVar(){console.log(void 0)}deadVar();function called(){let flag;flag=!0,flag||console.log("never"),console.log(flag)}called();function passed(run){let flag;run(function(){flag=!0}),console.log(flag)}passed(fn=>fn());function alsoWritten(){let flag;flag=2,console.log(flag)}alsoWritten();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function deadExpression(){console.log("dead expression")}deadExpression();function deadDeclaration(){console.log("dead declaration")}deadDeclaration();function deadVar(){console.log(void 0)}deadVar();function called(){let n;n=!0,n||console.log("never"),console.log(n)}called();function passed(n){let e;n(function(){e=!0}),console.log(e)}passed(n=>n());function alsoWritten(){let n;n=2,console.log(n)}alsoWritten();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("dead expression"),console.log("dead declaration"),console.log(void 0);{let flag;flag=!0,flag||console.log("never"),console.log(flag)}{let flag;(fn=>fn())(function(){flag=!0}),console.log(flag)}{let flag;flag=2,console.log(flag)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log("dead expression"),console.log("dead declaration"),console.log(void 0);{let n;n=!0,n||console.log("never"),console.log(n)}{let e;(n=>n())(function(){e=!0}),console.log(e)}{let n;n=2,console.log(n)}
```

## prints {"mode":"copy"}: code

```
function deadExpression() {
	let flag;
	const unused = function () {
		flag = true;
	};
	if (!flag) console.log("dead expression");
}
deadExpression();
function deadDeclaration() {
	let flag;
	function unused() {
		flag = true;
	}
	if (!flag) console.log("dead declaration");
}
deadDeclaration();
function deadVar() {
	var count;
	var unused = () => {
		count++;
	};
	console.log(count);
}
deadVar();
function called() {
	let flag;
	const set = function () {
		flag = true;
	};
	set();
	if (!flag) console.log("never");
	console.log(flag);
}
called();
function passed(run) {
	let flag;
	function set() {
		flag = true;
	}
	run(set);
	console.log(flag);
}
passed((fn) => fn());
function alsoWritten() {
	let flag;
	const unused = () => {
		flag = 1;
	};
	flag = 2;
	console.log(flag);
}
alsoWritten();

```
