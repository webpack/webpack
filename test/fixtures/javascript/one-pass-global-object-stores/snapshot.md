## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] name[12,13] .[13,14] name[14,17] =[18,19] num[20,21] ;[21,22] name[23,24] .[24,25] name[25,26] =[27,28] num[29,30] *[31,32] name[33,34] .[34,35] name[35,38] ;[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] .[53,54] name[54,57] ,[57,58] name[59,60] .[60,61] name[61,62] )[62,63] ;[63,64] var[65,68] name[69,70] =[71,72] {[73,74] name[75,78] :[78,79] num[80,81] }[82,83] ;[83,84] name[85,86] .[86,87] name[87,90] =[91,92] num[93,94] ;[94,95] name[96,97] .[97,98] name[98,101] =[102,103] num[104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] .[120,121] name[121,124] ,[124,125] name[126,127] .[127,128] name[128,131] +/-[132,133] name[134,135] .[135,136] name[136,139] ,[139,140] name[141,142] .[142,143] name[143,146] *[147,148] name[149,150] .[150,151] name[151,154] *[155,156] name[157,158] .[158,159] name[159,162] )[162,163] ;[163,164] function[165,173] name[174,179] ([179,180] name[180,185] )[185,186] {[187,188] var[190,193] name[194,200] =[201,202] {[203,204] }[204,205] ;[205,206] name[208,214] .[214,215] name[215,218] =[219,220] num[221,222] ;[222,223] name[225,231] .[231,232] name[232,235] =[236,237] num[238,239] ;[239,240] name[242,249] .[249,250] name[250,253] ([253,254] name[254,260] .[260,261] name[261,264] ,[264,265] name[266,272] .[272,273] name[273,276] ,[276,277] name[278,283] )[283,284] ;[284,285] }[286,287] name[288,293] ([293,294] num[294,295] )[295,296] ;[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[8,10]
  body[1]: ExpressionStatement[12,22]
    expression: AssignmentExpression[12,21] operator="="
      left: MemberExpression[12,17]
        object: Identifier[12,13] name="x"
        property: Identifier[14,17] name="foo"
      right: Literal[20,21] value=1 raw="1"
  body[2]: ExpressionStatement[23,39]
    expression: AssignmentExpression[23,38] operator="="
      left: MemberExpression[23,26]
        object: Identifier[23,24] name="x"
        property: Identifier[25,26] name="a"
      right: BinaryExpression[29,38] operator="*"
        left: Literal[29,30] value=2 raw="2"
        right: MemberExpression[33,38]
          object: Identifier[33,34] name="x"
          property: Identifier[35,38] name="foo"
  body[3]: ExpressionStatement[40,64]
    expression: CallExpression[40,63]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments[0]: MemberExpression[52,57]
        object: Identifier[52,53] name="x"
        property: Identifier[54,57] name="foo"
      arguments[1]: MemberExpression[59,62]
        object: Identifier[59,60] name="x"
        property: Identifier[61,62] name="a"
  body[4]: VariableDeclaration[65,84] kind="var"
    declarations: VariableDeclarator[69,83]
      id: Identifier[69,70] name="o"
      init: ObjectExpression[73,83]
        properties: Property[75,81] kind="init"
          key: Identifier[75,78] name="foo"
          value: Literal[80,81] value=1 raw="1"
  body[5]: ExpressionStatement[85,95]
    expression: AssignmentExpression[85,94] operator="="
      left: MemberExpression[85,90]
        object: Identifier[85,86] name="o"
        property: Identifier[87,90] name="bar"
      right: Literal[93,94] value=2 raw="2"
  body[6]: ExpressionStatement[96,106]
    expression: AssignmentExpression[96,105] operator="="
      left: MemberExpression[96,101]
        object: Identifier[96,97] name="o"
        property: Identifier[98,101] name="baz"
      right: Literal[104,105] value=3 raw="3"
  body[7]: ExpressionStatement[107,164]
    expression: CallExpression[107,163]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: MemberExpression[119,124]
        object: Identifier[119,120] name="o"
        property: Identifier[121,124] name="foo"
      arguments[1]: BinaryExpression[126,139] operator="+"
        left: MemberExpression[126,131]
          object: Identifier[126,127] name="o"
          property: Identifier[128,131] name="bar"
        right: MemberExpression[134,139]
          object: Identifier[134,135] name="o"
          property: Identifier[136,139] name="bar"
      arguments[2]: BinaryExpression[141,162] operator="*"
        left: BinaryExpression[141,154] operator="*"
          left: MemberExpression[141,146]
            object: Identifier[141,142] name="o"
            property: Identifier[143,146] name="foo"
          right: MemberExpression[149,154]
            object: Identifier[149,150] name="o"
            property: Identifier[151,154] name="bar"
        right: MemberExpression[157,162]
          object: Identifier[157,158] name="o"
          property: Identifier[159,162] name="baz"
  body[8]: FunctionDeclaration[165,287]
    id: Identifier[174,179] name="local"
    params: Identifier[180,185] name="value"
    body: BlockStatement[187,287]
      body[0]: VariableDeclaration[190,206] kind="var"
        declarations: VariableDeclarator[194,205]
          id: Identifier[194,200] name="object"
          init: ObjectExpression[203,205]
      body[1]: ExpressionStatement[208,223]
        expression: AssignmentExpression[208,222] operator="="
          left: MemberExpression[208,218]
            object: Identifier[208,214] name="object"
            property: Identifier[215,218] name="foo"
          right: Literal[221,222] value=1 raw="1"
      body[2]: ExpressionStatement[225,240]
        expression: AssignmentExpression[225,239] operator="="
          left: MemberExpression[225,235]
            object: Identifier[225,231] name="object"
            property: Identifier[232,235] name="bar"
          right: Literal[238,239] value=2 raw="2"
      body[3]: ExpressionStatement[242,285]
        expression: CallExpression[242,284]
          callee: MemberExpression[242,253]
            object: Identifier[242,249] name="console"
            property: Identifier[250,253] name="log"
          arguments[0]: MemberExpression[254,264]
            object: Identifier[254,260] name="object"
            property: Identifier[261,264] name="foo"
          arguments[1]: MemberExpression[266,276]
            object: Identifier[266,272] name="object"
            property: Identifier[273,276] name="bar"
          arguments[2]: Identifier[278,283] name="value"
  body[9]: ExpressionStatement[288,297]
    expression: CallExpression[288,296]
      callee: Identifier[288,293] name="local"
      arguments: Literal[294,295] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var x = {};
x.foo = 1;
x.a = 2 * x.foo;
console.log(x.foo, x.a);
var o = { foo: 1 };
o.bar = 2;
o.baz = 3;
console.log(o.foo, o.bar + o.bar, o.foo * o.bar * o.baz);
function local(value) {
  var object = {};
  object.foo = 1;
  object.bar = 2;
  console.log(object.foo, object.bar, value);
}
local(3);
```

## prints {"mode":"minify"}: code

```
var x={};x.foo=1;x.a=2*x.foo;console.log(x.foo,x.a);var o={foo:1};o.bar=2;o.baz=3;console.log(o.foo,o.bar+o.bar,o.foo*o.bar*o.baz);function local(value){var object={};object.foo=1;object.bar=2;console.log(object.foo,object.bar,value)}local(3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x={};x.foo=1,x.a=2*x.foo,console.log(x.foo,x.a);var o={foo:1};o.bar=2,o.baz=3,console.log(o.foo,o.bar+o.bar,o.foo*o.bar*o.baz);function local(value){console.log(1,2,value)}local(3);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x={};x.foo=1,x.a=2*x.foo,console.log(x.foo,x.a);var o={foo:1};o.bar=2,o.baz=3,console.log(o.foo,o.bar+o.bar,o.foo*o.bar*o.baz);function local(o){console.log(1,2,o)}local(3);
```

## prints {"mode":"copy"}: code

```
var x = {};
x.foo = 1;
x.a = 2 * x.foo;
console.log(x.foo, x.a);
var o = { foo: 1 };
o.bar = 2;
o.baz = 3;
console.log(o.foo, o.bar + o.bar, o.foo * o.bar * o.baz);
function local(value) {
	var object = {};
	object.foo = 1;
	object.bar = 2;
	console.log(object.foo, object.bar, value);
}
local(3);

```
