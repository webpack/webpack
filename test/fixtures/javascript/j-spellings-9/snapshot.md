## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] switch[20,26] ([27,28] name[28,29] )[29,30] {[31,32] case[35,39] num[40,41] :[41,42] name[46,53] .[53,54] name[54,57] ([57,58] num[58,59] )[59,60] ;[60,61] name[65,72] .[72,73] name[73,76] ([76,77] num[77,78] )[78,79] ;[79,80] }[82,83] switch[85,91] ([92,93] name[93,94] )[94,95] {[96,97] case[100,104] num[105,106] :[106,107] name[111,118] .[118,119] name[119,122] ([122,123] num[123,124] )[124,125] ;[125,126] name[130,137] .[137,138] name[138,141] ([141,142] num[142,143] )[143,144] ;[144,145] break[149,154] ;[154,155] default[158,165] :[165,166] name[170,177] .[177,178] name[178,181] ([181,182] num[182,183] )[183,184] ;[184,185] name[189,196] .[196,197] name[197,200] ([200,201] num[201,202] )[202,203] ;[203,204] }[206,207] }[208,209] name[210,211] ([211,212] num[212,213] ,[213,214] num[215,216] )[216,217] ;[217,218] name[219,220] ([220,221] num[221,222] ,[222,223] num[224,225] )[225,226] ;[226,227] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body[0]: FunctionDeclaration[0,209]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="y"
    params[1]: Identifier[14,15] name="z"
    body: BlockStatement[17,209]
      body[0]: SwitchStatement[20,83]
        discriminant: Identifier[28,29] name="y"
        cases: SwitchCase[35,80]
          test: Literal[40,41] value=3 raw="3"
          consequent[0]: ExpressionStatement[46,61]
            expression: CallExpression[46,60]
              callee: MemberExpression[46,57]
                object: Identifier[46,53] name="console"
                property: Identifier[54,57] name="log"
              arguments: Literal[58,59] value=1 raw="1"
          consequent[1]: ExpressionStatement[65,80]
            expression: CallExpression[65,79]
              callee: MemberExpression[65,76]
                object: Identifier[65,72] name="console"
                property: Identifier[73,76] name="log"
              arguments: Literal[77,78] value=2 raw="2"
      body[1]: SwitchStatement[85,207]
        discriminant: Identifier[93,94] name="z"
        cases[0]: SwitchCase[100,155]
          test: Literal[105,106] value=4 raw="4"
          consequent[0]: ExpressionStatement[111,126]
            expression: CallExpression[111,125]
              callee: MemberExpression[111,122]
                object: Identifier[111,118] name="console"
                property: Identifier[119,122] name="log"
              arguments: Literal[123,124] value=3 raw="3"
          consequent[1]: ExpressionStatement[130,145]
            expression: CallExpression[130,144]
              callee: MemberExpression[130,141]
                object: Identifier[130,137] name="console"
                property: Identifier[138,141] name="log"
              arguments: Literal[142,143] value=4 raw="4"
          consequent[2]: BreakStatement[149,155]
        cases[1]: SwitchCase[158,204]
          consequent[0]: ExpressionStatement[170,185]
            expression: CallExpression[170,184]
              callee: MemberExpression[170,181]
                object: Identifier[170,177] name="console"
                property: Identifier[178,181] name="log"
              arguments: Literal[182,183] value=5 raw="5"
          consequent[1]: ExpressionStatement[189,204]
            expression: CallExpression[189,203]
              callee: MemberExpression[189,200]
                object: Identifier[189,196] name="console"
                property: Identifier[197,200] name="log"
              arguments: Literal[201,202] value=6 raw="6"
  body[1]: ExpressionStatement[210,218]
    expression: CallExpression[210,217]
      callee: Identifier[210,211] name="f"
      arguments[0]: Literal[212,213] value=3 raw="3"
      arguments[1]: Literal[215,216] value=4 raw="4"
  body[2]: ExpressionStatement[219,227]
    expression: CallExpression[219,226]
      callee: Identifier[219,220] name="f"
      arguments[0]: Literal[221,222] value=0 raw="0"
      arguments[1]: Literal[224,225] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(y, z) {
  switch (y) {
    case 3:
      console.log(1);
      console.log(2);
  }
  switch (z) {
    case 4:
      console.log(3);
      console.log(4);
      break;
    default:
      console.log(5);
      console.log(6);
  }
}
f(3, 4);
f(0, 0);
```

## prints {"mode":"minify"}: code

```
function f(y,z){switch(y){case 3:console.log(1);console.log(2)}switch(z){case 4:console.log(3);console.log(4);break;default:console.log(5);console.log(6)}}f(3,4);f(0,0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(y,z){if(y===3)console.log(1),console.log(2);z===4?(console.log(3),console.log(4)):(console.log(5),console.log(6))}f(3,4);f(0,0);
```

## prints {"mode":"copy"}: code

```
function f(y, z) {
	switch (y) {
		case 3:
			console.log(1);
			console.log(2);
	}
	switch (z) {
		case 4:
			console.log(3);
			console.log(4);
			break;
		default:
			console.log(5);
			console.log(6);
	}
}
f(3, 4);
f(0, 0);

```
