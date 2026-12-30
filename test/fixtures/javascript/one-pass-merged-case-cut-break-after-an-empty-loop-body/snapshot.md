## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] name[22,23] )[23,24] {[25,26] switch[28,34] ([35,36] name[36,37] )[37,38] {[39,40] case[43,47] num[48,49] :[49,50] break[54,59] ;[59,60] case[63,67] num[68,69] :[69,70] break[74,79] ;[79,80] case[83,87] num[88,89] :[89,90] {[91,92] while[96,101] ([102,103] name[103,104] ++/--[104,106] </>/<=/>=[107,108] num[109,110] )[110,111] ;[111,112] break[116,121] ;[121,122] }[125,126] break[129,134] ;[134,135] }[137,138] }[139,140] name[141,142] ([142,143] num[143,144] )[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] name[159,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,140]
    id: Identifier[20,21] name="f"
    params: Identifier[22,23] name="z"
    body: BlockStatement[25,140]
      body: SwitchStatement[28,138]
        discriminant: Identifier[36,37] name="z"
        cases[0]: SwitchCase[43,60]
          test: Literal[48,49] value=0 raw="0"
          consequent: BreakStatement[54,60]
        cases[1]: SwitchCase[63,80]
          test: Literal[68,69] value=1 raw="1"
          consequent: BreakStatement[74,80]
        cases[2]: SwitchCase[83,135]
          test: Literal[88,89] value=2 raw="2"
          consequent[0]: BlockStatement[91,126]
            body[0]: WhileStatement[96,112]
              test: BinaryExpression[103,110] operator="<"
                left: UpdateExpression[103,106] operator="++"
                  argument: Identifier[103,104] name="n"
                right: Literal[109,110] value=3 raw="3"
              body: EmptyStatement[111,112]
            body[1]: BreakStatement[116,122]
          consequent[1]: BreakStatement[129,135]
  body[2]: ExpressionStatement[141,146]
    expression: CallExpression[141,145]
      callee: Identifier[141,142] name="f"
      arguments: Literal[143,144] value=2 raw="2"
  body[3]: ExpressionStatement[147,162]
    expression: CallExpression[147,161]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments: Identifier[159,160] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function f(z) {
  switch (z) {
    case 0:
      break;
    case 1:
      break;
    case 2:
      {
        while (n++ < 3) ;
        break;
      }
      break;
  }
}
f(2);
console.log(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function f(z){switch(z){case 0:break;case 1:break;case 2:{while(n++<3);break}break}}f(2);console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function f(z){switch(z){case 0:case 1:break;case 2:for(;n++<3;);}}f(2),console.log(n);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var n=0;function f(e){switch(e){case 0:case 1:break;case 2:for(;n++<3;);}}f(2),console.log(n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function f(z) {
	switch (z) {
		case 0:
			break;
		case 1:
			break;
		case 2: {
			while (n++ < 3);
			break;
		}
		break;
	}
}
f(2);
console.log(n);

```
