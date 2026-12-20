## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] }[13,14] ;[14,15] function[16,24] name[25,30] ([30,31] name[31,32] ,[32,33] name[34,35] )[35,36] {[37,38] var[40,43] name[44,50] ;[50,51] if[53,55] ([56,57] name[57,58] )[58,59] {[60,61] name[64,70] =[71,72] name[73,77] ([77,78] name[78,79] )[79,80] ;[80,81] if[84,86] ([87,88] !/~[88,89] name[89,95] )[95,96] return[97,103] num[104,105] ;[105,106] name[109,110] .[110,111] name[111,115] =[116,117] name[118,124] ;[124,125] }[127,128] else[129,133] {[134,135] name[138,144] =[145,146] name[147,151] ([151,152] name[152,153] )[153,154] ;[154,155] name[158,159] .[159,160] name[160,164] =[165,166] name[167,173] ;[173,174] }[176,177] }[178,179] function[180,188] name[189,193] ([193,194] name[194,199] )[199,200] {[201,202] return[204,210] name[211,216] ;[216,217] }[218,219] function[220,228] name[229,236] ([236,237] name[237,238] ,[238,239] name[240,241] )[241,242] {[243,244] var[246,249] name[250,255] =[256,257] [[258,259] name[259,260] .[260,261] name[261,262] ,[262,263] name[264,265] .[265,266] name[266,267] ][267,268] ;[268,269] name[271,272] =[273,274] name[275,276] =[277,278] null[279,283] ;[283,284] return[286,292] function[293,301] ([302,303] )[303,304] {[305,306] return[309,315] name[316,321] .[321,322] name[322,326] ([326,327] )[327,328] ;[328,329] }[331,332] ;[332,333] }[334,335] name[336,341] ([341,342] num[342,343] ,[343,344] name[345,350] )[350,351] ;[351,352] name[353,360] .[360,361] name[361,364] ([364,365] name[365,372] ([372,373] {[373,374] name[375,376] :[376,377] num[378,379] }[380,381] ,[381,382] {[383,384] name[385,386] :[386,387] num[388,389] }[390,391] )[391,392] ([392,393] )[393,394] )[394,395] ;[395,396] name[397,404] .[404,405] name[405,408] ([408,409] name[409,414] .[414,415] name[415,419] ==/!=/===/!==[420,423] name[424,429] )[429,430] ;[430,431] end=432
```

## parses: tree

```
Program[0,432] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="hosts"
      init: ObjectExpression[12,14]
  body[1]: FunctionDeclaration[16,179]
    id: Identifier[25,30] name="parse"
    params[0]: Identifier[31,32] name="a"
    params[1]: Identifier[34,35] name="b"
    body: BlockStatement[37,179]
      body[0]: VariableDeclaration[40,51] kind="var"
        declarations: VariableDeclarator[44,50]
          id: Identifier[44,50] name="result"
      body[1]: IfStatement[53,177]
        test: Identifier[57,58] name="a"
        consequent: BlockStatement[60,128]
          body[0]: ExpressionStatement[64,81]
            expression: AssignmentExpression[64,80] operator="="
              left: Identifier[64,70] name="result"
              right: CallExpression[73,80]
                callee: Identifier[73,77] name="read"
                arguments: Identifier[78,79] name="a"
          body[1]: IfStatement[84,106]
            test: UnaryExpression[88,95] prefix operator="!"
              argument: Identifier[89,95] name="result"
            consequent: ReturnStatement[97,106]
              argument: Literal[104,105] value=1 raw="1"
          body[2]: ExpressionStatement[109,125]
            expression: AssignmentExpression[109,124] operator="="
              left: MemberExpression[109,115]
                object: Identifier[109,110] name="b"
                property: Identifier[111,115] name="host"
              right: Identifier[118,124] name="result"
        alternate: BlockStatement[134,177]
          body[0]: ExpressionStatement[138,155]
            expression: AssignmentExpression[138,154] operator="="
              left: Identifier[138,144] name="result"
              right: CallExpression[147,154]
                callee: Identifier[147,151] name="read"
                arguments: Identifier[152,153] name="b"
          body[1]: ExpressionStatement[158,174]
            expression: AssignmentExpression[158,173] operator="="
              left: MemberExpression[158,164]
                object: Identifier[158,159] name="b"
                property: Identifier[160,164] name="host"
              right: Identifier[167,173] name="result"
  body[2]: FunctionDeclaration[180,219]
    id: Identifier[189,193] name="read"
    params: Identifier[194,199] name="value"
    body: BlockStatement[201,219]
      body: ReturnStatement[204,217]
        argument: Identifier[211,216] name="value"
  body[3]: FunctionDeclaration[220,335]
    id: Identifier[229,236] name="chained"
    params[0]: Identifier[237,238] name="a"
    params[1]: Identifier[240,241] name="o"
    body: BlockStatement[243,335]
      body[0]: VariableDeclaration[246,269] kind="var"
        declarations: VariableDeclarator[250,268]
          id: Identifier[250,255] name="parts"
          init: ArrayExpression[258,268]
            elements[0]: MemberExpression[259,262]
              object: Identifier[259,260] name="a"
              property: Identifier[261,262] name="x"
            elements[1]: MemberExpression[264,267]
              object: Identifier[264,265] name="o"
              property: Identifier[266,267] name="x"
      body[1]: ExpressionStatement[271,284]
        expression: AssignmentExpression[271,283] operator="="
          left: Identifier[271,272] name="a"
          right: AssignmentExpression[275,283] operator="="
            left: Identifier[275,276] name="o"
            right: Literal[279,283] raw="null"
      body[2]: ReturnStatement[286,333]
        argument: FunctionExpression[293,332]
          body: BlockStatement[305,332]
            body: ReturnStatement[309,329]
              argument: CallExpression[316,328]
                callee: MemberExpression[316,326]
                  object: Identifier[316,321] name="parts"
                  property: Identifier[322,326] name="join"
  body[4]: ExpressionStatement[336,352]
    expression: CallExpression[336,351]
      callee: Identifier[336,341] name="parse"
      arguments[0]: Literal[342,343] value=0 raw="0"
      arguments[1]: Identifier[345,350] name="hosts"
  body[5]: ExpressionStatement[353,396]
    expression: CallExpression[353,395]
      callee: MemberExpression[353,364]
        object: Identifier[353,360] name="console"
        property: Identifier[361,364] name="log"
      arguments: CallExpression[365,394]
        callee: CallExpression[365,392]
          callee: Identifier[365,372] name="chained"
          arguments[0]: ObjectExpression[373,381]
            properties: Property[375,379] kind="init"
              key: Identifier[375,376] name="x"
              value: Literal[378,379] value=1 raw="1"
          arguments[1]: ObjectExpression[383,391]
            properties: Property[385,389] kind="init"
              key: Identifier[385,386] name="x"
              value: Literal[388,389] value=2 raw="2"
  body[6]: ExpressionStatement[397,431]
    expression: CallExpression[397,430]
      callee: MemberExpression[397,408]
        object: Identifier[397,404] name="console"
        property: Identifier[405,408] name="log"
      arguments: BinaryExpression[409,429] operator="==="
        left: MemberExpression[409,419]
          object: Identifier[409,414] name="hosts"
          property: Identifier[415,419] name="host"
        right: Identifier[424,429] name="hosts"
```

## prints {"mode":"beautify"}: code

```
var hosts = {};
function parse(a, b) {
  var result;
  if (a) {
    result = read(a);
    if (!result) return 1;
    b.host = result;
  } else {
    result = read(b);
    b.host = result;
  }
}
function read(value) {
  return value;
}
function chained(a, o) {
  var parts = [a.x, o.x];
  a = o = null;
  return function () {
    return parts.join();
  };
}
parse(0, hosts);
console.log(chained({ x: 1 }, { x: 2 })());
console.log(hosts.host === hosts);
```

## prints {"mode":"minify"}: code

```
var hosts={};function parse(a,b){var result;if(a){result=read(a);if(!result)return 1;b.host=result}else{result=read(b);b.host=result}}function read(value){return value}function chained(a,o){var parts=[a.x,o.x];a=o=null;return function(){return parts.join()}}parse(0,hosts);console.log(chained({x:1},{x:2})());console.log(hosts.host===hosts);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hosts={};function parse(a,b){var result;if(a){if(!(result=read(a)))return 1}else result=read(b);b.host=result}function read(value){return value}function chained(a,o){var parts=[a.x,o.x];return function(){return parts.join()}}parse(0,hosts),console.log(chained({x:1},{x:2})()),console.log(hosts.host===hosts);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var hosts={};function parse(a,b){var result;if(a){if(!(result=read(a)))return 1}else result=read(b);b.host=result}function read(value){return value}function chained(a,o){var parts=[a.x,o.x];return function(){return parts.join()}}parse(0,hosts),console.log(chained({x:1},{x:2})()),console.log(hosts.host===hosts);
```

## prints {"mode":"copy"}: code

```
var hosts = {};
function parse(a, b) {
	var result;
	if (a) {
		result = read(a);
		if (!result) return 1;
		b.host = result;
	} else {
		result = read(b);
		b.host = result;
	}
}
function read(value) {
	return value;
}
function chained(a, o) {
	var parts = [a.x, o.x];
	a = o = null;
	return function () {
		return parts.join();
	};
}
parse(0, hosts);
console.log(chained({ x: 1 }, { x: 2 })());
console.log(hosts.host === hosts);

```
