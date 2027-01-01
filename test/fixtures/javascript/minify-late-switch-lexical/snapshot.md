## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] switch[24,30] ([31,32] name[32,37] )[37,38] {[39,40] case[43,47] num[48,49] :[49,50] {[51,52] const[56,61] name[62,67] =[68,69] string[70,77|71,76]="first" ;[77,78] name[82,89] .[89,90] name[90,93] ([93,94] name[94,99] )[99,100] ;[100,101] break[105,110] ;[110,111] }[114,115] }[117,118] name[120,127] .[127,128] name[128,131] ([131,132] name[132,137] )[137,138] ;[138,139] }[140,141] name[142,146] ([146,147] num[147,148] )[148,149] ;[149,150] name[151,155] ([155,156] num[156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,141]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,141]
      body[0]: SwitchStatement[24,118]
        discriminant: Identifier[32,37] name="value"
        cases: SwitchCase[43,115]
          test: Literal[48,49] value=1 raw="1"
          consequent: BlockStatement[51,115]
            body[0]: VariableDeclaration[56,78] kind="const"
              declarations: VariableDeclarator[62,77]
                id: Identifier[62,67] name="label"
                init: Literal[70,77] value="first" raw="\"first\""
            body[1]: ExpressionStatement[82,101]
              expression: CallExpression[82,100]
                callee: MemberExpression[82,93]
                  object: Identifier[82,89] name="console"
                  property: Identifier[90,93] name="log"
                arguments: Identifier[94,99] name="label"
            body[2]: BreakStatement[105,111]
      body[1]: ExpressionStatement[120,139]
        expression: CallExpression[120,138]
          callee: MemberExpression[120,131]
            object: Identifier[120,127] name="console"
            property: Identifier[128,131] name="log"
          arguments: Identifier[132,137] name="value"
  body[1]: ExpressionStatement[142,150]
    expression: CallExpression[142,149]
      callee: Identifier[142,146] name="show"
      arguments: Literal[147,148] value=1 raw="1"
  body[2]: ExpressionStatement[151,159]
    expression: CallExpression[151,158]
      callee: Identifier[151,155] name="show"
      arguments: Literal[156,157] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  switch (value) {
    case 1: {
      const label = "first";
      console.log(label);
      break;
    }
  }
  console.log(value);
}
show(1);
show(2);
```

## prints {"mode":"minify"}: code

```
function show(value){switch(value){case 1:{const label="first";console.log(label);break}}console.log(value)}show(1);show(2);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function show(l){l===1&&console.log("first"),console.log(l)}show(1),show(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function show(value){value===1&&console.log("first"),console.log(value)}show(1),show(2);
```

## prints {"mode":"copy"}: code

```
function show(value) {
	switch (value) {
		case 1: {
			const label = "first";
			console.log(label);
			break;
		}
	}
	console.log(value);
}
show(1);
show(2);

```
