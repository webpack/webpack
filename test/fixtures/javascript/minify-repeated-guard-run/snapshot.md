## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,41] .[41,42] name[42,45] ([45,46] name[46,51] )[51,52] ;[52,53] return[55,61] name[62,67] ++/--[67,69] %[70,71] num[72,73] ;[73,74] }[75,76] function[77,85] name[86,90] ([90,91] )[91,92] {[93,94] name[96,103] .[103,104] name[104,107] ([107,108] string[108,113|109,112]="odd" )[113,114] ;[114,115] }[116,117] name[118,122] ([122,123] )[123,124] ;[124,125] name[126,130] ([130,131] )[131,132] ;[132,133] name[134,138] ([138,139] )[139,140] &&[141,143] name[144,148] ([148,149] )[149,150] ;[150,151] name[152,156] ([156,157] )[157,158] &&[159,161] name[162,166] ([166,167] )[167,168] ;[168,169] name[170,174] ([174,175] )[175,176] &&[177,179] name[180,184] ([184,185] )[185,186] ;[186,187] name[188,192] ([192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,76]
    id: Identifier[24,28] name="tick"
    body: BlockStatement[31,76]
      body[0]: ExpressionStatement[34,53]
        expression: CallExpression[34,52]
          callee: MemberExpression[34,45]
            object: Identifier[34,41] name="console"
            property: Identifier[42,45] name="log"
          arguments: Identifier[46,51] name="count"
      body[1]: ReturnStatement[55,74]
        argument: BinaryExpression[62,73] operator="%"
          left: UpdateExpression[62,69] operator="++"
            argument: Identifier[62,67] name="count"
          right: Literal[72,73] value=2 raw="2"
  body[2]: FunctionDeclaration[77,117]
    id: Identifier[86,90] name="show"
    body: BlockStatement[93,117]
      body: ExpressionStatement[96,115]
        expression: CallExpression[96,114]
          callee: MemberExpression[96,107]
            object: Identifier[96,103] name="console"
            property: Identifier[104,107] name="log"
          arguments: Literal[108,113] value="odd" raw="\"odd\""
  body[3]: ExpressionStatement[118,125]
    expression: CallExpression[118,124]
      callee: Identifier[118,122] name="tick"
  body[4]: ExpressionStatement[126,133]
    expression: CallExpression[126,132]
      callee: Identifier[126,130] name="show"
  body[5]: ExpressionStatement[134,151]
    expression: LogicalExpression[134,150] operator="&&"
      left: CallExpression[134,140]
        callee: Identifier[134,138] name="tick"
      right: CallExpression[144,150]
        callee: Identifier[144,148] name="show"
  body[6]: ExpressionStatement[152,169]
    expression: LogicalExpression[152,168] operator="&&"
      left: CallExpression[152,158]
        callee: Identifier[152,156] name="tick"
      right: CallExpression[162,168]
        callee: Identifier[162,166] name="show"
  body[7]: ExpressionStatement[170,187]
    expression: LogicalExpression[170,186] operator="&&"
      left: CallExpression[170,176]
        callee: Identifier[170,174] name="tick"
      right: CallExpression[180,186]
        callee: Identifier[180,184] name="show"
  body[8]: ExpressionStatement[188,195]
    expression: CallExpression[188,194]
      callee: Identifier[188,192] name="tick"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function tick() {
  console.log(count);
  return count++ % 2;
}
function show() {
  console.log("odd");
}
tick();
show();
tick() && show();
tick() && show();
tick() && show();
tick();
```

## prints {"mode":"minify"}: code

```
var count=0;function tick(){console.log(count);return count++%2}function show(){console.log("odd")}tick();show();tick()&&show();tick()&&show();tick()&&show();tick();
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
var count=0;function tick(){return console.log(count),count++%2}function show(){console.log("odd")}tick(),show(),tick()&&show(),tick()&&show(),tick()&&show(),tick();
```

## prints {"mode":"copy"}: code

```
var count = 0;
function tick() {
	console.log(count);
	return count++ % 2;
}
function show() {
	console.log("odd");
}
tick();
show();
tick() && show();
tick() && show();
tick() && show();
tick();

```
