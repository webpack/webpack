## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] function[21,29] name[30,35] ([35,36] )[36,37] {[38,39] name[42,43] :[43,44] {[45,46] name[50,57] .[57,58] name[58,61] ([61,62] string[62,68|63,67]="PASS" ,[68,69] name[70,71] )[71,72] ;[72,73] break[77,82] name[83,84] ;[84,85] }[88,89] }[91,92] name[94,99] ([99,100] )[100,101] ;[101,102] }[103,104] name[105,110] ([110,111] num[111,112] )[112,113] ;[113,114] function[115,123] name[124,128] ([128,129] )[129,130] {[131,132] name[134,135] :[135,136] for[137,140] ([141,142] var[142,145] name[146,147] =[148,149] num[150,151] ;[151,152] name[153,154] </>/<=/>=[155,156] num[157,158] ;[158,159] name[160,161] ++/--[161,163] )[163,164] {[165,166] if[169,171] ([172,173] name[173,174] ==/!=/===/!==[175,178] num[179,180] )[180,181] continue[182,190] name[191,192] ;[192,193] name[196,203] .[203,204] name[204,207] ([207,208] string[208,211|209,210]="i" ,[211,212] name[213,214] )[214,215] ;[215,216] }[218,219] }[220,221] name[222,226] ([226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,14] name="outer"
    params: Identifier[15,16] name="x"
    body: BlockStatement[18,104]
      body[0]: FunctionDeclaration[21,92]
        id: Identifier[30,35] name="inner"
        body: BlockStatement[38,92]
          body: LabeledStatement[42,89]
            label: Identifier[42,43] name="L"
            body: BlockStatement[45,89]
              body[0]: ExpressionStatement[50,73]
                expression: CallExpression[50,72]
                  callee: MemberExpression[50,61]
                    object: Identifier[50,57] name="console"
                    property: Identifier[58,61] name="log"
                  arguments[0]: Literal[62,68] value="PASS" raw="\"PASS\""
                  arguments[1]: Identifier[70,71] name="x"
              body[1]: BreakStatement[77,85]
                label: Identifier[83,84] name="L"
      body[1]: ExpressionStatement[94,102]
        expression: CallExpression[94,101]
          callee: Identifier[94,99] name="inner"
  body[1]: ExpressionStatement[105,114]
    expression: CallExpression[105,113]
      callee: Identifier[105,110] name="outer"
      arguments: Literal[111,112] value=0 raw="0"
  body[2]: FunctionDeclaration[115,221]
    id: Identifier[124,128] name="loop"
    body: BlockStatement[131,221]
      body: LabeledStatement[134,219]
        label: Identifier[134,135] name="L"
        body: ForStatement[137,219]
          init: VariableDeclaration[142,151] kind="var"
            declarations: VariableDeclarator[146,151]
              id: Identifier[146,147] name="i"
              init: Literal[150,151] value=0 raw="0"
          test: BinaryExpression[153,158] operator="<"
            left: Identifier[153,154] name="i"
            right: Literal[157,158] value=3 raw="3"
          update: UpdateExpression[160,163] operator="++"
            argument: Identifier[160,161] name="i"
          body: BlockStatement[165,219]
            body[0]: IfStatement[169,193]
              test: BinaryExpression[173,180] operator="==="
                left: Identifier[173,174] name="i"
                right: Literal[179,180] value=1 raw="1"
              consequent: ContinueStatement[182,193]
                label: Identifier[191,192] name="L"
            body[1]: ExpressionStatement[196,216]
              expression: CallExpression[196,215]
                callee: MemberExpression[196,207]
                  object: Identifier[196,203] name="console"
                  property: Identifier[204,207] name="log"
                arguments[0]: Literal[208,211] value="i" raw="\"i\""
                arguments[1]: Identifier[213,214] name="i"
  body[3]: ExpressionStatement[222,229]
    expression: CallExpression[222,228]
      callee: Identifier[222,226] name="loop"
```

## prints {"mode":"beautify"}: code

```
function outer(x) {
  function inner() {
    L: {
      console.log("PASS", x);
      break L;
    }
  }
  inner();
}
outer(0);
function loop() {
  L: for (var i = 0; i < 3; i++) {
    if (i === 1) continue L;
    console.log("i", i);
  }
}
loop();
```

## prints {"mode":"minify"}: code

```
function outer(x){function inner(){L:{console.log("PASS",x);break L}}inner()}outer(0);function loop(){L:for(var i=0;i<3;i++){if(i===1)continue L;console.log("i",i)}}loop();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS",0);for(var i=0;i<3;i++)i===1||console.log("i",i);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function outer(x){console.log("PASS",x)}outer(0);function loop(){for(var i=0;i<3;i++)i===1||console.log("i",i)}loop();
```

## prints {"mode":"copy"}: code

```
function outer(x) {
	function inner() {
		L: {
			console.log("PASS", x);
			break L;
		}
	}
	inner();
}
outer(0);
function loop() {
	L: for (var i = 0; i < 3; i++) {
		if (i === 1) continue L;
		console.log("i", i);
	}
}
loop();

```
