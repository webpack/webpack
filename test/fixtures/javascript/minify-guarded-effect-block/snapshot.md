## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] if[24,26] ([27,28] name[28,29] )[29,30] {[31,32] name[35,42] .[42,43] name[43,46] ([46,47] string[47,55|48,54]="before" )[55,56] ;[56,57] if[60,62] ([63,64] name[64,65] )[65,66] switch[67,73] ([74,75] name[75,82] .[82,83] name[83,86] ([86,87] string[87,95|88,94]="inside" )[95,96] )[96,97] {[98,99] case[100,104] num[105,106] :[106,107] case[108,112] num[113,114] :[114,115] break[116,121] ;[121,122] }[123,124] name[127,134] .[134,135] name[135,138] ([138,139] string[139,146|140,145]="after" )[146,147] ;[147,148] }[150,151] }[152,153] name[154,159] ([159,160] false[160,165] ,[165,166] true[167,171] )[171,172] ;[172,173] name[174,179] ([179,180] true[180,184] ,[184,185] false[186,191] )[191,192] ;[192,193] name[194,199] ([199,200] true[200,204] ,[204,205] true[206,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: FunctionDeclaration[0,153]
    id: Identifier[9,14] name="visit"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[18,19] name="b"
    body: BlockStatement[21,153]
      body: IfStatement[24,151]
        test: Identifier[28,29] name="a"
        consequent: BlockStatement[31,151]
          body[0]: ExpressionStatement[35,57]
            expression: CallExpression[35,56]
              callee: MemberExpression[35,46]
                object: Identifier[35,42] name="console"
                property: Identifier[43,46] name="log"
              arguments: Literal[47,55] value="before" raw="\"before\""
          body[1]: IfStatement[60,124]
            test: Identifier[64,65] name="b"
            consequent: SwitchStatement[67,124]
              discriminant: CallExpression[75,96]
                callee: MemberExpression[75,86]
                  object: Identifier[75,82] name="console"
                  property: Identifier[83,86] name="log"
                arguments: Literal[87,95] value="inside" raw="\"inside\""
              cases[0]: SwitchCase[100,107]
                test: Literal[105,106] value=1 raw="1"
              cases[1]: SwitchCase[108,122]
                test: Literal[113,114] value=2 raw="2"
                consequent: BreakStatement[116,122]
          body[2]: ExpressionStatement[127,148]
            expression: CallExpression[127,147]
              callee: MemberExpression[127,138]
                object: Identifier[127,134] name="console"
                property: Identifier[135,138] name="log"
              arguments: Literal[139,146] value="after" raw="\"after\""
  body[1]: ExpressionStatement[154,173]
    expression: CallExpression[154,172]
      callee: Identifier[154,159] name="visit"
      arguments[0]: Literal[160,165] value=false raw="false"
      arguments[1]: Literal[167,171] value=true raw="true"
  body[2]: ExpressionStatement[174,193]
    expression: CallExpression[174,192]
      callee: Identifier[174,179] name="visit"
      arguments[0]: Literal[180,184] value=true raw="true"
      arguments[1]: Literal[186,191] value=false raw="false"
  body[3]: ExpressionStatement[194,212]
    expression: CallExpression[194,211]
      callee: Identifier[194,199] name="visit"
      arguments[0]: Literal[200,204] value=true raw="true"
      arguments[1]: Literal[206,210] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function visit(a, b) {
  if (a) {
    console.log("before");
    if (b) switch (console.log("inside")) {
      case 1:
      case 2:
        break;
    }
    console.log("after");
  }
}
visit(false, true);
visit(true, false);
visit(true, true);
```

## prints {"mode":"minify"}: code

```
function visit(a,b){if(a){console.log("before");if(b)switch(console.log("inside")){case 1:case 2:break}console.log("after")}}visit(false,true);visit(true,false);visit(true,true);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function visit(a,b){if(a)console.log("before"),b&&console.log("inside"),console.log("after")}visit(!1,!0),visit(!0,!1),visit(!0,!0);
```

## prints {"mode":"copy"}: code

```
function visit(a, b) {
	if (a) {
		console.log("before");
		if (b) switch (console.log("inside")) { case 1: case 2: break; }
		console.log("after");
	}
}
visit(false, true);
visit(true, false);
visit(true, true);

```
