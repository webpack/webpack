## tokenizes: tokens

```
var[0,3] name[4,16] =[17,18] string[19,33|20,32]="Invalid host" ;[33,34] function[35,43] name[44,53] ([53,54] name[54,57] ,[57,58] name[59,64] )[64,65] {[66,67] var[69,72] name[73,79] ;[79,80] if[82,84] ([85,86] name[86,91] .[91,92] name[92,98] ([98,99] num[99,100] )[100,101] ==/!=/===/!==[102,104] string[105,108|106,107]="[" )[108,109] {[110,111] if[114,116] ([117,118] name[118,123] .[123,124] name[124,130] ([130,131] name[131,136] .[136,137] name[137,143] +/-[144,145] num[146,147] )[147,148] ==/!=/===/!==[149,151] string[152,155|153,154]="]" )[155,156] return[157,163] name[164,176] ;[176,177] name[180,186] =[187,188] name[189,200] ([200,201] name[201,206] .[206,207] name[207,212] ([212,213] num[213,214] ,[214,215] +/-[216,217] num[217,218] )[218,219] )[219,220] ;[220,221] if[224,226] ([227,228] !/~[228,229] name[229,235] )[235,236] return[237,243] name[244,256] ;[256,257] name[260,263] .[263,264] name[264,268] =[269,270] name[271,277] ;[277,278] }[280,281] else[282,286] {[287,288] if[291,293] ([294,295] regexp[295,299|296,298]=/\s/ .[299,300] name[300,304] ([304,305] name[305,310] )[310,311] )[311,312] return[313,319] name[320,332] ;[332,333] name[336,342] =[343,344] name[345,356] ([356,357] name[357,362] )[362,363] ;[363,364] if[367,369] ([370,371] name[371,377] ==/!=/===/!==[378,381] null[382,386] )[386,387] return[388,394] name[395,407] ;[407,408] name[411,414] .[414,415] name[415,419] =[420,421] name[422,428] ;[428,429] }[431,432] }[433,434] function[435,443] name[444,455] ([455,456] name[456,460] )[460,461] {[462,463] return[465,471] regexp[472,479|473,478]=/^\d+$/ .[479,480] name[480,484] ([484,485] name[485,489] )[489,490] ?[491,492] +/-[493,494] name[494,498] :[499,500] null[501,505] ;[505,506] }[507,508] var[509,512] name[513,516] =[517,518] {[519,520] }[520,521] ;[521,522] name[523,530] .[530,531] name[531,534] ([534,535] name[535,544] ([544,545] name[545,548] ,[548,549] string[550,556|551,555]="[12]" )[556,557] ,[557,558] name[559,562] .[562,563] name[563,567] ,[567,568] name[569,578] ([578,579] name[579,582] ,[582,583] string[584,589|585,588]="[x]" )[589,590] ,[590,591] name[592,601] ([601,602] name[602,605] ,[605,606] string[607,610|608,609]="7" )[610,611] ,[611,612] name[613,616] .[616,617] name[617,621] ,[621,622] name[623,632] ([632,633] name[633,636] ,[636,637] string[638,643|639,642]="a b" )[643,644] )[644,645] ;[645,646] end=647
```

## parses: tree

```
Program[0,647] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,16] name="INVALID_HOST"
      init: Literal[19,33] value="Invalid host" raw="\"Invalid host\""
  body[1]: FunctionDeclaration[35,434]
    id: Identifier[44,53] name="parseHost"
    params[0]: Identifier[54,57] name="url"
    params[1]: Identifier[59,64] name="input"
    body: BlockStatement[66,434]
      body[0]: VariableDeclaration[69,80] kind="var"
        declarations: VariableDeclarator[73,79]
          id: Identifier[73,79] name="result"
      body[1]: IfStatement[82,432]
        test: BinaryExpression[86,108] operator="=="
          left: CallExpression[86,101]
            callee: MemberExpression[86,98]
              object: Identifier[86,91] name="input"
              property: Identifier[92,98] name="charAt"
            arguments: Literal[99,100] value=0 raw="0"
          right: Literal[105,108] value="[" raw="\"[\""
        consequent: BlockStatement[110,281]
          body[0]: IfStatement[114,177]
            test: BinaryExpression[118,155] operator="!="
              left: CallExpression[118,148]
                callee: MemberExpression[118,130]
                  object: Identifier[118,123] name="input"
                  property: Identifier[124,130] name="charAt"
                arguments: BinaryExpression[131,147] operator="-"
                  left: MemberExpression[131,143]
                    object: Identifier[131,136] name="input"
                    property: Identifier[137,143] name="length"
                  right: Literal[146,147] value=1 raw="1"
              right: Literal[152,155] value="]" raw="\"]\""
            consequent: ReturnStatement[157,177]
              argument: Identifier[164,176] name="INVALID_HOST"
          body[1]: ExpressionStatement[180,221]
            expression: AssignmentExpression[180,220] operator="="
              left: Identifier[180,186] name="result"
              right: CallExpression[189,220]
                callee: Identifier[189,200] name="parseNumber"
                arguments: CallExpression[201,219]
                  callee: MemberExpression[201,212]
                    object: Identifier[201,206] name="input"
                    property: Identifier[207,212] name="slice"
                  arguments[0]: Literal[213,214] value=1 raw="1"
                  arguments[1]: UnaryExpression[216,218] prefix operator="-"
                    argument: Literal[217,218] value=1 raw="1"
          body[2]: IfStatement[224,257]
            test: UnaryExpression[228,235] prefix operator="!"
              argument: Identifier[229,235] name="result"
            consequent: ReturnStatement[237,257]
              argument: Identifier[244,256] name="INVALID_HOST"
          body[3]: ExpressionStatement[260,278]
            expression: AssignmentExpression[260,277] operator="="
              left: MemberExpression[260,268]
                object: Identifier[260,263] name="url"
                property: Identifier[264,268] name="host"
              right: Identifier[271,277] name="result"
        alternate: BlockStatement[287,432]
          body[0]: IfStatement[291,333]
            test: CallExpression[295,311]
              callee: MemberExpression[295,304]
                object: Literal[295,299] raw="/\\s/"
                property: Identifier[300,304] name="test"
              arguments: Identifier[305,310] name="input"
            consequent: ReturnStatement[313,333]
              argument: Identifier[320,332] name="INVALID_HOST"
          body[1]: ExpressionStatement[336,364]
            expression: AssignmentExpression[336,363] operator="="
              left: Identifier[336,342] name="result"
              right: CallExpression[345,363]
                callee: Identifier[345,356] name="parseNumber"
                arguments: Identifier[357,362] name="input"
          body[2]: IfStatement[367,408]
            test: BinaryExpression[371,386] operator="==="
              left: Identifier[371,377] name="result"
              right: Literal[382,386] raw="null"
            consequent: ReturnStatement[388,408]
              argument: Identifier[395,407] name="INVALID_HOST"
          body[3]: ExpressionStatement[411,429]
            expression: AssignmentExpression[411,428] operator="="
              left: MemberExpression[411,419]
                object: Identifier[411,414] name="url"
                property: Identifier[415,419] name="host"
              right: Identifier[422,428] name="result"
  body[2]: FunctionDeclaration[435,508]
    id: Identifier[444,455] name="parseNumber"
    params: Identifier[456,460] name="text"
    body: BlockStatement[462,508]
      body: ReturnStatement[465,506]
        argument: ConditionalExpression[472,505]
          test: CallExpression[472,490]
            callee: MemberExpression[472,484]
              object: Literal[472,479] raw="/^\\d+$/"
              property: Identifier[480,484] name="test"
            arguments: Identifier[485,489] name="text"
          consequent: UnaryExpression[493,498] prefix operator="+"
            argument: Identifier[494,498] name="text"
          alternate: Literal[501,505] raw="null"
  body[3]: VariableDeclaration[509,522] kind="var"
    declarations: VariableDeclarator[513,521]
      id: Identifier[513,516] name="url"
      init: ObjectExpression[519,521]
  body[4]: ExpressionStatement[523,646]
    expression: CallExpression[523,645]
      callee: MemberExpression[523,534]
        object: Identifier[523,530] name="console"
        property: Identifier[531,534] name="log"
      arguments[0]: CallExpression[535,557]
        callee: Identifier[535,544] name="parseHost"
        arguments[0]: Identifier[545,548] name="url"
        arguments[1]: Literal[550,556] value="[12]" raw="\"[12]\""
      arguments[1]: MemberExpression[559,567]
        object: Identifier[559,562] name="url"
        property: Identifier[563,567] name="host"
      arguments[2]: CallExpression[569,590]
        callee: Identifier[569,578] name="parseHost"
        arguments[0]: Identifier[579,582] name="url"
        arguments[1]: Literal[584,589] value="[x]" raw="\"[x]\""
      arguments[3]: CallExpression[592,611]
        callee: Identifier[592,601] name="parseHost"
        arguments[0]: Identifier[602,605] name="url"
        arguments[1]: Literal[607,610] value="7" raw="\"7\""
      arguments[4]: MemberExpression[613,621]
        object: Identifier[613,616] name="url"
        property: Identifier[617,621] name="host"
      arguments[5]: CallExpression[623,644]
        callee: Identifier[623,632] name="parseHost"
        arguments[0]: Identifier[633,636] name="url"
        arguments[1]: Literal[638,643] value="a b" raw="\"a b\""
```

## prints {"mode":"beautify"}: code

```
var INVALID_HOST = "Invalid host";
function parseHost(url, input) {
  var result;
  if (input.charAt(0) == "[") {
    if (input.charAt(input.length - 1) != "]") return INVALID_HOST;
    result = parseNumber(input.slice(1, -1));
    if (!result) return INVALID_HOST;
    url.host = result;
  } else {
    if (/\s/.test(input)) return INVALID_HOST;
    result = parseNumber(input);
    if (result === null) return INVALID_HOST;
    url.host = result;
  }
}
function parseNumber(text) {
  return /^\d+$/.test(text) ? +text : null;
}
var url = {};
console.log(
  parseHost(url, "[12]"),
  url.host,
  parseHost(url, "[x]"),
  parseHost(url, "7"),
  url.host,
  parseHost(url, "a b")
);
```

## prints {"mode":"minify"}: code

```
var INVALID_HOST="Invalid host";function parseHost(url,input){var result;if(input.charAt(0)=="["){if(input.charAt(input.length-1)!="]")return INVALID_HOST;result=parseNumber(input.slice(1,-1));if(!result)return INVALID_HOST;url.host=result}else{if(/\s/.test(input))return INVALID_HOST;result=parseNumber(input);if(result===null)return INVALID_HOST;url.host=result}}function parseNumber(text){return/^\d+$/.test(text)?+text:null}var url={};console.log(parseHost(url,"[12]"),url.host,parseHost(url,"[x]"),parseHost(url,"7"),url.host,parseHost(url,"a b"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var INVALID_HOST="Invalid host";function parseHost(url,input){var result;if(input.charAt(0)=="["){if(input.charAt(input.length-1)!="]"||!(result=parseNumber(input.slice(1,-1))))return INVALID_HOST}else if(/\s/.test(input)||(result=parseNumber(input))===null)return INVALID_HOST;url.host=result}function parseNumber(text){return/^\d+$/.test(text)?+text:null}var url={};console.log(parseHost(url,"[12]"),url.host,parseHost(url,"[x]"),parseHost(url,"7"),url.host,parseHost(url,"a b"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var INVALID_HOST=`Invalid host`;function parseHost(url,input){var result;if(input.charAt(0)==`[`){if(input.charAt(input.length-1)!=`]`||!(result=parseNumber(input.slice(1,-1))))return INVALID_HOST}else if(/\s/.test(input)||(result=parseNumber(input))===null)return INVALID_HOST;url.host=result}function parseNumber(text){return/^\d+$/.test(text)?+text:null}var url={};console.log(parseHost(url,`[12]`),url.host,parseHost(url,`[x]`),parseHost(url,`7`),url.host,parseHost(url,`a b`));
```

## prints {"mode":"copy"}: code

```
var INVALID_HOST = "Invalid host";
function parseHost(url, input) {
	var result;
	if (input.charAt(0) == "[") {
		if (input.charAt(input.length - 1) != "]") return INVALID_HOST;
		result = parseNumber(input.slice(1, -1));
		if (!result) return INVALID_HOST;
		url.host = result;
	} else {
		if (/\s/.test(input)) return INVALID_HOST;
		result = parseNumber(input);
		if (result === null) return INVALID_HOST;
		url.host = result;
	}
}
function parseNumber(text) {
	return /^\d+$/.test(text) ? +text : null;
}
var url = {};
console.log(parseHost(url, "[12]"), url.host, parseHost(url, "[x]"), parseHost(url, "7"), url.host, parseHost(url, "a b"));

```
