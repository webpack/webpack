## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] true[51,55] ;[55,56] }[57,58] function[59,67] name[68,71] ([71,72] name[72,73] )[73,74] {[75,76] if[78,80] ([81,82] name[82,83] )[83,84] return[85,91] ;[91,92] else[94,98] {[99,100] var[103,106] name[107,111] =[112,113] num[114,115] ;[115,116] while[119,124] ([125,126] name[126,130] ([130,131] )[131,132] &&[133,135] ++/--[136,138] name[138,142] </>/<=/>=[143,144] num[145,146] )[146,147] name[148,153] _=[154,156] num[157,159] ;[159,160] }[162,163] }[164,165] name[166,169] ([169,170] true[170,174] )[174,175] ;[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,194] )[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,58]
    id: Identifier[24,28] name="step"
    body: BlockStatement[31,58]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="calls"
      body[1]: ReturnStatement[44,56]
        argument: Literal[51,55] value=true raw="true"
  body[2]: FunctionDeclaration[59,165]
    id: Identifier[68,71] name="run"
    params: Identifier[72,73] name="t"
    body: BlockStatement[75,165]
      body: IfStatement[78,163]
        test: Identifier[82,83] name="t"
        consequent: ReturnStatement[85,92]
        alternate: BlockStatement[99,163]
          body[0]: VariableDeclaration[103,116] kind="var"
            declarations: VariableDeclarator[107,115]
              id: Identifier[107,111] name="left"
              init: Literal[114,115] value=2 raw="2"
          body[1]: WhileStatement[119,160]
            test: LogicalExpression[126,146] operator="&&"
              left: CallExpression[126,132]
                callee: Identifier[126,130] name="step"
              right: BinaryExpression[136,146] operator=">"
                left: UpdateExpression[136,142] prefix operator="--"
                  argument: Identifier[138,142] name="left"
                right: Literal[145,146] value=0 raw="0"
            body: ExpressionStatement[148,160]
              expression: AssignmentExpression[148,159] operator="+="
                left: Identifier[148,153] name="calls"
                right: Literal[157,159] value=10 raw="10"
  body[3]: ExpressionStatement[166,176]
    expression: CallExpression[166,175]
      callee: Identifier[166,169] name="run"
      arguments: Literal[170,174] value=true raw="true"
  body[4]: ExpressionStatement[177,196]
    expression: CallExpression[177,195]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: Identifier[189,194] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function step() {
  calls++;
  return true;
}
function run(t) {
  if (t) return; else {
    var left = 2;
    while (step() && --left > 0) calls += 10;
  }
}
run(true);
console.log(calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function step(){calls++;return true}function run(t){if(t)return;else{var left=2;while(step()&&--left>0)calls+=10}}run(true);console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var calls=0;function step(){return calls++,!0}function run(l){if(!l)for(var e=2;step()&&--e>0;)calls+=10}run(!0),console.log(calls);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"readonlyWrites"}}: code

```
console.log(0);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"readonlyWrites"}}: check

```
{"profiles":64,"actualScript":18,"actualModule":46,"recovered":true}
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function step() {
	calls++;
	return true;
}
function run(t) {
	if (t) return;
	else {
		var left = 2;
		while (step() && --left > 0) calls += 10;
	}
}
run(true);
console.log(calls);

```
