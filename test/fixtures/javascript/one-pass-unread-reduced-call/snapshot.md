## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] ;[57,58] }[59,60] function[61,69] name[70,74] ([74,75] )[75,76] {[77,78] name[80,85] _=[86,88] num[89,91] ;[91,92] return[94,100] name[101,106] ;[106,107] }[108,109] function[110,118] name[119,123] ([123,124] )[124,125] {[126,127] name[129,134] ++/--[134,136] ;[136,137] return[139,145] name[146,151] ;[151,152] }[153,154] function[155,163] name[164,167] ([167,168] )[168,169] {[170,171] !/~[173,174] name[174,178] ([178,179] )[179,180] ;[180,181] !/~[183,184] name[184,189] ([189,190] )[190,191] ;[191,192] void[194,198] name[199,204] ([204,205] )[205,206] ;[206,207] return[209,215] name[216,221] ;[221,222] }[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,240] ([240,241] )[241,242] )[242,243] ;[243,244] !/~[245,246] name[246,250] ([250,251] )[251,252] ;[252,253] name[254,261] .[261,262] name[262,265] ([265,266] name[266,271] )[271,272] ;[272,273] end=274
```

## parses: tree

```
Program[0,274] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,60]
    id: Identifier[24,29] name="count"
    body: BlockStatement[32,60]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,58]
        argument: Identifier[52,57] name="calls"
  body[2]: FunctionDeclaration[61,109]
    id: Identifier[70,74] name="step"
    body: BlockStatement[77,109]
      body[0]: ExpressionStatement[80,92]
        expression: AssignmentExpression[80,91] operator="+="
          left: Identifier[80,85] name="calls"
          right: Literal[89,91] value=10 raw="10"
      body[1]: ReturnStatement[94,107]
        argument: Identifier[101,106] name="calls"
  body[3]: FunctionDeclaration[110,154]
    id: Identifier[119,123] name="once"
    body: BlockStatement[126,154]
      body[0]: ExpressionStatement[129,137]
        expression: UpdateExpression[129,136] operator="++"
          argument: Identifier[129,134] name="calls"
      body[1]: ReturnStatement[139,152]
        argument: Identifier[146,151] name="calls"
  body[4]: FunctionDeclaration[155,224]
    id: Identifier[164,167] name="run"
    body: BlockStatement[170,224]
      body[0]: ExpressionStatement[173,181]
        expression: UnaryExpression[173,180] prefix operator="!"
          argument: CallExpression[174,180]
            callee: Identifier[174,178] name="once"
      body[1]: ExpressionStatement[183,192]
        expression: UnaryExpression[183,191] prefix operator="!"
          argument: CallExpression[184,191]
            callee: Identifier[184,189] name="count"
      body[2]: ExpressionStatement[194,207]
        expression: UnaryExpression[194,206] prefix operator="void"
          argument: CallExpression[199,206]
            callee: Identifier[199,204] name="count"
      body[3]: ReturnStatement[209,222]
        argument: Identifier[216,221] name="calls"
  body[5]: ExpressionStatement[225,244]
    expression: CallExpression[225,243]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: CallExpression[237,242]
        callee: Identifier[237,240] name="run"
  body[6]: ExpressionStatement[245,253]
    expression: UnaryExpression[245,252] prefix operator="!"
      argument: CallExpression[246,252]
        callee: Identifier[246,250] name="step"
  body[7]: ExpressionStatement[254,273]
    expression: CallExpression[254,272]
      callee: MemberExpression[254,265]
        object: Identifier[254,261] name="console"
        property: Identifier[262,265] name="log"
      arguments: Identifier[266,271] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function count() {
  calls++;
  return calls;
}
function step() {
  calls += 10;
  return calls;
}
function once() {
  calls++;
  return calls;
}
function run() {
  !once();
  !count();
  void count();
  return calls;
}
console.log(run());
!step();
console.log(calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function count(){calls++;return calls}function step(){calls+=10;return calls}function once(){calls++;return calls}function run(){!once();!count();void count();return calls}console.log(run());!step();console.log(calls);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=0;function count(){return calls++,calls}console.log((calls++,count(),count(),calls)),calls+=10,console.log(calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function count(){return calls++,calls}function step(){return calls+=10,calls}function once(){return calls++,calls}function run(){return once(),count(),count(),calls}console.log(run()),step(),console.log(calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function count() {
	calls++;
	return calls;
}
function step() {
	calls += 10;
	return calls;
}
function once() {
	calls++;
	return calls;
}
function run() {
	!once();
	!count();
	void count();
	return calls;
}
console.log(run());
!step();
console.log(calls);

```
