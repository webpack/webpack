## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,23] ,[23,24] name[25,28] )[28,29] {[30,31] while[33,38] ([39,40] name[40,44] ([44,45] )[45,46] )[46,47] {[48,49] name[52,55] ([55,56] string[56,62|57,61]="test" )[62,63] ;[63,64] if[67,69] ([70,71] name[71,75] ([75,76] )[76,77] )[77,78] continue[79,87] ;[87,88] else[91,95] name[96,99] ([99,100] string[100,106|101,105]="body" )[106,107] ;[107,108] name[111,114] ([114,115] string[115,120|116,119]="end" )[120,121] ;[121,122] }[124,125] }[126,127] name[128,131] name[132,137] =[138,139] num[140,141] ;[141,142] name[143,146] ([146,147] ([147,148] )[148,149] =>[150,152] ++/--[153,155] name[155,160] </>/<=/>=[161,163] num[164,165] ,[165,166] ([167,168] )[168,169] =>[170,172] name[173,178] ==/!=/===/!==[179,182] num[183,184] ,[184,185] name[186,191] =>[192,194] name[195,202] .[202,203] name[203,206] ([206,207] name[207,212] )[212,213] )[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body[0]: FunctionDeclaration[0,127]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,17] name="test"
    params[1]: Identifier[19,23] name="skip"
    params[2]: Identifier[25,28] name="hit"
    body: BlockStatement[30,127]
      body: WhileStatement[33,125]
        test: CallExpression[40,46]
          callee: Identifier[40,44] name="test"
        body: BlockStatement[48,125]
          body[0]: ExpressionStatement[52,64]
            expression: CallExpression[52,63]
              callee: Identifier[52,55] name="hit"
              arguments: Literal[56,62] value="test" raw="\"test\""
          body[1]: IfStatement[67,108]
            test: CallExpression[71,77]
              callee: Identifier[71,75] name="skip"
            consequent: ContinueStatement[79,88]
            alternate: ExpressionStatement[96,108]
              expression: CallExpression[96,107]
                callee: Identifier[96,99] name="hit"
                arguments: Literal[100,106] value="body" raw="\"body\""
          body[2]: ExpressionStatement[111,122]
            expression: CallExpression[111,121]
              callee: Identifier[111,114] name="hit"
              arguments: Literal[115,120] value="end" raw="\"end\""
  body[1]: VariableDeclaration[128,142] kind="let"
    declarations: VariableDeclarator[132,141]
      id: Identifier[132,137] name="index"
      init: Literal[140,141] value=0 raw="0"
  body[2]: ExpressionStatement[143,215]
    expression: CallExpression[143,214]
      callee: Identifier[143,146] name="run"
      arguments[0]: ArrowFunctionExpression[147,165] expression
        body: BinaryExpression[153,165] operator="<="
          left: UpdateExpression[153,160] prefix operator="++"
            argument: Identifier[155,160] name="index"
          right: Literal[164,165] value=3 raw="3"
      arguments[1]: ArrowFunctionExpression[167,184] expression
        body: BinaryExpression[173,184] operator="==="
          left: Identifier[173,178] name="index"
          right: Literal[183,184] value=2 raw="2"
      arguments[2]: ArrowFunctionExpression[186,213] expression
        params: Identifier[186,191] name="value"
        body: CallExpression[195,213]
          callee: MemberExpression[195,206]
            object: Identifier[195,202] name="console"
            property: Identifier[203,206] name="log"
          arguments: Identifier[207,212] name="value"
```

## prints {"mode":"beautify"}: code

```
function run(test, skip, hit) {
  while (test()) {
    hit("test");
    if (skip()) continue; else hit("body");
    hit("end");
  }
}
let index = 0;
run(() => ++index <= 3, () => index === 2, (value) => console.log(value));
```

## prints {"mode":"minify"}: code

```
function run(test,skip,hit){while(test()){hit("test");if(skip())continue;else hit("body");hit("end")}}let index=0;run(()=>++index<=3,()=>index===2,value=>console.log(value));
```

## prints {"mode":"copy"}: code

```
function run(test, skip, hit) {
	while (test()) {
		hit("test");
		if (skip()) continue;
		else hit("body");
		hit("end");
	}
}
let index = 0;
run(() => ++index <= 3, () => index === 2, value => console.log(value));

```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
function run(test,skip,hit){for(;test();)hit("test"),skip()||(hit("body"),hit("end"))}let index=0;run(()=>++index<=3,()=>index===2,value=>console.log(value));
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":true}: code

```
function run(e,i,t){for(;e();)t("test"),i()||(t("body"),t("end"))}let index=0;run(()=>++index<=3,()=>index===2,e=>console.log(e));
```
