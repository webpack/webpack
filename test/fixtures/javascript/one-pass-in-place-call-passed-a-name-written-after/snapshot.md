## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] if[27,29] ([30,31] !/~[31,32] ([32,33] function[33,41] ([42,43] name[43,48] )[48,49] {[50,51] return[52,58] name[59,70] .[70,71] name[71,77] ([77,78] name[78,83] )[83,84] ;[84,85] }[86,87] )[87,88] ([88,89] name[89,94] )[94,95] )[95,96] name[97,102] =[103,104] [[105,106] name[106,111] ][111,112] ;[112,113] return[115,121] name[122,127] ;[127,128] }[129,130] function[131,139] name[140,146] ([146,147] name[147,152] )[152,153] {[154,155] name[157,162] =[163,164] num[165,166] ;[166,167] return[169,175] ([176,177] function[177,185] ([186,187] name[187,192] )[192,193] {[194,195] return[196,202] name[203,208] +/-[209,210] num[211,212] ;[212,213] }[214,215] )[215,216] ([216,217] name[217,222] )[222,223] ;[223,224] }[225,226] function[227,235] name[236,242] ([242,243] name[243,248] )[248,249] {[250,251] return[253,259] ([260,261] function[261,269] ([270,271] name[271,276] )[276,277] {[278,279] return[280,286] ([287,288] name[288,293] =[294,295] num[296,297] )[297,298] ,[298,299] name[300,305] ;[305,306] }[307,308] )[308,309] ([309,310] name[310,315] )[315,316] ;[316,317] }[318,319] function[320,328] name[329,336] ([336,337] name[337,342] )[342,343] {[344,345] var[347,350] name[351,356] =[357,358] ([359,360] function[360,368] ([369,370] name[370,375] )[375,376] {[377,378] return[379,385] ([386,387] )[387,388] =>[389,391] name[392,397] ;[397,398] }[399,400] )[400,401] ([401,402] name[402,407] )[407,408] ;[408,409] name[411,416] =[417,418] num[419,420] ;[420,421] return[423,429] name[430,435] ([435,436] )[436,437] ;[437,438] }[439,440] function[441,449] name[450,457] ([457,458] name[458,463] )[463,464] {[465,466] var[468,471] name[472,476] =[477,478] name[479,488] ;[488,489] function[491,499] name[500,506] ([506,507] )[507,508] {[509,510] name[513,517] [[517,518] num[518,519] ][519,520] =[521,522] num[523,524] ;[524,525] }[527,528] var[530,533] name[534,540] =[541,542] ([543,544] function[544,552] ([553,554] name[554,559] )[559,560] {[561,562] name[565,571] ([571,572] )[572,573] ;[573,574] return[577,583] name[584,589] ;[589,590] }[592,593] )[593,594] ([594,595] name[595,600] )[600,601] ;[601,602] name[604,609] =[610,611] num[612,613] ;[613,614] return[616,622] name[623,629] ;[629,630] }[631,632] name[633,640] .[640,641] name[641,644] ([644,645] name[645,652] ([652,653] num[653,654] )[654,655] ,[655,656] name[657,663] ([663,664] num[664,665] )[665,666] ,[666,667] name[668,674] ([674,675] num[675,676] )[676,677] ,[677,678] name[679,686] ([686,687] num[687,688] )[688,689] ,[689,690] name[691,698] ([698,699] num[699,700] )[700,701] )[701,702] ;[702,703] end=704
```

## parses: tree

```
Program[0,704] sourceType="module"
  body[0]: FunctionDeclaration[0,130]
    id: Identifier[9,16] name="toBytes"
    params: Identifier[17,22] name="bytes"
    body: BlockStatement[24,130]
      body[0]: IfStatement[27,113]
        test: UnaryExpression[31,95] prefix operator="!"
          argument: CallExpression[32,95]
            callee: FunctionExpression[33,87]
              params: Identifier[43,48] name="value"
              body: BlockStatement[50,87]
                body: ReturnStatement[52,85]
                  argument: CallExpression[59,84]
                    callee: MemberExpression[59,77]
                      object: Identifier[59,70] name="ArrayBuffer"
                      property: Identifier[71,77] name="isView"
                    arguments: Identifier[78,83] name="value"
            arguments: Identifier[89,94] name="bytes"
        consequent: ExpressionStatement[97,113]
          expression: AssignmentExpression[97,112] operator="="
            left: Identifier[97,102] name="bytes"
            right: ArrayExpression[105,112]
              elements: Identifier[106,111] name="bytes"
      body[1]: ReturnStatement[115,128]
        argument: Identifier[122,127] name="bytes"
  body[1]: FunctionDeclaration[131,226]
    id: Identifier[140,146] name="before"
    params: Identifier[147,152] name="bytes"
    body: BlockStatement[154,226]
      body[0]: ExpressionStatement[157,167]
        expression: AssignmentExpression[157,166] operator="="
          left: Identifier[157,162] name="bytes"
          right: Literal[165,166] value=2 raw="2"
      body[1]: ReturnStatement[169,224]
        argument: CallExpression[176,223]
          callee: FunctionExpression[177,215]
            params: Identifier[187,192] name="value"
            body: BlockStatement[194,215]
              body: ReturnStatement[196,213]
                argument: BinaryExpression[203,212] operator="+"
                  left: Identifier[203,208] name="value"
                  right: Literal[211,212] value=1 raw="1"
          arguments: Identifier[217,222] name="bytes"
  body[2]: FunctionDeclaration[227,319]
    id: Identifier[236,242] name="writes"
    params: Identifier[243,248] name="bytes"
    body: BlockStatement[250,319]
      body: ReturnStatement[253,317]
        argument: CallExpression[260,316]
          callee: FunctionExpression[261,308]
            params: Identifier[271,276] name="value"
            body: BlockStatement[278,308]
              body: ReturnStatement[280,306]
                argument: SequenceExpression[287,305]
                  expressions[0]: AssignmentExpression[288,297] operator="="
                    left: Identifier[288,293] name="bytes"
                    right: Literal[296,297] value=3 raw="3"
                  expressions[1]: Identifier[300,305] name="value"
          arguments: Identifier[310,315] name="bytes"
  body[3]: FunctionDeclaration[320,440]
    id: Identifier[329,336] name="closure"
    params: Identifier[337,342] name="bytes"
    body: BlockStatement[344,440]
      body[0]: VariableDeclaration[347,409] kind="var"
        declarations: VariableDeclarator[351,408]
          id: Identifier[351,356] name="later"
          init: CallExpression[359,408]
            callee: FunctionExpression[360,400]
              params: Identifier[370,375] name="value"
              body: BlockStatement[377,400]
                body: ReturnStatement[379,398]
                  argument: ArrowFunctionExpression[386,397] expression
                    body: Identifier[392,397] name="value"
            arguments: Identifier[402,407] name="bytes"
      body[1]: ExpressionStatement[411,421]
        expression: AssignmentExpression[411,420] operator="="
          left: Identifier[411,416] name="bytes"
          right: Literal[419,420] value=4 raw="4"
      body[2]: ReturnStatement[423,438]
        argument: CallExpression[430,437]
          callee: Identifier[430,435] name="later"
  body[4]: FunctionDeclaration[441,632]
    id: Identifier[450,457] name="aliased"
    params: Identifier[458,463] name="bytes"
    body: BlockStatement[465,632]
      body[0]: VariableDeclaration[468,489] kind="var"
        declarations: VariableDeclarator[472,488]
          id: Identifier[472,476] name="args"
          init: Identifier[479,488] name="arguments"
      body[1]: FunctionDeclaration[491,528]
        id: Identifier[500,506] name="change"
        body: BlockStatement[509,528]
          body: ExpressionStatement[513,525]
            expression: AssignmentExpression[513,524] operator="="
              left: MemberExpression[513,520] computed
                object: Identifier[513,517] name="args"
                property: Literal[518,519] value=0 raw="0"
              right: Literal[523,524] value=2 raw="2"
      body[2]: VariableDeclaration[530,602] kind="var"
        declarations: VariableDeclarator[534,601]
          id: Identifier[534,540] name="result"
          init: CallExpression[543,601]
            callee: FunctionExpression[544,593]
              params: Identifier[554,559] name="value"
              body: BlockStatement[561,593]
                body[0]: ExpressionStatement[565,574]
                  expression: CallExpression[565,573]
                    callee: Identifier[565,571] name="change"
                body[1]: ReturnStatement[577,590]
                  argument: Identifier[584,589] name="value"
            arguments: Identifier[595,600] name="bytes"
      body[3]: ExpressionStatement[604,614]
        expression: AssignmentExpression[604,613] operator="="
          left: Identifier[604,609] name="bytes"
          right: Literal[612,613] value=3 raw="3"
      body[4]: ReturnStatement[616,630]
        argument: Identifier[623,629] name="result"
  body[5]: ExpressionStatement[633,703]
    expression: CallExpression[633,702]
      callee: MemberExpression[633,644]
        object: Identifier[633,640] name="console"
        property: Identifier[641,644] name="log"
      arguments[0]: CallExpression[645,655]
        callee: Identifier[645,652] name="toBytes"
        arguments: Literal[653,654] value=1 raw="1"
      arguments[1]: CallExpression[657,666]
        callee: Identifier[657,663] name="before"
        arguments: Literal[664,665] value=1 raw="1"
      arguments[2]: CallExpression[668,677]
        callee: Identifier[668,674] name="writes"
        arguments: Literal[675,676] value=1 raw="1"
      arguments[3]: CallExpression[679,689]
        callee: Identifier[679,686] name="closure"
        arguments: Literal[687,688] value=1 raw="1"
      arguments[4]: CallExpression[691,701]
        callee: Identifier[691,698] name="aliased"
        arguments: Literal[699,700] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function toBytes(bytes) {
  if (
    !function (value) {
      return ArrayBuffer.isView(value);
    }(bytes)
  ) bytes = [bytes];
  return bytes;
}
function before(bytes) {
  bytes = 2;
  return function (value) {
    return value + 1;
  }(bytes);
}
function writes(bytes) {
  return function (value) {
    return bytes = 3, value;
  }(bytes);
}
function closure(bytes) {
  var later =
    function (value) {
      return () => value;
    }(bytes);
  bytes = 4;
  return later();
}
function aliased(bytes) {
  var args = arguments;
  function change() {
    args[0] = 2;
  }
  var result =
    function (value) {
      change();
      return value;
    }(bytes);
  bytes = 3;
  return result;
}
console.log(toBytes(1), before(1), writes(1), closure(1), aliased(1));
```

## prints {"mode":"minify"}: code

```
function toBytes(bytes){if(!function(value){return ArrayBuffer.isView(value)}(bytes))bytes=[bytes];return bytes}function before(bytes){bytes=2;return function(value){return value+1}(bytes)}function writes(bytes){return function(value){return bytes=3,value}(bytes)}function closure(bytes){var later=function(value){return()=>value}(bytes);bytes=4;return later()}function aliased(bytes){var args=arguments;function change(){args[0]=2}var result=function(value){change();return value}(bytes);bytes=3;return result}console.log(toBytes(1),before(1),writes(1),closure(1),aliased(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function toBytes(bytes){return ArrayBuffer.isView(bytes)||(bytes=[bytes]),bytes}function before(bytes){return 3}function writes(bytes){return function(value){return bytes=3,value}(bytes)}function closure(bytes){var later=function(value){return()=>value}(bytes);return later()}function aliased(bytes){var args=arguments,result=function(value){return args[0]=2,value}(bytes);return bytes=3,result}console.log(toBytes(1),before(1),writes(1),closure(1),aliased(1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function toBytes(e){return ArrayBuffer.isView(e)||(e=[e]),e}function before(e){return 3}function writes(e){return function(t){return e=3,t}(e)}function closure(e){var t=function(e){return()=>e}(e);return t()}function aliased(e){var t=arguments,r=function(e){return t[0]=2,e}(e);return e=3,r}console.log(toBytes(1),before(1),writes(1),closure(1),aliased(1));
```

## prints {"mode":"copy"}: code

```
function toBytes(bytes) {
	if (!(function (value) { return ArrayBuffer.isView(value); })(bytes)) bytes = [bytes];
	return bytes;
}
function before(bytes) {
	bytes = 2;
	return (function (value) { return value + 1; })(bytes);
}
function writes(bytes) {
	return (function (value) { return (bytes = 3), value; })(bytes);
}
function closure(bytes) {
	var later = (function (value) { return () => value; })(bytes);
	bytes = 4;
	return later();
}
function aliased(bytes) {
	var args = arguments;
	function change() {
		args[0] = 2;
	}
	var result = (function (value) {
		change();
		return value;
	})(bytes);
	bytes = 3;
	return result;
}
console.log(toBytes(1), before(1), writes(1), closure(1), aliased(1));

```
