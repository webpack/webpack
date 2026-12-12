## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] </>/<=/>=[58,59] num[60,61] ;[61,62] }[63,64] function[65,73] name[74,77] ([77,78] )[78,79] {[80,81] var[83,86] name[87,94] =[95,96] !/~[97,98] name[98,103] ([103,104] )[104,105] ,[105,106] name[109,115] =[116,117] name[118,123] ([123,124] )[124,125] ?[126,127] num[128,129] :[130,131] num[132,133] ;[133,134] var[136,139] name[140,145] ;[145,146] name[148,153] =[154,155] !/~[156,157] !/~[157,158] name[158,163] ([163,164] )[164,165] ;[165,166] name[168,173] =[174,175] !/~[176,177] name[177,182] ([182,183] )[183,184] ;[184,185] return[187,193] name[194,199] ;[199,200] }[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,218] ([218,219] )[219,220] ,[220,221] name[222,225] ([225,226] )[226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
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
  body[2]: FunctionDeclaration[65,202]
    id: Identifier[74,77] name="run"
    body: BlockStatement[80,202]
      body[0]: VariableDeclaration[83,134] kind="var"
        declarations[0]: VariableDeclarator[87,105]
          id: Identifier[87,94] name="negated"
          init: UnaryExpression[97,105] prefix operator="!"
            argument: CallExpression[98,105]
              callee: Identifier[98,103] name="check"
        declarations[1]: VariableDeclarator[109,133]
          id: Identifier[109,115] name="picked"
          init: ConditionalExpression[118,133]
            test: CallExpression[118,125]
              callee: Identifier[118,123] name="check"
            consequent: Literal[128,129] value=1 raw="1"
            alternate: Literal[132,133] value=0 raw="0"
      body[1]: VariableDeclaration[136,146] kind="var"
        declarations: VariableDeclarator[140,145]
          id: Identifier[140,145] name="truth"
      body[2]: ExpressionStatement[148,166]
        expression: AssignmentExpression[148,165] operator="="
          left: Identifier[148,153] name="truth"
          right: UnaryExpression[156,165] prefix operator="!"
            argument: UnaryExpression[157,165] prefix operator="!"
              argument: CallExpression[158,165]
                callee: Identifier[158,163] name="check"
      body[3]: ExpressionStatement[168,185]
        expression: AssignmentExpression[168,184] operator="="
          left: Identifier[168,173] name="truth"
          right: UnaryExpression[176,184] prefix operator="!"
            argument: CallExpression[177,184]
              callee: Identifier[177,182] name="check"
      body[4]: ReturnStatement[187,200]
        argument: Identifier[194,199] name="calls"
  body[3]: ExpressionStatement[203,229]
    expression: CallExpression[203,228]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: CallExpression[215,220]
        callee: Identifier[215,218] name="run"
      arguments[1]: CallExpression[222,227]
        callee: Identifier[222,225] name="run"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function check() {
  calls++;
  return calls > 1;
}
function run() {
  var negated = !check(), picked = check() ? 1 : 0;
  var truth;
  truth = !!check();
  truth = !check();
  return calls;
}
console.log(run(), run());
```

## prints {"mode":"minify"}: code

```
var calls=0;function check(){calls++;return calls>1}function run(){var negated=!check(),picked=check()?1:0;var truth;truth=!!check();truth=!check();return calls}console.log(run(),run());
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
	var negated = !check(),
		picked = check() ? 1 : 0;
	var truth;
	truth = !!check();
	truth = !check();
	return calls;
}
console.log(run(), run());

```
