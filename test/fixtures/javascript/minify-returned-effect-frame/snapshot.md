## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] function[31,39] ([40,41] )[41,42] {[43,44] name[47,54] .[54,55] name[55,58] ([58,59] name[59,68] .[68,69] name[69,75] ,[75,76] new[77,80] .[80,81] name[81,87] ,[87,88] this[89,93] ==/!=/===/!==[94,97] name[98,107] )[107,108] ;[108,109] }[111,112] ([112,113] )[113,114] ;[114,115] }[116,117] function[118,126] name[127,131] ([131,132] name[132,137] )[137,138] {[139,140] return[142,148] function[149,157] ([158,159] )[159,160] {[161,162] name[165,172] .[172,173] name[173,176] ([176,177] name[177,181] ([181,182] string[182,200|183,199]="arguments.length" )[200,201] )[201,202] ;[202,203] }[205,206] ([206,207] )[207,208] ;[208,209] }[210,211] function[212,220] name[221,224] ([224,225] name[225,230] )[230,231] {[232,233] return[235,241] function[242,250] ([251,252] )[252,253] {[254,255] name[258,265] .[265,266] name[266,269] ([269,270] name[270,275] )[275,276] ;[276,277] }[279,280] ([280,281] )[281,282] ;[282,283] }[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,302] .[302,303] name[303,307] ([307,308] {[308,309] }[309,310] ,[310,311] num[312,313] )[313,314] ,[314,315] name[316,320] ([320,321] num[321,322] )[322,323] ,[323,324] name[325,328] ([328,329] num[329,330] )[330,331] )[331,332] ;[332,333] end=334
```

## parses: tree

```
Program[0,334] sourceType="module"
  body[0]: FunctionDeclaration[0,117]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,117]
      body: ReturnStatement[24,115]
        argument: CallExpression[31,114]
          callee: FunctionExpression[31,112]
            body: BlockStatement[43,112]
              body: ExpressionStatement[47,109]
                expression: CallExpression[47,108]
                  callee: MemberExpression[47,58]
                    object: Identifier[47,54] name="console"
                    property: Identifier[55,58] name="log"
                  arguments[0]: MemberExpression[59,75]
                    object: Identifier[59,68] name="arguments"
                    property: Identifier[69,75] name="length"
                  arguments[1]: MetaProperty[77,87]
                    meta: Identifier[77,80] name="new"
                    property: Identifier[81,87] name="target"
                  arguments[2]: BinaryExpression[89,107] operator="==="
                    left: ThisExpression[89,93]
                    right: Identifier[98,107] name="undefined"
  body[1]: FunctionDeclaration[118,211]
    id: Identifier[127,131] name="read"
    params: Identifier[132,137] name="value"
    body: BlockStatement[139,211]
      body: ReturnStatement[142,209]
        argument: CallExpression[149,208]
          callee: FunctionExpression[149,206]
            body: BlockStatement[161,206]
              body: ExpressionStatement[165,203]
                expression: CallExpression[165,202]
                  callee: MemberExpression[165,176]
                    object: Identifier[165,172] name="console"
                    property: Identifier[173,176] name="log"
                  arguments: CallExpression[177,201]
                    callee: Identifier[177,181] name="eval"
                    arguments: Literal[182,200] value="arguments.length" raw="\"arguments.length\""
  body[2]: FunctionDeclaration[212,285]
    id: Identifier[221,224] name="run"
    params: Identifier[225,230] name="value"
    body: BlockStatement[232,285]
      body: ReturnStatement[235,283]
        argument: CallExpression[242,282]
          callee: FunctionExpression[242,280]
            body: BlockStatement[254,280]
              body: ExpressionStatement[258,277]
                expression: CallExpression[258,276]
                  callee: MemberExpression[258,269]
                    object: Identifier[258,265] name="console"
                    property: Identifier[266,269] name="log"
                  arguments: Identifier[270,275] name="value"
  body[3]: ExpressionStatement[286,333]
    expression: CallExpression[286,332]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments[0]: CallExpression[298,314]
        callee: MemberExpression[298,307]
          object: Identifier[298,302] name="show"
          property: Identifier[303,307] name="call"
        arguments[0]: ObjectExpression[308,310]
        arguments[1]: Literal[312,313] value=2 raw="2"
      arguments[1]: CallExpression[316,323]
        callee: Identifier[316,320] name="read"
        arguments: Literal[321,322] value=1 raw="1"
      arguments[2]: CallExpression[325,331]
        callee: Identifier[325,328] name="run"
        arguments: Literal[329,330] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  return function () {
    console.log(arguments.length, new.target, this === undefined);
  }();
}
function read(value) {
  return function () {
    console.log(eval("arguments.length"));
  }();
}
function run(value) {
  return function () {
    console.log(value);
  }();
}
console.log(show.call({}, 2), read(1), run(3));
```

## prints {"mode":"minify"}: code

```
function show(value){return function(){console.log(arguments.length,new.target,this===undefined)}()}function read(value){return function(){console.log(eval("arguments.length"))}()}function run(value){return function(){console.log(value)}()}console.log(show.call({},2),read(1),run(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function show(value){!function(){console.log(arguments.length,new.target,this===void 0)}()}function read(value){!function(){console.log(eval("arguments.length"))}()}function run(value){console.log(value)}console.log(show.call({},2),read(1),run(3));
```

## prints {"mode":"copy"}: code

```
function show(value) {
	return function () {
		console.log(arguments.length, new.target, this === undefined);
	}();
}
function read(value) {
	return function () {
		console.log(eval("arguments.length"));
	}();
}
function run(value) {
	return function () {
		console.log(value);
	}();
}
console.log(show.call({}, 2), read(1), run(3));

```

## prints {"mode":"minify","compress":{"defaults":false,"dead_code":true},"mangle":false}: code

```
function show(value){!function(){console.log(arguments.length,new.target,this===void 0)}()}function read(value){!function(){console.log(eval("arguments.length"))}()}function run(value){console.log(value)}console.log(show.call({},2),read(1),run(3));
```
