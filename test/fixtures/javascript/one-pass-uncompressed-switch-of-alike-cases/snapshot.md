## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] )[14,15] {[16,17] var[19,22] name[23,26] =[27,28] [[29,30] ][30,31] ;[31,32] switch[34,40] ([41,42] name[42,43] )[43,44] {[45,46] case[49,53] +/-[54,55] num[55,56] :[56,57] break[61,66] ;[66,67] case[70,74] +/-[75,76] num[76,77] :[77,78] break[82,87] ;[87,88] case[91,95] num[96,97] :[97,98] }[100,101] switch[103,109] ([110,111] name[111,112] )[112,113] {[114,115] case[118,122] num[123,124] :[124,125] name[129,132] .[132,133] name[133,137] ([137,138] string[138,141|139,140]="a" )[141,142] ;[142,143] break[147,152] ;[152,153] case[156,160] num[161,162] :[162,163] name[167,170] .[170,171] name[171,175] ([175,176] string[176,179|177,178]="b" )[179,180] ;[180,181] break[185,190] ;[190,191] case[194,198] num[199,200] :[200,201] name[205,208] .[208,209] name[209,213] ([213,214] string[214,217|215,216]="a" )[217,218] ;[218,219] break[223,228] ;[228,229] }[231,232] return[234,240] name[241,244] ;[244,245] }[246,247] name[248,255] .[255,256] name[256,259] ([259,260] name[260,263] ([263,264] +/-[264,265] num[265,266] )[266,267] ,[267,268] name[269,272] ([272,273] num[273,274] )[274,275] ,[275,276] name[277,280] ([280,281] num[281,282] )[282,283] )[283,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: FunctionDeclaration[0,247]
    id: Identifier[9,12] name="run"
    params: Identifier[13,14] name="x"
    body: BlockStatement[16,247]
      body[0]: VariableDeclaration[19,32] kind="var"
        declarations: VariableDeclarator[23,31]
          id: Identifier[23,26] name="log"
          init: ArrayExpression[29,31]
      body[1]: SwitchStatement[34,101]
        discriminant: Identifier[42,43] name="x"
        cases[0]: SwitchCase[49,67]
          test: UnaryExpression[54,56] prefix operator="-"
            argument: Literal[55,56] value=4 raw="4"
          consequent: BreakStatement[61,67]
        cases[1]: SwitchCase[70,88]
          test: UnaryExpression[75,77] prefix operator="-"
            argument: Literal[76,77] value=4 raw="4"
          consequent: BreakStatement[82,88]
        cases[2]: SwitchCase[91,98]
          test: Literal[96,97] value=0 raw="0"
      body[2]: SwitchStatement[103,232]
        discriminant: Identifier[111,112] name="x"
        cases[0]: SwitchCase[118,153]
          test: Literal[123,124] value=1 raw="1"
          consequent[0]: ExpressionStatement[129,143]
            expression: CallExpression[129,142]
              callee: MemberExpression[129,137]
                object: Identifier[129,132] name="log"
                property: Identifier[133,137] name="push"
              arguments: Literal[138,141] value="a" raw="\"a\""
          consequent[1]: BreakStatement[147,153]
        cases[1]: SwitchCase[156,191]
          test: Literal[161,162] value=2 raw="2"
          consequent[0]: ExpressionStatement[167,181]
            expression: CallExpression[167,180]
              callee: MemberExpression[167,175]
                object: Identifier[167,170] name="log"
                property: Identifier[171,175] name="push"
              arguments: Literal[176,179] value="b" raw="\"b\""
          consequent[1]: BreakStatement[185,191]
        cases[2]: SwitchCase[194,229]
          test: Literal[199,200] value=1 raw="1"
          consequent[0]: ExpressionStatement[205,219]
            expression: CallExpression[205,218]
              callee: MemberExpression[205,213]
                object: Identifier[205,208] name="log"
                property: Identifier[209,213] name="push"
              arguments: Literal[214,217] value="a" raw="\"a\""
          consequent[1]: BreakStatement[223,229]
      body[3]: ReturnStatement[234,245]
        argument: Identifier[241,244] name="log"
  body[1]: ExpressionStatement[248,285]
    expression: CallExpression[248,284]
      callee: MemberExpression[248,259]
        object: Identifier[248,255] name="console"
        property: Identifier[256,259] name="log"
      arguments[0]: CallExpression[260,267]
        callee: Identifier[260,263] name="run"
        arguments: UnaryExpression[264,266] prefix operator="-"
          argument: Literal[265,266] value=4 raw="4"
      arguments[1]: CallExpression[269,275]
        callee: Identifier[269,272] name="run"
        arguments: Literal[273,274] value=1 raw="1"
      arguments[2]: CallExpression[277,283]
        callee: Identifier[277,280] name="run"
        arguments: Literal[281,282] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function run(x) {
  var log = [];
  switch (x) {
    case -4:
      break;
    case -4:
      break;
    case 0:
  }
  switch (x) {
    case 1:
      log.push("a");
      break;
    case 2:
      log.push("b");
      break;
    case 1:
      log.push("a");
      break;
  }
  return log;
}
console.log(run(-4), run(1), run(2));
```

## prints {"mode":"minify"}: code

```
function run(x){var log=[];switch(x){case-4:break;case-4:break;case 0:}switch(x){case 1:log.push("a");break;case 2:log.push("b");break;case 1:log.push("a");break}return log}console.log(run(-4),run(1),run(2));
```

## prints {"mode":"minify","compress":false}: code

```
function run(a){var e=[];switch(a){case-4:break;case-4:break;case 0:}switch(a){case 1:e.push("a");break;case 2:e.push("b");break;case 1:e.push("a");break}return e}console.log(run(-4),run(1),run(2));
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function run(x){var log=[];switch(x){case-4:break;case-4:break;case 0:}switch(x){case 1:log.push("a");break;case 2:log.push("b");break;case 1:log.push("a");break}return log}console.log(run(-4),run(1),run(2));
```

## prints {"mode":"copy"}: code

```
function run(x) {
	var log = [];
	switch (x) {
		case -4:
			break;
		case -4:
			break;
		case 0:
	}
	switch (x) {
		case 1:
			log.push("a");
			break;
		case 2:
			log.push("b");
			break;
		case 1:
			log.push("a");
			break;
	}
	return log;
}
console.log(run(-4), run(1), run(2));

```
