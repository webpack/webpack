## tokenizes: tokens

```
comment[0,73|2,73|0,2]// function[74,82] name[83,86] ([86,87] name[87,92] )[92,93] {[94,95] var[97,100] name[101,102] ;[102,103] return[105,111] ([112,113] name[113,114] =[115,116] name[117,122] ([122,123] )[123,124] )[124,125] ,[125,126] name[127,128] ;[128,129] }[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,147] ([147,148] function[148,156] ([157,158] )[158,159] {[160,161] return[163,169] string[170,176|171,175]="PASS" ;[176,177] }[178,179] )[179,180] )[180,181] ;[181,182] function[183,191] name[192,196] ([196,197] )[197,198] {[199,200] name[202,205] name[206,207] ;[207,208] return[210,216] ([217,218] name[218,219] =[220,221] num[222,223] )[223,224] ,[224,225] name[226,227] ;[227,228] }[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,247] ([247,248] )[248,249] )[249,250] ;[250,251] comment[252,306|254,306|252,254]// var[307,310] name[311,315] ;[315,316] function[317,325] name[326,330] ([330,331] )[331,332] {[333,334] var[336,339] name[340,341] =[342,343] num[344,345] ;[345,346] name[348,352] =[353,354] function[355,363] ([364,365] )[365,366] {[367,368] return[371,377] name[378,379] ;[379,380] }[382,383] ;[383,384] return[386,392] ([393,394] name[394,395] =[396,397] num[398,399] )[399,400] ,[400,401] name[402,403] ;[403,404] }[405,406] name[407,414] .[414,415] name[415,418] ([418,419] name[419,423] ([423,424] )[424,425] ,[425,426] name[427,431] ([431,432] )[432,433] )[433,434] ;[434,435] comment[436,479|438,479|436,438]// function[480,488] name[489,496] ([496,497] )[497,498] {[499,500] var[502,505] name[506,507] ;[507,508] try[510,513] {[514,515] return[518,524] ([525,526] name[526,527] =[528,529] string[530,535|531,534]="set" )[535,536] ,[536,537] name[538,539] ;[539,540] }[542,543] finally[544,551] {[552,553] name[556,563] .[563,564] name[564,567] ([567,568] name[568,569] )[569,570] ;[570,571] }[573,574] }[575,576] name[577,584] .[584,585] name[585,588] ([588,589] name[589,596] ([596,597] )[597,598] )[598,599] ;[599,600] comment[601,646|603,646|601,603]// var[647,650] name[651,656] ;[656,657] function[658,666] name[667,673] ([673,674] )[674,675] {[676,677] return[679,685] ([686,687] name[687,692] =[693,694] num[695,696] )[696,697] ,[697,698] name[699,704] ;[704,705] }[706,707] name[708,715] .[715,716] name[716,719] ([719,720] name[720,726] ([726,727] )[727,728] ,[728,729] name[730,735] )[735,736] ;[736,737] end=738
```

## parses: tree

```
Program[0,738] sourceType="module"
  body[0]: FunctionDeclaration[74,131]
    id: Identifier[83,86] name="set"
    params: Identifier[87,92] name="value"
    body: BlockStatement[94,131]
      body[0]: VariableDeclaration[97,103] kind="var"
        declarations: VariableDeclarator[101,102]
          id: Identifier[101,102] name="a"
      body[1]: ReturnStatement[105,129]
        argument: SequenceExpression[112,128]
          expressions[0]: AssignmentExpression[113,124] operator="="
            left: Identifier[113,114] name="a"
            right: CallExpression[117,124]
              callee: Identifier[117,122] name="value"
          expressions[1]: Identifier[127,128] name="a"
  body[1]: ExpressionStatement[132,182]
    expression: CallExpression[132,181]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: CallExpression[144,180]
        callee: Identifier[144,147] name="set"
        arguments: FunctionExpression[148,179]
          body: BlockStatement[160,179]
            body: ReturnStatement[163,177]
              argument: Literal[170,176] value="PASS" raw="\"PASS\""
  body[2]: FunctionDeclaration[183,230]
    id: Identifier[192,196] name="zero"
    body: BlockStatement[199,230]
      body[0]: VariableDeclaration[202,208] kind="let"
        declarations: VariableDeclarator[206,207]
          id: Identifier[206,207] name="a"
      body[1]: ReturnStatement[210,228]
        argument: SequenceExpression[217,227]
          expressions[0]: AssignmentExpression[218,223] operator="="
            left: Identifier[218,219] name="a"
            right: Literal[222,223] value=0 raw="0"
          expressions[1]: Identifier[226,227] name="a"
  body[3]: ExpressionStatement[231,251]
    expression: CallExpression[231,250]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments: CallExpression[243,249]
        callee: Identifier[243,247] name="zero"
  body[4]: VariableDeclaration[307,316] kind="var"
    declarations: VariableDeclarator[311,315]
      id: Identifier[311,315] name="read"
  body[5]: FunctionDeclaration[317,406]
    id: Identifier[326,330] name="kept"
    body: BlockStatement[333,406]
      body[0]: VariableDeclaration[336,346] kind="var"
        declarations: VariableDeclarator[340,345]
          id: Identifier[340,341] name="a"
          init: Literal[344,345] value=1 raw="1"
      body[1]: ExpressionStatement[348,384]
        expression: AssignmentExpression[348,383] operator="="
          left: Identifier[348,352] name="read"
          right: FunctionExpression[355,383]
            body: BlockStatement[367,383]
              body: ReturnStatement[371,380]
                argument: Identifier[378,379] name="a"
      body[2]: ReturnStatement[386,404]
        argument: SequenceExpression[393,403]
          expressions[0]: AssignmentExpression[394,399] operator="="
            left: Identifier[394,395] name="a"
            right: Literal[398,399] value=2 raw="2"
          expressions[1]: Identifier[402,403] name="a"
  body[6]: ExpressionStatement[407,435]
    expression: CallExpression[407,434]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments[0]: CallExpression[419,425]
        callee: Identifier[419,423] name="kept"
      arguments[1]: CallExpression[427,433]
        callee: Identifier[427,431] name="read"
  body[7]: FunctionDeclaration[480,576]
    id: Identifier[489,496] name="settled"
    body: BlockStatement[499,576]
      body[0]: VariableDeclaration[502,508] kind="var"
        declarations: VariableDeclarator[506,507]
          id: Identifier[506,507] name="a"
      body[1]: TryStatement[510,574]
        block: BlockStatement[514,543]
          body: ReturnStatement[518,540]
            argument: SequenceExpression[525,539]
              expressions[0]: AssignmentExpression[526,535] operator="="
                left: Identifier[526,527] name="a"
                right: Literal[530,535] value="set" raw="\"set\""
              expressions[1]: Identifier[538,539] name="a"
        finalizer: BlockStatement[552,574]
          body: ExpressionStatement[556,571]
            expression: CallExpression[556,570]
              callee: MemberExpression[556,567]
                object: Identifier[556,563] name="console"
                property: Identifier[564,567] name="log"
              arguments: Identifier[568,569] name="a"
  body[8]: ExpressionStatement[577,600]
    expression: CallExpression[577,599]
      callee: MemberExpression[577,588]
        object: Identifier[577,584] name="console"
        property: Identifier[585,588] name="log"
      arguments: CallExpression[589,598]
        callee: Identifier[589,596] name="settled"
  body[9]: VariableDeclaration[647,657] kind="var"
    declarations: VariableDeclarator[651,656]
      id: Identifier[651,656] name="outer"
  body[10]: FunctionDeclaration[658,707]
    id: Identifier[667,673] name="global"
    body: BlockStatement[676,707]
      body: ReturnStatement[679,705]
        argument: SequenceExpression[686,704]
          expressions[0]: AssignmentExpression[687,696] operator="="
            left: Identifier[687,692] name="outer"
            right: Literal[695,696] value=4 raw="4"
          expressions[1]: Identifier[699,704] name="outer"
  body[11]: ExpressionStatement[708,737]
    expression: CallExpression[708,736]
      callee: MemberExpression[708,719]
        object: Identifier[708,715] name="console"
        property: Identifier[716,719] name="log"
      arguments[0]: CallExpression[720,728]
        callee: Identifier[720,726] name="global"
      arguments[1]: Identifier[730,735] name="outer"
```

## prints {"mode":"beautify"}: code

```
function set(value) {
  var a;
  return a = value(), a;
}
console.log(
  set(
    function() {
      return "PASS";
    }
  )
);
function zero() {
  let a;
  return a = 0, a;
}
console.log(zero());
var read;
function kept() {
  var a = 1;
  read =
    function() {
      return a;
    };
  return a = 2, a;
}
console.log(kept(), read());
function settled() {
  var a;
  try {
    return a = "set", a;
  } finally {
    console.log(a);
  }
}
console.log(settled());
var outer;
function global() {
  return outer = 4, outer;
}
console.log(global(), outer);
```

## prints {"mode":"minify"}: code

```
function set(value){var a;return a=value(),a}console.log(set(function(){return"PASS"}));function zero(){let a;return a=0,a}console.log(zero());var read;function kept(){var a=1;read=function(){return a};return a=2,a}console.log(kept(),read());function settled(){var a;try{return a="set",a}finally{console.log(a)}}console.log(settled());var outer;function global(){return outer=4,outer}console.log(global(),outer);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log("PASS"),console.log(0);var e,o;console.log(function(){var o=1;return e=function(){return o},o=2}(),e()),console.log(function(){var e;try{return e="set"}finally{console.log(e)}}()),console.log(o=4,o);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function set(value){return value()}console.log(set(function(){return"PASS"}));function zero(){return 0}console.log(zero());var read,outer;function kept(){var a=1;return read=function(){return a},a=2}console.log(kept(),read());function settled(){var a;try{return a="set"}finally{console.log(a)}}console.log(settled());function global(){return outer=4}console.log(global(),outer);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function set(value){return value()}console.log(set(function(){return"PASS"}));function zero(){return 0}console.log(zero());var read,outer;function kept(){var a=1;return read=function(){return a},a=2}console.log(kept(),read());function settled(){var a;try{return a="set"}finally{console.log(a)}}console.log(settled());function global(){return outer=4}console.log(global(),outer);
```

## prints {"mode":"copy"}: code

```
// A `return a=x,a` of a local returns `x`: the write nothing reads goes.
function set(value) {
	var a;
	return (a = value()), a;
}
console.log(set(function () {
	return "PASS";
}));
function zero() {
	let a;
	return (a = 0), a;
}
console.log(zero());
// A closure reads the name later, so the write stays.
var read;
function kept() {
	var a = 1;
	read = function () {
		return a;
	};
	return (a = 2), a;
}
console.log(kept(), read());
// A `finally` reads what the `return` set.
function settled() {
	var a;
	try {
		return (a = "set"), a;
	} finally {
		console.log(a);
	}
}
console.log(settled());
// A global name stays: a getter may read it.
var outer;
function global() {
	return (outer = 4), outer;
}
console.log(global(), outer);

```
