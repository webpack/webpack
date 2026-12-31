## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] switch[23,29] ([30,31] name[31,36] )[36,37] {[38,39] case[42,46] num[47,48] :[48,49] throw[53,58] name[59,64] ;[64,65] default[68,75] :[75,76] name[80,85] =[86,87] num[88,89] ;[89,90] }[92,93] throw[95,100] name[101,106] ;[106,107] }[108,109] try[110,113] {[114,115] name[117,120] ([120,121] num[121,122] )[122,123] ;[123,124] }[125,126] catch[127,132] ([133,134] name[134,139] )[139,140] {[141,142] name[144,151] .[151,152] name[152,155] ([155,156] name[156,161] )[161,162] ;[162,163] }[164,165] try[166,169] {[170,171] name[173,176] ([176,177] num[177,178] )[178,179] ;[179,180] }[181,182] catch[183,188] ([189,190] name[190,195] )[195,196] {[197,198] name[200,207] .[207,208] name[208,211] ([211,212] name[212,217] )[217,218] ;[218,219] }[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: FunctionDeclaration[0,109]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="value"
    body: BlockStatement[20,109]
      body[0]: SwitchStatement[23,93]
        discriminant: Identifier[31,36] name="value"
        cases[0]: SwitchCase[42,65]
          test: Literal[47,48] value=1 raw="1"
          consequent: ThrowStatement[53,65]
            argument: Identifier[59,64] name="value"
        cases[1]: SwitchCase[68,90]
          consequent: ExpressionStatement[80,90]
            expression: AssignmentExpression[80,89] operator="="
              left: Identifier[80,85] name="value"
              right: Literal[88,89] value=3 raw="3"
      body[1]: ThrowStatement[95,107]
        argument: Identifier[101,106] name="value"
  body[1]: TryStatement[110,165]
    block: BlockStatement[114,126]
      body: ExpressionStatement[117,124]
        expression: CallExpression[117,123]
          callee: Identifier[117,120] name="run"
          arguments: Literal[121,122] value=1 raw="1"
    handler: CatchClause[127,165]
      param: Identifier[134,139] name="error"
      body: BlockStatement[141,165]
        body: ExpressionStatement[144,163]
          expression: CallExpression[144,162]
            callee: MemberExpression[144,155]
              object: Identifier[144,151] name="console"
              property: Identifier[152,155] name="log"
            arguments: Identifier[156,161] name="error"
  body[2]: TryStatement[166,221]
    block: BlockStatement[170,182]
      body: ExpressionStatement[173,180]
        expression: CallExpression[173,179]
          callee: Identifier[173,176] name="run"
          arguments: Literal[177,178] value=2 raw="2"
    handler: CatchClause[183,221]
      param: Identifier[190,195] name="error"
      body: BlockStatement[197,221]
        body: ExpressionStatement[200,219]
          expression: CallExpression[200,218]
            callee: MemberExpression[200,211]
              object: Identifier[200,207] name="console"
              property: Identifier[208,211] name="log"
            arguments: Identifier[212,217] name="error"
```

## prints {"mode":"beautify"}: code

```
function run(value) {
  switch (value) {
    case 1:
      throw value;
    default:
      value = 3;
  }
  throw value;
}
try {
  run(1);
} catch (error) {
  console.log(error);
}
try {
  run(2);
} catch (error) {
  console.log(error);
}
```

## prints {"mode":"minify"}: code

```
function run(value){switch(value){case 1:throw value;default:value=3}throw value}try{run(1)}catch(error){console.log(error)}try{run(2)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(value){if(value!==1)value=3;throw value}try{run(1)}catch(error){console.log(error)}try{run(2)}catch(error){console.log(error)}
```

## prints {"mode":"copy"}: code

```
function run(value) {
	switch (value) {
		case 1:
			throw value;
		default:
			value = 3;
	}
	throw value;
}
try {
	run(1);
} catch (error) {
	console.log(error);
}
try {
	run(2);
} catch (error) {
	console.log(error);
}

```
