## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] num[19,20] ;[20,21] var[22,25] name[26,27] =[28,29] num[30,31] ;[31,32] function[33,41] name[42,43] ([43,44] name[44,45] )[45,46] {[47,48] return[50,56] name[57,58] ;[58,59] }[60,61] name[62,63] ([63,64] num[64,65] )[65,66] ||[67,69] ([70,71] !/~[71,72] ([72,73] ([73,74] name[74,75] =[76,77] num[78,79] )[79,80] ,[80,81] num[82,83] )[83,84] ||[85,87] num[88,89] )[89,90] ;[90,91] name[92,93] ([93,94] num[94,95] )[95,96] ||[97,99] ([100,101] name[101,102] ==/!=/===/!==[103,106] ([107,108] ([108,109] name[109,110] =[111,112] num[113,114] )[114,115] ,[115,116] num[117,118] )[118,119] &&[120,122] num[123,124] )[124,125] ;[125,126] name[127,134] .[134,135] name[135,138] ([138,139] name[139,140] ,[140,141] name[142,143] )[143,144] ;[144,145] name[146,147] ([147,148] num[148,149] )[149,150] ||[151,153] ([154,155] !/~[155,156] ([156,157] ([157,158] name[158,159] =[160,161] num[162,163] )[163,164] ,[164,165] num[166,167] )[167,168] &&[169,171] num[172,173] )[173,174] ;[174,175] name[176,177] ([177,178] num[178,179] )[179,180] ||[181,183] ([184,185] name[185,186] ==/!=/===/!==[187,190] ([191,192] ([192,193] name[193,194] =[195,196] num[197,198] )[198,199] ,[199,200] num[201,202] )[202,203] &&[204,206] num[207,208] )[208,209] ;[209,210] name[211,218] .[218,219] name[219,222] ([222,223] name[223,224] ,[224,225] name[226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=5 raw="5"
  body[1]: VariableDeclaration[11,21] kind="var"
    declarations: VariableDeclarator[15,20]
      id: Identifier[15,16] name="d"
      init: Literal[19,20] value=5 raw="5"
  body[2]: VariableDeclaration[22,32] kind="var"
    declarations: VariableDeclarator[26,31]
      id: Identifier[26,27] name="x"
      init: Literal[30,31] value=1 raw="1"
  body[3]: FunctionDeclaration[33,61]
    id: Identifier[42,43] name="g"
    params: Identifier[44,45] name="v"
    body: BlockStatement[47,61]
      body: ReturnStatement[50,59]
        argument: Identifier[57,58] name="v"
  body[4]: ExpressionStatement[62,91]
    expression: LogicalExpression[62,90] operator="||"
      left: CallExpression[62,66]
        callee: Identifier[62,63] name="g"
        arguments: Literal[64,65] value=1 raw="1"
      right: LogicalExpression[71,89] operator="||"
        left: UnaryExpression[71,84] prefix operator="!"
          argument: SequenceExpression[73,83]
            expressions[0]: AssignmentExpression[74,79] operator="="
              left: Identifier[74,75] name="c"
              right: Literal[78,79] value=0 raw="0"
            expressions[1]: Literal[82,83] value=3 raw="3"
        right: Literal[88,89] value=0 raw="0"
  body[5]: ExpressionStatement[92,126]
    expression: LogicalExpression[92,125] operator="||"
      left: CallExpression[92,96]
        callee: Identifier[92,93] name="g"
        arguments: Literal[94,95] value=1 raw="1"
      right: LogicalExpression[101,124] operator="&&"
        left: BinaryExpression[101,119] operator="==="
          left: Identifier[101,102] name="x"
          right: SequenceExpression[108,118]
            expressions[0]: AssignmentExpression[109,114] operator="="
              left: Identifier[109,110] name="d"
              right: Literal[113,114] value=0 raw="0"
            expressions[1]: Literal[117,118] value=2 raw="2"
        right: Literal[123,124] value=0 raw="0"
  body[6]: ExpressionStatement[127,145]
    expression: CallExpression[127,144]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments[0]: Identifier[139,140] name="c"
      arguments[1]: Identifier[142,143] name="d"
  body[7]: ExpressionStatement[146,175]
    expression: LogicalExpression[146,174] operator="||"
      left: CallExpression[146,150]
        callee: Identifier[146,147] name="g"
        arguments: Literal[148,149] value=0 raw="0"
      right: LogicalExpression[155,173] operator="&&"
        left: UnaryExpression[155,168] prefix operator="!"
          argument: SequenceExpression[157,167]
            expressions[0]: AssignmentExpression[158,163] operator="="
              left: Identifier[158,159] name="c"
              right: Literal[162,163] value=1 raw="1"
            expressions[1]: Literal[166,167] value=3 raw="3"
        right: Literal[172,173] value=0 raw="0"
  body[8]: ExpressionStatement[176,210]
    expression: LogicalExpression[176,209] operator="||"
      left: CallExpression[176,180]
        callee: Identifier[176,177] name="g"
        arguments: Literal[178,179] value=0 raw="0"
      right: LogicalExpression[185,208] operator="&&"
        left: BinaryExpression[185,203] operator="==="
          left: Identifier[185,186] name="x"
          right: SequenceExpression[192,202]
            expressions[0]: AssignmentExpression[193,198] operator="="
              left: Identifier[193,194] name="d"
              right: Literal[197,198] value=1 raw="1"
            expressions[1]: Literal[201,202] value=2 raw="2"
        right: Literal[207,208] value=0 raw="0"
  body[9]: ExpressionStatement[211,229]
    expression: CallExpression[211,228]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments[0]: Identifier[223,224] name="c"
      arguments[1]: Identifier[226,227] name="d"
```

## prints {"mode":"beautify"}: code

```
var c = 5;
var d = 5;
var x = 1;
function g(v) {
  return v;
}
g(1) || (!(c = 0, 3) || 0);
g(1) || x === (d = 0, 2) && 0;
console.log(c, d);
g(0) || !(c = 1, 3) && 0;
g(0) || x === (d = 1, 2) && 0;
console.log(c, d);
```

## prints {"mode":"minify"}: code

```
var c=5;var d=5;var x=1;function g(v){return v}g(1)||(!(c=0,3)||0);g(1)||x===(d=0,2)&&0;console.log(c,d);g(0)||!(c=1,3)&&0;g(0)||x===(d=1,2)&&0;console.log(c,d);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=5,d=5,x=1;function g(v){return v}g(1)||(c=0),g(1)||(d=0),console.log(c,d),g(0)||(c=1),g(0)||(d=1),console.log(c,d);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=5,d=5,x=1;function g(c){return c}g(1)||(c=0),g(1)||(d=0),console.log(c,d),g(0)||(c=1),g(0)||(d=1),console.log(c,d);
```

## prints {"mode":"copy"}: code

```
var c = 5;
var d = 5;
var x = 1;
function g(v) {
	return v;
}
g(1) || (!((c = 0), 3) || 0);
g(1) || (x === ((d = 0), 2) && 0);
console.log(c, d);
g(0) || (!((c = 1), 3) && 0);
g(0) || (x === ((d = 1), 2) && 0);
console.log(c, d);

```
