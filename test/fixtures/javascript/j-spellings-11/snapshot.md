## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] switch[20,26] ([27,28] name[28,29] )[29,30] {[31,32] default[35,42] :[42,43] {[44,45] name[49,56] .[56,57] name[57,60] ([60,61] num[61,62] )[62,63] ;[63,64] break[68,73] ;[73,74] }[77,78] case[81,85] num[86,87] :[87,88] {[89,90] name[94,101] .[101,102] name[102,105] ([105,106] num[106,107] )[107,108] ;[108,109] break[113,118] ;[118,119] }[122,123] }[125,126] switch[128,134] ([135,136] name[136,137] )[137,138] {[139,140] case[143,147] num[148,149] :[149,150] {[151,152] name[156,159] name[160,161] =[162,163] name[164,165] +/-[166,167] num[168,169] ;[169,170] name[174,181] .[181,182] name[182,185] ([185,186] name[186,187] ,[187,188] name[189,190] )[190,191] ;[191,192] break[196,201] ;[201,202] }[205,206] }[208,209] }[210,211] name[212,213] ([213,214] num[214,215] ,[215,216] num[217,218] )[218,219] ;[219,220] name[221,222] ([222,223] num[223,224] ,[224,225] num[226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: FunctionDeclaration[0,211]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="q"
    body: BlockStatement[17,211]
      body[0]: SwitchStatement[20,126]
        discriminant: Identifier[28,29] name="a"
        cases[0]: SwitchCase[35,78]
          consequent: BlockStatement[44,78]
            body[0]: ExpressionStatement[49,64]
              expression: CallExpression[49,63]
                callee: MemberExpression[49,60]
                  object: Identifier[49,56] name="console"
                  property: Identifier[57,60] name="log"
                arguments: Literal[61,62] value=1 raw="1"
            body[1]: BreakStatement[68,74]
        cases[1]: SwitchCase[81,123]
          test: Literal[86,87] value=1 raw="1"
          consequent: BlockStatement[89,123]
            body[0]: ExpressionStatement[94,109]
              expression: CallExpression[94,108]
                callee: MemberExpression[94,105]
                  object: Identifier[94,101] name="console"
                  property: Identifier[102,105] name="log"
                arguments: Literal[106,107] value=2 raw="2"
            body[1]: BreakStatement[113,119]
      body[1]: SwitchStatement[128,209]
        discriminant: Identifier[136,137] name="q"
        cases: SwitchCase[143,206]
          test: Literal[148,149] value=2 raw="2"
          consequent: BlockStatement[151,206]
            body[0]: VariableDeclaration[156,170] kind="let"
              declarations: VariableDeclarator[160,169]
                id: Identifier[160,161] name="y"
                init: BinaryExpression[164,169] operator="+"
                  left: Identifier[164,165] name="a"
                  right: Literal[168,169] value=1 raw="1"
            body[1]: ExpressionStatement[174,192]
              expression: CallExpression[174,191]
                callee: MemberExpression[174,185]
                  object: Identifier[174,181] name="console"
                  property: Identifier[182,185] name="log"
                arguments[0]: Identifier[186,187] name="y"
                arguments[1]: Identifier[189,190] name="y"
            body[2]: BreakStatement[196,202]
  body[1]: ExpressionStatement[212,220]
    expression: CallExpression[212,219]
      callee: Identifier[212,213] name="f"
      arguments[0]: Literal[214,215] value=1 raw="1"
      arguments[1]: Literal[217,218] value=2 raw="2"
  body[2]: ExpressionStatement[221,229]
    expression: CallExpression[221,228]
      callee: Identifier[221,222] name="f"
      arguments[0]: Literal[223,224] value=0 raw="0"
      arguments[1]: Literal[226,227] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(a, q) {
  switch (a) {
    default:
    {
      console.log(1);
      break;
    }
    case 1:
    {
      console.log(2);
      break;
    }
  }
  switch (q) {
    case 2:
    {
      let y = a + 1;
      console.log(y, y);
      break;
    }
  }
}
f(1, 2);
f(0, 0);
```

## prints {"mode":"minify"}: code

```
function f(a,q){switch(a){default:{console.log(1);break}case 1:{console.log(2);break}}switch(q){case 2:{let y=a+1;console.log(y,y);break}}}f(1,2);f(0,0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,q){switch(a){default:console.log(1);break;case 1:console.log(2)}if(q===2){let y=a+1;console.log(y,y)}}f(1,2),f(0,0);
```

## prints {"mode":"copy"}: code

```
function f(a, q) {
	switch (a) {
		default: {
			console.log(1);
			break;
		}
		case 1: {
			console.log(2);
			break;
		}
	}
	switch (q) {
		case 2: {
			let y = a + 1;
			console.log(y, y);
			break;
		}
	}
}
f(1, 2);
f(0, 0);

```
