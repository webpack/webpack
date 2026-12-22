## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] }[43,44] name[45,52] .[52,53] name[53,59] =[60,61] function[62,70] ([71,72] name[72,80] ,[80,81] name[82,87] )[87,88] {[89,90] var[92,95] name[96,100] =[101,102] name[103,112] ;[112,113] name[115,120] .[120,121] name[121,128] =[129,130] function[131,139] ([140,141] )[141,142] {[143,144] name[147,151] [[151,152] num[152,153] ][153,154] =[155,156] name[157,160] ;[160,161] }[163,164] ;[164,165] return[167,173] name[174,179] ;[179,180] }[181,182] ;[182,183] function[184,192] name[193,196] ([196,197] name[197,198] )[198,199] {[200,201] comment[203,269|205,269|203,205]// var[271,274] name[275,279] =[280,281] name[282,283] ;[283,284] name[286,289] ([289,290] name[290,294] )[294,295] ;[295,296] name[298,301] ([301,302] name[302,306] +/-[307,308] num[309,310] )[310,311] ;[311,312] {[314,315] name[318,321] name[322,326] =[327,328] string[329,337|330,336]="shadow" ;[337,338] name[341,344] ([344,345] name[345,349] )[349,350] ;[350,351] }[353,354] }[355,356] name[357,360] ([360,361] num[361,362] )[362,363] ;[363,364] name[365,368] ([368,369] name[369,376] .[376,377] name[377,383] ([383,384] name[384,387] ,[387,388] {[389,390] }[390,391] )[391,392] </>/<=/>=[393,394] num[395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,12] name="use"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,44]
      body: ExpressionStatement[23,42]
        expression: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
  body[1]: ExpressionStatement[45,183]
    expression: AssignmentExpression[45,182] operator="="
      left: MemberExpression[45,59]
        object: Identifier[45,52] name="console"
        property: Identifier[53,59] name="mapped"
      right: FunctionExpression[62,182]
        params[0]: Identifier[72,80] name="callback"
        params[1]: Identifier[82,87] name="index"
        body: BlockStatement[89,182]
          body[0]: VariableDeclaration[92,113] kind="var"
            declarations: VariableDeclarator[96,112]
              id: Identifier[96,100] name="args"
              init: Identifier[103,112] name="arguments"
          body[1]: ExpressionStatement[115,165]
            expression: AssignmentExpression[115,164] operator="="
              left: MemberExpression[115,128]
                object: Identifier[115,120] name="index"
                property: Identifier[121,128] name="valueOf"
              right: FunctionExpression[131,164]
                body: BlockStatement[143,164]
                  body: ExpressionStatement[147,161]
                    expression: AssignmentExpression[147,160] operator="="
                      left: MemberExpression[147,154] computed
                        object: Identifier[147,151] name="args"
                        property: Literal[152,153] value=0 raw="0"
                      right: Identifier[157,160] name="use"
          body[2]: ReturnStatement[167,180]
            argument: Identifier[174,179] name="index"
  body[2]: FunctionDeclaration[184,356]
    id: Identifier[193,196] name="run"
    params: Identifier[197,198] name="a"
    body: BlockStatement[200,356]
      body[0]: VariableDeclaration[271,284] kind="var"
        declarations: VariableDeclarator[275,283]
          id: Identifier[275,279] name="kept"
          init: Identifier[282,283] name="a"
      body[1]: ExpressionStatement[286,296]
        expression: CallExpression[286,295]
          callee: Identifier[286,289] name="use"
          arguments: Identifier[290,294] name="kept"
      body[2]: ExpressionStatement[298,312]
        expression: CallExpression[298,311]
          callee: Identifier[298,301] name="use"
          arguments: BinaryExpression[302,310] operator="+"
            left: Identifier[302,306] name="kept"
            right: Literal[309,310] value=1 raw="1"
      body[3]: BlockStatement[314,354]
        body[0]: VariableDeclaration[318,338] kind="let"
          declarations: VariableDeclarator[322,337]
            id: Identifier[322,326] name="kept"
            init: Literal[329,337] value="shadow" raw="\"shadow\""
        body[1]: ExpressionStatement[341,351]
          expression: CallExpression[341,350]
            callee: Identifier[341,344] name="use"
            arguments: Identifier[345,349] name="kept"
  body[3]: ExpressionStatement[357,364]
    expression: CallExpression[357,363]
      callee: Identifier[357,360] name="run"
      arguments: Literal[361,362] value=1 raw="1"
  body[4]: ExpressionStatement[365,398]
    expression: CallExpression[365,397]
      callee: Identifier[365,368] name="run"
      arguments: BinaryExpression[369,396] operator=">"
        left: CallExpression[369,392]
          callee: MemberExpression[369,383]
            object: Identifier[369,376] name="console"
            property: Identifier[377,383] name="mapped"
          arguments[0]: Identifier[384,387] name="use"
          arguments[1]: ObjectExpression[389,391]
        right: Literal[395,396] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function use(value) {
  console.log(value);
}
console.mapped = function (callback, index) {
  var args = arguments;
  index.valueOf = function () {
    args[0] = use;
  };
  return index;
};
function run(a) {
  var kept = a;
  use(kept);
  use(kept + 1);
  {
    let kept = "shadow";
    use(kept);
  }
}
run(1);
run(console.mapped(use, {}) > 0);
```

## prints {"mode":"minify"}: code

```
function use(value){console.log(value)}console.mapped=function(callback,index){var args=arguments;index.valueOf=function(){args[0]=use};return index};function run(a){var kept=a;use(kept);use(kept+1);{let kept="shadow";use(kept)}}run(1);run(console.mapped(use,{})>0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function use(value){console.log(value)}console.mapped=function(callback,index){var args=arguments;return index.valueOf=function(){args[0]=use},index};function run(a){use(a),use(a+1),use("shadow")}run(1),run(console.mapped(use,{})>0);
```

## prints {"mode":"copy"}: code

```
function use(value) {
	console.log(value);
}
console.mapped = function (callback, index) {
	var args = arguments;
	index.valueOf = function () {
		args[0] = use;
	};
	return index;
};
function run(a) {
	// Its alias prints as `a`, whatever the function before it wrote.
	var kept = a;
	use(kept);
	use(kept + 1);
	{
		let kept = "shadow";
		use(kept);
	}
}
run(1);
run(console.mapped(use, {}) > 0);

```
