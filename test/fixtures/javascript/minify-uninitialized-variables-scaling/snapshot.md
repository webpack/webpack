## tokenizes: tokens

```
length 421, sha256 091a284cb380bc29
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[19,22] name[23,29] ,[29,30] name[30,36] ,[36,37] name[37,43] ,[43,44] name[44,50] ;[50,51] if[54,56] ([57,58] false[58,63] )[63,64] name[65,71] 
…
;[73,74] name[77,84] .[84,85] name[85,88] ([88,89] {[89,90] }[90,91] .[91,92] name[92,100] ([100,101] )[101,102] )[102,103] ;[103,104] }[106,107] name[108,111] ([111,112] )[112,113] ;[113,114] end=114
```

## parses: tree

```
length 1414, sha256 e102ce9d7ea96fb3
Program[0,114] sourceType="module"
  body[0]: FunctionDeclaration[0,107]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,107]
      body[0]: VariableDeclaration[19,51] kind="var"
     
…
xpression[89,91]
              property: Identifier[92,100] name="toString"
  body[1]: ExpressionStatement[108,114]
    expression: CallExpression[108,113]
      callee: Identifier[108,111] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var value0, value1, value2, value3;
  if (false) value0.x;
  console.log({}.toString());
}
run();
```

## prints {"mode":"minify"}: code

```
function run(){var value0,value1,value2,value3;if(false)value0.x;console.log({}.toString())}run();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(){console.log({}.toString())}run();
```

## prints {"mode":"copy"}: code

```
function run() {
		var value0,value1,value2,value3;
		if (false) value0.x;
		console.log({}.toString());
	} run();
```
