## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] return[31,37] name[38,43] ++/--[43,45] %[46,47] num[48,49] ;[49,50] }[51,52] function[53,61] name[62,63] ([63,64] )[64,65] {[66,67] name[69,76] .[76,77] name[77,80] ([80,81] string[81,84|82,83]="y" ,[84,85] name[86,87] ,[87,88] typeof[89,95] name[96,97] )[97,98] ;[98,99] }[100,101] function[102,110] name[111,112] ([112,113] )[113,114] {[115,116] name[118,125] .[125,126] name[126,129] ([129,130] string[130,133|131,132]="z" ,[133,134] name[135,136] )[136,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] typeof[153,159] name[160,161] ,[161,162] typeof[163,169] name[170,171] )[171,172] ;[172,173] if[174,176] ([177,178] name[178,179] ([179,180] )[180,181] )[181,182] {[183,184] var[186,189] name[190,191] ;[191,192] name[194,195] ([195,196] )[196,197] ;[197,198] }[199,200] else[201,205] {[206,207] name[209,210] ([210,211] )[211,212] ;[212,213] var[215,218] name[219,220] ;[220,221] }[222,223] if[224,226] ([227,228] name[228,229] ([229,230] )[230,231] )[231,232] {[233,234] var[236,239] name[240,241] ;[241,242] name[244,245] ([245,246] )[246,247] ;[247,248] }[249,250] else[251,255] {[256,257] var[259,262] name[263,264] ,[264,265] name[266,267] ;[267,268] name[270,271] ([271,272] )[272,273] ;[273,274] }[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,290] ,[290,291] name[292,293] ,[293,294] name[295,296] ,[296,297] name[298,303] )[303,304] ;[304,305] end=306
```

## parses: tree

```
Program[0,306] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,52]
    id: Identifier[24,25] name="x"
    body: BlockStatement[28,52]
      body: ReturnStatement[31,50]
        argument: BinaryExpression[38,49] operator="%"
          left: UpdateExpression[38,45] operator="++"
            argument: Identifier[38,43] name="calls"
          right: Literal[48,49] value=2 raw="2"
  body[2]: FunctionDeclaration[53,101]
    id: Identifier[62,63] name="y"
    body: BlockStatement[66,101]
      body: ExpressionStatement[69,99]
        expression: CallExpression[69,98]
          callee: MemberExpression[69,80]
            object: Identifier[69,76] name="console"
            property: Identifier[77,80] name="log"
          arguments[0]: Literal[81,84] value="y" raw="\"y\""
          arguments[1]: Identifier[86,87] name="a"
          arguments[2]: UnaryExpression[89,97] prefix operator="typeof"
            argument: Identifier[96,97] name="b"
  body[3]: FunctionDeclaration[102,140]
    id: Identifier[111,112] name="z"
    body: BlockStatement[115,140]
      body: ExpressionStatement[118,138]
        expression: CallExpression[118,137]
          callee: MemberExpression[118,129]
            object: Identifier[118,125] name="console"
            property: Identifier[126,129] name="log"
          arguments[0]: Literal[130,133] value="z" raw="\"z\""
          arguments[1]: Identifier[135,136] name="b"
  body[4]: ExpressionStatement[141,173]
    expression: CallExpression[141,172]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: UnaryExpression[153,161] prefix operator="typeof"
        argument: Identifier[160,161] name="a"
      arguments[1]: UnaryExpression[163,171] prefix operator="typeof"
        argument: Identifier[170,171] name="b"
  body[5]: IfStatement[174,223]
    test: CallExpression[178,181]
      callee: Identifier[178,179] name="x"
    consequent: BlockStatement[183,200]
      body[0]: VariableDeclaration[186,192] kind="var"
        declarations: VariableDeclarator[190,191]
          id: Identifier[190,191] name="a"
      body[1]: ExpressionStatement[194,198]
        expression: CallExpression[194,197]
          callee: Identifier[194,195] name="y"
    alternate: BlockStatement[206,223]
      body[0]: ExpressionStatement[209,213]
        expression: CallExpression[209,212]
          callee: Identifier[209,210] name="z"
      body[1]: VariableDeclaration[215,221] kind="var"
        declarations: VariableDeclarator[219,220]
          id: Identifier[219,220] name="b"
  body[6]: IfStatement[224,276]
    test: CallExpression[228,231]
      callee: Identifier[228,229] name="x"
    consequent: BlockStatement[233,250]
      body[0]: VariableDeclaration[236,242] kind="var"
        declarations: VariableDeclarator[240,241]
          id: Identifier[240,241] name="a"
      body[1]: ExpressionStatement[244,248]
        expression: CallExpression[244,247]
          callee: Identifier[244,245] name="y"
    alternate: BlockStatement[256,276]
      body[0]: VariableDeclaration[259,268] kind="var"
        declarations[0]: VariableDeclarator[263,264]
          id: Identifier[263,264] name="b"
        declarations[1]: VariableDeclarator[266,267]
          id: Identifier[266,267] name="c"
      body[1]: ExpressionStatement[270,274]
        expression: CallExpression[270,273]
          callee: Identifier[270,271] name="z"
  body[7]: ExpressionStatement[277,305]
    expression: CallExpression[277,304]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments[0]: Identifier[289,290] name="a"
      arguments[1]: Identifier[292,293] name="b"
      arguments[2]: Identifier[295,296] name="c"
      arguments[3]: Identifier[298,303] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function x() {
  return calls++ % 2;
}
function y() {
  console.log("y", a, typeof b);
}
function z() {
  console.log("z", b);
}
console.log(typeof a, typeof b);
if (x()) {
  var a;
  y();
} else {
  z();
  var b;
}
if (x()) {
  var a;
  y();
} else {
  var b, c;
  z();
}
console.log(a, b, c, calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function x(){return calls++%2}function y(){console.log("y",a,typeof b)}function z(){console.log("z",b)}console.log(typeof a,typeof b);if(x()){var a;y()}else{z();var b}if(x()){var a;y()}else{var b,c;z()}console.log(a,b,c,calls);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=0,a,b,c;function x(){return calls++%2}function y(){console.log("y",a,typeof b)}function z(){console.log("z",b)}console.log(typeof a,typeof b),x()?y():z(),x()?y():z(),console.log(a,b,c,calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0,a,b,c;function x(){return calls++%2}function y(){console.log("y",a,typeof b)}function z(){console.log("z",b)}console.log(typeof a,typeof b),x()?y():z(),x()?y():z(),console.log(a,b,c,calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function x() {
	return calls++ % 2;
}
function y() {
	console.log("y", a, typeof b);
}
function z() {
	console.log("z", b);
}
console.log(typeof a, typeof b);
if (x()) {
	var a;
	y();
} else {
	z();
	var b;
}
if (x()) {
	var a;
	y();
} else {
	var b, c;
	z();
}
console.log(a, b, c, calls);

```
