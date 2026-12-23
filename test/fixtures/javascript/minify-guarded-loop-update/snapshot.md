## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] ,[18,19] name[20,21] )[21,22] {[23,24] if[26,28] ([29,30] name[30,35] )[35,36] {[37,38] name[41,48] .[48,49] name[49,52] ([52,53] name[53,54] )[54,55] ;[55,56] name[59,60] ++/--[60,62] ;[62,63] }[65,66] for[68,71] ([72,73] ;[73,74] name[75,76] </>/<=/>=[77,78] num[79,80] ;[80,81] name[82,83] ++/--[83,85] )[85,86] name[87,94] .[94,95] name[95,98] ([98,99] name[99,100] )[100,101] ;[101,102] }[103,104] name[105,108] ([108,109] true[109,113] ,[113,114] num[115,116] )[116,117] ;[117,118] name[119,122] ([122,123] false[123,128] ,[128,129] num[130,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,18] name="ready"
    params[1]: Identifier[20,21] name="i"
    body: BlockStatement[23,104]
      body[0]: IfStatement[26,66]
        test: Identifier[30,35] name="ready"
        consequent: BlockStatement[37,66]
          body[0]: ExpressionStatement[41,56]
            expression: CallExpression[41,55]
              callee: MemberExpression[41,52]
                object: Identifier[41,48] name="console"
                property: Identifier[49,52] name="log"
              arguments: Identifier[53,54] name="i"
          body[1]: ExpressionStatement[59,63]
            expression: UpdateExpression[59,62] operator="++"
              argument: Identifier[59,60] name="i"
      body[1]: ForStatement[68,102]
        test: BinaryExpression[75,80] operator="<"
          left: Identifier[75,76] name="i"
          right: Literal[79,80] value=3 raw="3"
        update: UpdateExpression[82,85] operator="++"
          argument: Identifier[82,83] name="i"
        body: ExpressionStatement[87,102]
          expression: CallExpression[87,101]
            callee: MemberExpression[87,98]
              object: Identifier[87,94] name="console"
              property: Identifier[95,98] name="log"
            arguments: Identifier[99,100] name="i"
  body[1]: ExpressionStatement[105,118]
    expression: CallExpression[105,117]
      callee: Identifier[105,108] name="run"
      arguments[0]: Literal[109,113] value=true raw="true"
      arguments[1]: Literal[115,116] value=1 raw="1"
  body[2]: ExpressionStatement[119,133]
    expression: CallExpression[119,132]
      callee: Identifier[119,122] name="run"
      arguments[0]: Literal[123,128] value=false raw="false"
      arguments[1]: Literal[130,131] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function run(ready, i) {
  if (ready) {
    console.log(i);
    i++;
  }
  for (;i < 3; i++) console.log(i);
}
run(true, 1);
run(false, 2);
```

## prints {"mode":"minify"}: code

```
function run(ready,i){if(ready){console.log(i);i++}for(;i<3;i++)console.log(i)}run(true,1);run(false,2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(ready,i){for(ready&&(console.log(i),i++);i<3;i++)console.log(i)}run(!0,1),run(!1,2);
```

## prints {"mode":"copy"}: code

```
function run(ready, i) {
	if (ready) {
		console.log(i);
		i++;
	}
	for (; i < 3; i++) console.log(i);
}
run(true, 1);
run(false, 2);

```
