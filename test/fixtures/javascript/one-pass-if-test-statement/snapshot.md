## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] </>/<=/>=[58,59] num[60,61] ;[61,62] }[63,64] function[65,73] name[74,77] ([77,78] )[78,79] {[80,81] var[83,86] name[87,93] ;[93,94] name[96,101] ([101,102] )[102,103] ;[103,104] if[106,108] ([109,110] name[110,115] ([115,116] )[116,117] )[117,118] {[119,120] name[123,129] =[130,131] num[132,133] ;[133,134] }[136,137] else[138,142] {[143,144] name[147,153] =[154,155] num[156,157] ;[157,158] }[160,161] name[163,168] ([168,169] )[169,170] ;[170,171] if[173,175] ([176,177] name[177,182] ([182,183] )[183,184] )[184,185] {[186,187] }[189,190] return[192,198] name[199,204] ;[204,205] }[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,223] ([223,224] )[224,225] ,[225,226] name[227,230] ([230,231] )[231,232] )[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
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
  body[2]: FunctionDeclaration[65,207]
    id: Identifier[74,77] name="run"
    body: BlockStatement[80,207]
      body[0]: VariableDeclaration[83,94] kind="var"
        declarations: VariableDeclarator[87,93]
          id: Identifier[87,93] name="unread"
      body[1]: ExpressionStatement[96,104]
        expression: CallExpression[96,103]
          callee: Identifier[96,101] name="check"
      body[2]: IfStatement[106,161]
        test: CallExpression[110,117]
          callee: Identifier[110,115] name="check"
        consequent: BlockStatement[119,137]
          body: ExpressionStatement[123,134]
            expression: AssignmentExpression[123,133] operator="="
              left: Identifier[123,129] name="unread"
              right: Literal[132,133] value=1 raw="1"
        alternate: BlockStatement[143,161]
          body: ExpressionStatement[147,158]
            expression: AssignmentExpression[147,157] operator="="
              left: Identifier[147,153] name="unread"
              right: Literal[156,157] value=2 raw="2"
      body[3]: ExpressionStatement[163,171]
        expression: CallExpression[163,170]
          callee: Identifier[163,168] name="check"
      body[4]: IfStatement[173,190]
        test: CallExpression[177,184]
          callee: Identifier[177,182] name="check"
        consequent: BlockStatement[186,190]
      body[5]: ReturnStatement[192,205]
        argument: Identifier[199,204] name="calls"
  body[3]: ExpressionStatement[208,234]
    expression: CallExpression[208,233]
      callee: MemberExpression[208,219]
        object: Identifier[208,215] name="console"
        property: Identifier[216,219] name="log"
      arguments[0]: CallExpression[220,225]
        callee: Identifier[220,223] name="run"
      arguments[1]: CallExpression[227,232]
        callee: Identifier[227,230] name="run"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function check() {
  calls++;
  return calls > 1;
}
function run() {
  var unread;
  check();
  if (check()) {
    unread = 1;
  } else {
    unread = 2;
  }
  check();
  if (check()) {}
  return calls;
}
console.log(run(), run());
```

## prints {"mode":"minify"}: code

```
var calls=0;function check(){calls++;return calls>1}function run(){var unread;check();if(check()){unread=1}else{unread=2}check();if(check()){}return calls}console.log(run(),run());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=0;function check(){return calls++,calls>1}function run(){return check(),check(),check(),check(),calls}console.log(run(),run());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function check(){return calls++,calls>1}function run(){return check(),check(),check(),check(),calls}console.log(run(),run());
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function check() {
	calls++;
	return calls > 1;
}
function run() {
	var unread;
	check();
	if (check()) {
		unread = 1;
	} else {
		unread = 2;
	}
	check();
	if (check()) {
	}
	return calls;
}
console.log(run(), run());

```
