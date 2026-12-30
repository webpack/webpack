## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] switch[20,26] ([27,28] name[28,29] )[29,30] {[31,32] case[35,39] num[40,41] :[41,42] if[46,48] ([49,50] num[50,51] )[51,52] name[53,60] .[60,61] name[61,64] ([64,65] string[65,70|66,69]="one" )[70,71] ;[71,72] else[76,80] name[81,88] .[88,89] name[89,92] ([92,93] string[93,100|94,99]="never" )[100,101] ;[101,102] break[106,111] ;[111,112] case[115,119] num[120,121] :[121,122] if[126,128] ([129,130] num[130,131] )[131,132] name[133,140] .[140,141] name[141,144] ([144,145] string[145,152|146,151]="never" )[152,153] ;[153,154] name[158,165] .[165,166] name[166,169] ([169,170] string[170,175|171,174]="two" )[175,176] ;[176,177] break[181,186] ;[186,187] default[190,197] :[197,198] if[202,204] ([205,206] string[206,208|207,207]="" )[208,209] {[210,211] var[216,219] name[220,226] =[227,228] num[229,230] ;[230,231] }[235,236] name[240,247] .[247,248] name[248,251] ([251,252] name[252,258] )[258,259] ;[259,260] }[262,263] }[264,265] name[266,270] ([270,271] num[271,272] )[272,273] ;[273,274] name[275,279] ([279,280] num[280,281] )[281,282] ;[282,283] name[284,288] ([288,289] num[289,290] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: FunctionDeclaration[0,265]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,15] name="k"
    body: BlockStatement[17,265]
      body: SwitchStatement[20,263]
        discriminant: Identifier[28,29] name="k"
        cases[0]: SwitchCase[35,112]
          test: Literal[40,41] value=1 raw="1"
          consequent[0]: IfStatement[46,102]
            test: Literal[50,51] value=1 raw="1"
            consequent: ExpressionStatement[53,72]
              expression: CallExpression[53,71]
                callee: MemberExpression[53,64]
                  object: Identifier[53,60] name="console"
                  property: Identifier[61,64] name="log"
                arguments: Literal[65,70] value="one" raw="\"one\""
            alternate: ExpressionStatement[81,102]
              expression: CallExpression[81,101]
                callee: MemberExpression[81,92]
                  object: Identifier[81,88] name="console"
                  property: Identifier[89,92] name="log"
                arguments: Literal[93,100] value="never" raw="\"never\""
          consequent[1]: BreakStatement[106,112]
        cases[1]: SwitchCase[115,187]
          test: Literal[120,121] value=2 raw="2"
          consequent[0]: IfStatement[126,154]
            test: Literal[130,131] value=0 raw="0"
            consequent: ExpressionStatement[133,154]
              expression: CallExpression[133,153]
                callee: MemberExpression[133,144]
                  object: Identifier[133,140] name="console"
                  property: Identifier[141,144] name="log"
                arguments: Literal[145,152] value="never" raw="\"never\""
          consequent[1]: ExpressionStatement[158,177]
            expression: CallExpression[158,176]
              callee: MemberExpression[158,169]
                object: Identifier[158,165] name="console"
                property: Identifier[166,169] name="log"
              arguments: Literal[170,175] value="two" raw="\"two\""
          consequent[2]: BreakStatement[181,187]
        cases[2]: SwitchCase[190,260]
          consequent[0]: IfStatement[202,236]
            test: Literal[206,208] raw="\"\""
            consequent: BlockStatement[210,236]
              body: VariableDeclaration[216,231] kind="var"
                declarations: VariableDeclarator[220,230]
                  id: Identifier[220,226] name="hidden"
                  init: Literal[229,230] value=1 raw="1"
          consequent[1]: ExpressionStatement[240,260]
            expression: CallExpression[240,259]
              callee: MemberExpression[240,251]
                object: Identifier[240,247] name="console"
                property: Identifier[248,251] name="log"
              arguments: Identifier[252,258] name="hidden"
  body[1]: ExpressionStatement[266,274]
    expression: CallExpression[266,273]
      callee: Identifier[266,270] name="pick"
      arguments: Literal[271,272] value=1 raw="1"
  body[2]: ExpressionStatement[275,283]
    expression: CallExpression[275,282]
      callee: Identifier[275,279] name="pick"
      arguments: Literal[280,281] value=2 raw="2"
  body[3]: ExpressionStatement[284,292]
    expression: CallExpression[284,291]
      callee: Identifier[284,288] name="pick"
      arguments: Literal[289,290] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function pick(k) {
  switch (k) {
    case 1:
      if (1) console.log("one"); else console.log("never");
      break;
    case 2:
      if (0) console.log("never");
      console.log("two");
      break;
    default:
      if ("") {
        var hidden = 1;
      }
      console.log(hidden);
  }
}
pick(1);
pick(2);
pick(3);
```

## prints {"mode":"minify"}: code

```
function pick(k){switch(k){case 1:if(1)console.log("one");else console.log("never");break;case 2:if(0)console.log("never");console.log("two");break;default:if(""){var hidden=1}console.log(hidden)}}pick(1);pick(2);pick(3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function pick(k){switch(k){case 1:console.log("one");break;case 2:console.log("two");break;default:console.log(void 0)}}pick(1),pick(2),pick(3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pick(k){switch(k){case 1:console.log("one");break;case 2:console.log("two");break;default:console.log(void 0)}}pick(1),pick(2),pick(3);
```

## prints {"mode":"copy"}: code

```
function pick(k) {
	switch (k) {
		case 1:
			if (1) console.log("one");
			else console.log("never");
			break;
		case 2:
			if (0) console.log("never");
			console.log("two");
			break;
		default:
			if ("") {
				var hidden = 1;
			}
			console.log(hidden);
	}
}
pick(1);
pick(2);
pick(3);

```
