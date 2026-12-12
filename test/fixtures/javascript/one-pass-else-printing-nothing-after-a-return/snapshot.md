## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] </>/<=/>=[58,59] num[60,61] ;[61,62] }[63,64] function[65,73] name[74,77] ([77,78] )[78,79] {[80,81] if[83,85] ([86,87] name[87,92] ([92,93] )[93,94] )[94,95] return[96,102] ;[102,103] else[105,109] {[110,111] do[114,116] num[117,118] ;[118,119] while[122,127] ([128,129] num[129,130] )[130,131] ;[131,132] }[134,135] }[136,137] name[138,141] ([141,142] )[142,143] ;[143,144] name[145,148] ([148,149] )[149,150] ;[150,151] name[152,159] .[159,160] name[160,163] ([163,164] name[164,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,64]
    id: Identifier[24,29] name="check"
    body: BlockStatement[32,64]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,62]
        argument: BinaryExpression[52,61] operator=">"
          left: Identifier[52,57] name="calls"
          right: Literal[60,61] value=1 raw="1"
  body[2]: FunctionDeclaration[65,137]
    id: Identifier[74,77] name="run"
    body: BlockStatement[80,137]
      body: IfStatement[83,135]
        test: CallExpression[87,94]
          callee: Identifier[87,92] name="check"
        consequent: ReturnStatement[96,103]
        alternate: BlockStatement[110,135]
          body: DoWhileStatement[114,132]
            body: ExpressionStatement[117,119]
              expression: Literal[117,118] value=0 raw="0"
            test: Literal[129,130] value=0 raw="0"
  body[3]: ExpressionStatement[138,144]
    expression: CallExpression[138,143]
      callee: Identifier[138,141] name="run"
  body[4]: ExpressionStatement[145,151]
    expression: CallExpression[145,150]
      callee: Identifier[145,148] name="run"
  body[5]: ExpressionStatement[152,171]
    expression: CallExpression[152,170]
      callee: MemberExpression[152,163]
        object: Identifier[152,159] name="console"
        property: Identifier[160,163] name="log"
      arguments: Identifier[164,169] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function check() {
  calls++;
  return calls > 1;
}
function run() {
  if (check()) return; else {
    do {
      0;
    } while (0);
  }
}
run();
run();
console.log(calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function check(){calls++;return calls>1}function run(){if(check())return;else{do{0}while(0)}}run();run();console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=0;function check(){return calls++,calls>1}function run(){check()}run(),run(),console.log(calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function check() {
	calls++;
	return calls > 1;
}
function run() {
	if (check()) return;
	else {
		do 0;
		while (0);
	}
}
run();
run();
console.log(calls);

```
