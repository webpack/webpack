## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[37,44] .[44,45] name[45,48] ([48,49] name[49,54] )[54,55] ;[55,56] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,91] ([91,92] name[92,93] )[93,94] {[95,96] return[98,104] ([105,106] name[106,107] =[108,109] ([110,111] name[111,114] ([114,115] num[115,116] )[116,117] ,[117,118] num[119,120] )[120,121] )[121,122] ,[122,123] name[124,125] ;[125,126] }[127,128] function[129,137] name[138,144] ([144,145] name[145,146] )[146,147] {[148,149] if[151,153] ([154,155] name[155,156] .[156,157] name[157,158] )[158,159] return[160,166] ([167,168] name[168,169] =[170,171] ([172,173] name[173,176] ([176,177] num[177,178] )[178,179] ,[179,180] name[181,182] .[182,183] name[183,184] )[184,185] )[185,186] ,[186,187] name[188,189] ;[189,190] return[192,198] num[199,200] ;[200,201] }[202,203] name[204,211] .[211,212] name[212,215] ([215,216] name[216,224] ([224,225] )[225,226] ,[226,227] num[228,229] ,[229,230] name[231,237] ([237,238] {[238,239] name[240,241] :[241,242] num[243,244] ,[244,245] name[246,247] :[247,248] num[249,250] }[251,252] )[252,253] ,[253,254] name[255,258] .[258,259] name[259,265] )[265,266] ;[266,267] end=268
```

## parses: tree

```
Program[0,268] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,73]
    id: Identifier[23,26] name="run"
    params: Identifier[27,32] name="value"
    body: BlockStatement[34,73]
      body[0]: ExpressionStatement[37,56]
        expression: CallExpression[37,55]
          callee: MemberExpression[37,48]
            object: Identifier[37,44] name="console"
            property: Identifier[45,48] name="log"
          arguments: Identifier[49,54] name="value"
      body[1]: ReturnStatement[58,71]
        argument: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[74,128]
    id: Identifier[83,91] name="returned"
    params: Identifier[92,93] name="x"
    body: BlockStatement[95,128]
      body: ReturnStatement[98,126]
        argument: SequenceExpression[105,125]
          expressions[0]: AssignmentExpression[106,121] operator="="
            left: Identifier[106,107] name="x"
            right: SequenceExpression[111,120]
              expressions[0]: CallExpression[111,117]
                callee: Identifier[111,114] name="run"
                arguments: Literal[115,116] value=1 raw="1"
              expressions[1]: Literal[119,120] value=2 raw="2"
          expressions[1]: Identifier[124,125] name="x"
  body[3]: FunctionDeclaration[129,203]
    id: Identifier[138,144] name="chosen"
    params: Identifier[145,146] name="x"
    body: BlockStatement[148,203]
      body[0]: IfStatement[151,190]
        test: MemberExpression[155,158]
          object: Identifier[155,156] name="x"
          property: Identifier[157,158] name="a"
        consequent: ReturnStatement[160,190]
          argument: SequenceExpression[167,189]
            expressions[0]: AssignmentExpression[168,185] operator="="
              left: Identifier[168,169] name="x"
              right: SequenceExpression[173,184]
                expressions[0]: CallExpression[173,179]
                  callee: Identifier[173,176] name="run"
                  arguments: Literal[177,178] value=3 raw="3"
                expressions[1]: MemberExpression[181,184]
                  object: Identifier[181,182] name="x"
                  property: Identifier[183,184] name="b"
            expressions[1]: Identifier[188,189] name="x"
      body[1]: ReturnStatement[192,201]
        argument: Literal[199,200] value=0 raw="0"
  body[4]: ExpressionStatement[204,267]
    expression: CallExpression[204,266]
      callee: MemberExpression[204,215]
        object: Identifier[204,211] name="console"
        property: Identifier[212,215] name="log"
      arguments[0]: CallExpression[216,226]
        callee: Identifier[216,224] name="returned"
      arguments[1]: Literal[228,229] value=3 raw="3"
      arguments[2]: CallExpression[231,253]
        callee: Identifier[231,237] name="chosen"
        arguments: ObjectExpression[238,252]
          properties[0]: Property[240,244] kind="init"
            key: Identifier[240,241] name="a"
            value: Literal[243,244] value=1 raw="1"
          properties[1]: Property[246,250] kind="init"
            key: Identifier[246,247] name="b"
            value: Literal[249,250] value=4 raw="4"
      arguments[3]: MemberExpression[255,265]
        object: Identifier[255,258] name="log"
        property: Identifier[259,265] name="length"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(value) {
  console.log(value);
  return value;
}
function returned(x) {
  return x = (run(1), 2), x;
}
function chosen(x) {
  if (x.a) return x = (run(3), x.b), x;
  return 0;
}
console.log(returned(), 3, chosen({ a: 1, b: 4 }), log.length);
```

## prints {"mode":"minify"}: code

```
var log=[];function run(value){console.log(value);return value}function returned(x){return x=(run(1),2),x}function chosen(x){if(x.a)return x=(run(3),x.b),x;return 0}console.log(returned(),3,chosen({a:1,b:4}),log.length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(value){return console.log(value),value}console.log((run(1),2),3,function(x){return x.a?x=(run(3),x.b):0}({a:1,b:4}),0);
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(value) {
	console.log(value);
	return value;
}
function returned(x) {
	return (x = (run(1), 2)), x;
}
function chosen(x) {
	if (x.a) return (x = (run(3), x.b)), x;
	return 0;
}
console.log(returned(), 3, chosen({ a: 1, b: 4 }), log.length);

```
