## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,28] ([28,29] name[29,34] )[34,35] {[36,37] name[39,43] .[43,44] name[44,48] ([48,49] name[49,54] )[54,55] ;[55,56] }[57,58] function[59,67] name[68,73] ([73,74] )[74,75] {[76,77] var[79,82] name[83,84] =[85,86] ([87,88] name[88,92] ([92,93] name[93,94] )[94,95] ,[95,96] num[97,99] )[99,100] ;[100,101] return[103,109] name[110,111] ;[111,112] }[113,114] function[115,123] name[124,128] ([128,129] )[129,130] {[131,132] var[134,137] name[138,143] =[144,145] ([146,147] name[147,151] ([151,152] name[152,157] )[157,158] ,[158,159] name[160,164] ([164,165] typeof[165,171] name[172,177] )[177,178] ,[178,179] string[180,183|181,182]="s" +/-[184,185] string[186,189|187,188]="t" )[189,190] ;[190,191] name[193,197] ([197,198] name[198,203] )[203,204] ;[204,205] return[207,213] name[214,219] +/-[220,221] name[222,227] ;[227,228] }[229,230] function[231,239] name[240,246] ([246,247] )[247,248] {[249,250] var[252,255] name[256,261] =[262,263] ([264,265] name[265,269] ([269,270] function[270,278] ([279,280] )[280,281] {[282,283] return[286,292] name[293,298] ;[298,299] }[301,302] )[302,303] ,[303,304] num[305,307] )[307,308] ;[308,309] return[311,317] name[318,323] +/-[324,325] name[326,330] [[330,331] name[331,335] .[335,336] name[336,342] +/-[343,344] num[345,346] ][346,347] ([347,348] )[348,349] ;[349,350] }[351,352] function[353,361] name[362,369] ([369,370] )[370,371] {[372,373] try[375,378] {[379,380] const[383,388] name[389,394] =[395,396] ([397,398] name[398,402] ([402,403] name[403,408] )[408,409] ,[409,410] num[411,413] )[413,414] ;[414,415] return[418,424] name[425,430] ;[430,431] }[433,434] catch[435,440] ([441,442] name[442,447] )[447,448] {[449,450] return[453,459] name[460,465] .[465,466] name[466,470] ;[470,471] }[473,474] }[475,476] name[477,484] .[484,485] name[485,488] ([488,489] name[489,494] ([494,495] )[495,496] ,[496,497] name[498,502] ([502,503] )[503,504] ,[504,505] name[506,512] ([512,513] )[513,514] ,[514,515] name[516,523] ([523,524] )[524,525] ,[525,526] name[527,531] .[531,532] name[532,538] ,[538,539] name[540,544] [[544,545] num[545,546] ][546,547] ,[547,548] name[549,553] [[553,554] num[554,555] ][555,556] ,[556,557] name[558,562] [[562,563] num[563,564] ][564,565] ,[565,566] name[567,571] [[571,572] num[572,573] ][573,574] )[574,575] ;[575,576] end=577
```

## parses: tree

```
Program[0,577] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,58]
    id: Identifier[24,28] name="emit"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,58]
      body: ExpressionStatement[39,56]
        expression: CallExpression[39,55]
          callee: MemberExpression[39,48]
            object: Identifier[39,43] name="seen"
            property: Identifier[44,48] name="push"
          arguments: Identifier[49,54] name="value"
  body[2]: FunctionDeclaration[59,114]
    id: Identifier[68,73] name="short"
    body: BlockStatement[76,114]
      body[0]: VariableDeclaration[79,101] kind="var"
        declarations: VariableDeclarator[83,100]
          id: Identifier[83,84] name="x"
          init: SequenceExpression[88,99]
            expressions[0]: CallExpression[88,95]
              callee: Identifier[88,92] name="emit"
              arguments: Identifier[93,94] name="x"
            expressions[1]: Literal[97,99] value=42 raw="42"
      body[1]: ReturnStatement[103,112]
        argument: Identifier[110,111] name="x"
  body[3]: FunctionDeclaration[115,230]
    id: Identifier[124,128] name="long"
    body: BlockStatement[131,230]
      body[0]: VariableDeclaration[134,191] kind="var"
        declarations: VariableDeclarator[138,190]
          id: Identifier[138,143] name="value"
          init: SequenceExpression[147,189]
            expressions[0]: CallExpression[147,158]
              callee: Identifier[147,151] name="emit"
              arguments: Identifier[152,157] name="value"
            expressions[1]: CallExpression[160,178]
              callee: Identifier[160,164] name="emit"
              arguments: UnaryExpression[165,177] prefix operator="typeof"
                argument: Identifier[172,177] name="value"
            expressions[2]: BinaryExpression[180,189] operator="+"
              left: Literal[180,183] value="s" raw="\"s\""
              right: Literal[186,189] value="t" raw="\"t\""
      body[1]: ExpressionStatement[193,205]
        expression: CallExpression[193,204]
          callee: Identifier[193,197] name="emit"
          arguments: Identifier[198,203] name="value"
      body[2]: ReturnStatement[207,228]
        argument: BinaryExpression[214,227] operator="+"
          left: Identifier[214,219] name="value"
          right: Identifier[222,227] name="value"
  body[4]: FunctionDeclaration[231,352]
    id: Identifier[240,246] name="nested"
    body: BlockStatement[249,352]
      body[0]: VariableDeclaration[252,309] kind="var"
        declarations: VariableDeclarator[256,308]
          id: Identifier[256,261] name="value"
          init: SequenceExpression[265,307]
            expressions[0]: CallExpression[265,303]
              callee: Identifier[265,269] name="emit"
              arguments: FunctionExpression[270,302]
                body: BlockStatement[282,302]
                  body: ReturnStatement[286,299]
                    argument: Identifier[293,298] name="value"
            expressions[1]: Literal[305,307] value=42 raw="42"
      body[1]: ReturnStatement[311,350]
        argument: BinaryExpression[318,349] operator="+"
          left: Identifier[318,323] name="value"
          right: CallExpression[326,349]
            callee: MemberExpression[326,347] computed
              object: Identifier[326,330] name="seen"
              property: BinaryExpression[331,346] operator="-"
                left: MemberExpression[331,342]
                  object: Identifier[331,335] name="seen"
                  property: Identifier[336,342] name="length"
                right: Literal[345,346] value=1 raw="1"
  body[5]: FunctionDeclaration[353,476]
    id: Identifier[362,369] name="lexical"
    body: BlockStatement[372,476]
      body: TryStatement[375,474]
        block: BlockStatement[379,434]
          body[0]: VariableDeclaration[383,415] kind="const"
            declarations: VariableDeclarator[389,414]
              id: Identifier[389,394] name="value"
              init: SequenceExpression[398,413]
                expressions[0]: CallExpression[398,409]
                  callee: Identifier[398,402] name="emit"
                  arguments: Identifier[403,408] name="value"
                expressions[1]: Literal[411,413] value=42 raw="42"
          body[1]: ReturnStatement[418,431]
            argument: Identifier[425,430] name="value"
        handler: CatchClause[435,474]
          param: Identifier[442,447] name="error"
          body: BlockStatement[449,474]
            body: ReturnStatement[453,471]
              argument: MemberExpression[460,470]
                object: Identifier[460,465] name="error"
                property: Identifier[466,470] name="name"
  body[6]: ExpressionStatement[477,576]
    expression: CallExpression[477,575]
      callee: MemberExpression[477,488]
        object: Identifier[477,484] name="console"
        property: Identifier[485,488] name="log"
      arguments[0]: CallExpression[489,496]
        callee: Identifier[489,494] name="short"
      arguments[1]: CallExpression[498,504]
        callee: Identifier[498,502] name="long"
      arguments[2]: CallExpression[506,514]
        callee: Identifier[506,512] name="nested"
      arguments[3]: CallExpression[516,525]
        callee: Identifier[516,523] name="lexical"
      arguments[4]: MemberExpression[527,538]
        object: Identifier[527,531] name="seen"
        property: Identifier[532,538] name="length"
      arguments[5]: MemberExpression[540,547] computed
        object: Identifier[540,544] name="seen"
        property: Literal[545,546] value=0 raw="0"
      arguments[6]: MemberExpression[549,556] computed
        object: Identifier[549,553] name="seen"
        property: Literal[554,555] value=1 raw="1"
      arguments[7]: MemberExpression[558,565] computed
        object: Identifier[558,562] name="seen"
        property: Literal[563,564] value=2 raw="2"
      arguments[8]: MemberExpression[567,574] computed
        object: Identifier[567,571] name="seen"
        property: Literal[572,573] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function emit(value) {
  seen.push(value);
}
function short() {
  var x = (emit(x), 42);
  return x;
}
function long() {
  var value = (emit(value), emit(typeof value), "s" + "t");
  emit(value);
  return value + value;
}
function nested() {
  var value =
    (
      emit(
        function() {
          return value;
        }
      ),
      42
    );
  return value + seen[seen.length - 1]();
}
function lexical() {
  try {
    const value = (emit(value), 42);
    return value;
  } catch (error) {
    return error.name;
  }
}
console.log(
  short(),
  long(),
  nested(),
  lexical(),
  seen.length,
  seen[0],
  seen[1],
  seen[2],
  seen[3]
);
```

## prints {"mode":"minify"}: code

```
var seen=[];function emit(value){seen.push(value)}function short(){var x=(emit(x),42);return x}function long(){var value=(emit(value),emit(typeof value),"s"+"t");emit(value);return value+value}function nested(){var value=(emit(function(){return value}),42);return value+seen[seen.length-1]()}function lexical(){try{const value=(emit(value),42);return value}catch(error){return error.name}}console.log(short(),long(),nested(),lexical(),seen.length,seen[0],seen[1],seen[2],seen[3]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function emit(value){seen.push(value)}function short(){var x=(emit(x),42);return x}function long(){var value=(emit(value),emit(typeof value),"st");emit(value);return"stst"}function nested(){var value=(emit(function(){return value}),42);return 42+seen[seen.length-1]()}function lexical(){try{let value=(emit(value),42);return 42}catch(error){return error.name}}console.log(short(),long(),nested(),lexical(),seen.length,seen[0],seen[1],seen[2],seen[3]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function emit(e){seen.push(e)}function short(){var e=(emit(e),42);return e}function long(){var e=(emit(e),emit(typeof e),"st");return emit(e),e+e}function nested(){var e=(emit(function(){return e}),42);return e+seen[seen.length-1]()}function lexical(){try{let e=(emit(e),42);return e}catch(e){return e.name}}console.log(short(),long(),nested(),lexical(),seen.length,seen[0],seen[1],seen[2],seen[3]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function emit(value){seen.push(value)}console.log(function(){var x=(emit(x),42);return x}(),function(){var value=(emit(value),emit(typeof value),"st");emit(value);return"stst"}(),function(){var value=(emit(function(){return value}),42);return 42+seen[seen.length-1]()}(),function(){try{let value=(emit(value),42);return 42}catch(error){return error.name}}(),seen.length,seen[0],seen[1],seen[2],seen[3]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[];function n(n){e.push(n)}console.log(function(){var e=(n(e),42);return e}(),function(){var e=(n(e),n(typeof e),"st");return n(e),e+e}(),function(){var t=(n(function(){return t}),42);return t+e[e.length-1]()}(),function(){try{let e=(n(e),42);return e}catch(e){return e.name}}(),e.length,e[0],e[1],e[2],e[3]);
```

## prints {"mode":"copy"}: code

```
var seen = [];
function emit(value) {
	seen.push(value);
}
function short() {
	var x = (emit(x), 42);
	return x;
}
function long() {
	var value = (emit(value), emit(typeof value), "s" + "t");
	emit(value);
	return value + value;
}
function nested() {
	var value = (emit(function () {
		return value;
	}), 42);
	return value + seen[seen.length - 1]();
}
function lexical() {
	try {
		const value = (emit(value), 42);
		return value;
	} catch (error) {
		return error.name;
	}
}
console.log(short(), long(), nested(), lexical(), seen.length, seen[0], seen[1], seen[2], seen[3]);

```
