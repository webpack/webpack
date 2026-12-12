## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] name[42,48] ;[48,49] if[51,53] ([54,55] name[55,60] </>/<=/>=[61,62] num[63,64] )[64,65] {[66,67] name[70,76] =[77,78] ([79,80] name[80,83] .[83,84] name[84,88] ([88,89] string[89,94|90,93]="big" )[94,95] ,[95,96] num[97,98] )[98,99] ;[99,100] }[102,103] else[104,108] {[109,110] name[113,119] =[120,121] ([122,123] name[123,126] .[126,127] name[127,131] ([131,132] string[132,139|133,138]="small" )[139,140] ,[140,141] num[142,143] )[143,144] ;[144,145] }[147,148] return[150,156] name[157,163] ;[163,164] }[165,166] function[167,175] name[176,181] ([181,182] name[182,187] )[187,188] {[189,190] name[192,195] name[196,202] ;[202,203] if[205,207] ([208,209] name[209,214] </>/<=/>=[215,216] num[217,218] )[218,219] name[220,226] =[227,228] string[229,234|230,233]="big" ;[234,235] else[237,241] if[242,244] ([245,246] name[246,251] )[251,252] name[253,259] =[260,261] string[262,268|263,267]="some" ;[268,269] else[271,275] name[276,282] =[283,284] string[285,291|286,290]="none" ;[291,292] name[294,297] .[297,298] name[298,302] ([302,303] name[303,309] )[309,310] ;[310,311] return[313,319] name[320,326] ;[326,327] }[328,329] name[330,337] .[337,338] name[338,341] ([341,342] name[342,346] ([346,347] num[347,348] )[348,349] ,[349,350] name[351,355] ([355,356] num[356,357] )[357,358] ,[358,359] name[360,365] ([365,366] num[366,367] )[367,368] ,[368,369] name[370,375] ([375,376] num[376,377] )[377,378] ,[378,379] name[380,385] ([385,386] num[386,387] )[387,388] ,[388,389] name[390,393] .[393,394] name[394,398] ([398,399] )[399,400] )[400,401] ;[401,402] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,166]
    id: Identifier[23,27] name="pick"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,166]
      body[0]: VariableDeclaration[38,49] kind="let"
        declarations: VariableDeclarator[42,48]
          id: Identifier[42,48] name="result"
      body[1]: IfStatement[51,148]
        test: BinaryExpression[55,64] operator=">"
          left: Identifier[55,60] name="value"
          right: Literal[63,64] value=2 raw="2"
        consequent: BlockStatement[66,103]
          body: ExpressionStatement[70,100]
            expression: AssignmentExpression[70,99] operator="="
              left: Identifier[70,76] name="result"
              right: SequenceExpression[80,98]
                expressions[0]: CallExpression[80,95]
                  callee: MemberExpression[80,88]
                    object: Identifier[80,83] name="log"
                    property: Identifier[84,88] name="push"
                  arguments: Literal[89,94] value="big" raw="\"big\""
                expressions[1]: Literal[97,98] value=4 raw="4"
        alternate: BlockStatement[109,148]
          body: ExpressionStatement[113,145]
            expression: AssignmentExpression[113,144] operator="="
              left: Identifier[113,119] name="result"
              right: SequenceExpression[123,143]
                expressions[0]: CallExpression[123,140]
                  callee: MemberExpression[123,131]
                    object: Identifier[123,126] name="log"
                    property: Identifier[127,131] name="push"
                  arguments: Literal[132,139] value="small" raw="\"small\""
                expressions[1]: Literal[142,143] value=5 raw="5"
      body[2]: ReturnStatement[150,164]
        argument: Identifier[157,163] name="result"
  body[2]: FunctionDeclaration[167,329]
    id: Identifier[176,181] name="chain"
    params: Identifier[182,187] name="value"
    body: BlockStatement[189,329]
      body[0]: VariableDeclaration[192,203] kind="let"
        declarations: VariableDeclarator[196,202]
          id: Identifier[196,202] name="result"
      body[1]: IfStatement[205,292]
        test: BinaryExpression[209,218] operator=">"
          left: Identifier[209,214] name="value"
          right: Literal[217,218] value=2 raw="2"
        consequent: ExpressionStatement[220,235]
          expression: AssignmentExpression[220,234] operator="="
            left: Identifier[220,226] name="result"
            right: Literal[229,234] value="big" raw="\"big\""
        alternate: IfStatement[242,292]
          test: Identifier[246,251] name="value"
          consequent: ExpressionStatement[253,269]
            expression: AssignmentExpression[253,268] operator="="
              left: Identifier[253,259] name="result"
              right: Literal[262,268] value="some" raw="\"some\""
          alternate: ExpressionStatement[276,292]
            expression: AssignmentExpression[276,291] operator="="
              left: Identifier[276,282] name="result"
              right: Literal[285,291] value="none" raw="\"none\""
      body[2]: ExpressionStatement[294,311]
        expression: CallExpression[294,310]
          callee: MemberExpression[294,302]
            object: Identifier[294,297] name="log"
            property: Identifier[298,302] name="push"
          arguments: Identifier[303,309] name="result"
      body[3]: ReturnStatement[313,327]
        argument: Identifier[320,326] name="result"
  body[3]: ExpressionStatement[330,402]
    expression: CallExpression[330,401]
      callee: MemberExpression[330,341]
        object: Identifier[330,337] name="console"
        property: Identifier[338,341] name="log"
      arguments[0]: CallExpression[342,349]
        callee: Identifier[342,346] name="pick"
        arguments: Literal[347,348] value=3 raw="3"
      arguments[1]: CallExpression[351,358]
        callee: Identifier[351,355] name="pick"
        arguments: Literal[356,357] value=1 raw="1"
      arguments[2]: CallExpression[360,368]
        callee: Identifier[360,365] name="chain"
        arguments: Literal[366,367] value=3 raw="3"
      arguments[3]: CallExpression[370,378]
        callee: Identifier[370,375] name="chain"
        arguments: Literal[376,377] value=1 raw="1"
      arguments[4]: CallExpression[380,388]
        callee: Identifier[380,385] name="chain"
        arguments: Literal[386,387] value=0 raw="0"
      arguments[5]: CallExpression[390,400]
        callee: MemberExpression[390,398]
          object: Identifier[390,393] name="log"
          property: Identifier[394,398] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function pick(value) {
  let result;
  if (value > 2) {
    result = (log.push("big"), 4);
  } else {
    result = (log.push("small"), 5);
  }
  return result;
}
function chain(value) {
  let result;
  if (value > 2) result = "big"; else if (value) result = "some"; else result =
    "none";
  log.push(result);
  return result;
}
console.log(pick(3), pick(1), chain(3), chain(1), chain(0), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function pick(value){let result;if(value>2){result=(log.push("big"),4)}else{result=(log.push("small"),5)}return result}function chain(value){let result;if(value>2)result="big";else if(value)result="some";else result="none";log.push(result);return result}console.log(pick(3),pick(1),chain(3),chain(1),chain(0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function pick(value){return value>2?(log.push("big"),4):(log.push("small"),5)}function chain(value){let result;return result=value>2?"big":value?"some":"none",log.push(result),result}console.log(pick(3),pick(1),chain(3),chain(1),chain(0),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function pick(value){return value>2?(log.push(`big`),4):(log.push(`small`),5)}function chain(value){let result;return result=value>2?`big`:value?`some`:`none`,log.push(result),result}console.log(pick(3),pick(1),chain(3),chain(1),chain(0),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function pick(value) {
	let result;
	if (value > 2) {
		result = (log.push("big"), 4);
	} else {
		result = (log.push("small"), 5);
	}
	return result;
}
function chain(value) {
	let result;
	if (value > 2) result = "big";
	else if (value) result = "some";
	else result = "none";
	log.push(result);
	return result;
}
console.log(pick(3), pick(1), chain(3), chain(1), chain(0), log.join());

```
