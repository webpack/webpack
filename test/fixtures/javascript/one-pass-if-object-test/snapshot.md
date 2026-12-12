## tokenizes: tokens

```
comment[0,105|2,105|0,2]// function[106,114] name[115,121] ([121,122] name[122,123] )[123,124] {[125,126] if[128,130] ([131,132] regexp[132,137|133,136]=/foo/ )[137,138] name[139,146] .[146,147] name[147,150] ([150,151] string[151,159|152,158]="regexp" ,[159,160] name[161,162] )[162,163] ;[163,164] else[166,170] name[171,178] .[178,179] name[179,182] ([182,183] string[183,190|184,189]="never" )[190,191] ;[191,192] }[193,194] function[195,203] name[204,209] ([209,210] name[210,211] )[211,212] {[213,214] if[216,218] ([219,220] [[220,221] ][221,222] )[222,223] return[224,230] string[231,238|232,237]="array" +/-[239,240] name[241,242] ;[242,243] return[245,251] name[252,253] ;[253,254] }[255,256] function[257,265] name[266,272] ([272,273] name[273,274] )[274,275] {[276,277] if[279,281] ([282,283] !/~[283,284] {[284,285] }[285,286] )[286,287] return[288,294] name[295,296] ;[296,297] return[299,305] string[306,314|307,313]="object" +/-[315,316] name[317,318] ;[318,319] }[320,321] function[322,330] name[331,333] ([333,334] name[334,335] )[335,336] {[337,338] if[340,342] ([343,344] function[344,352] ([353,354] )[354,355] {[356,357] }[357,358] )[358,359] {[360,361] name[364,371] .[371,372] name[372,375] ([375,376] string[376,386|377,385]="function" ,[386,387] name[388,389] )[389,390] ;[390,391] }[393,394] }[395,396] name[397,403] ([403,404] num[404,405] )[405,406] ;[406,407] name[408,414] ([414,415] num[415,416] )[416,417] ;[417,418] name[419,421] ([421,422] num[422,423] )[423,424] ;[424,425] name[426,428] ([428,429] num[429,430] )[430,431] ;[431,432] name[433,440] .[440,441] name[441,444] ([444,445] name[445,450] ([450,451] num[451,452] )[452,453] ,[453,454] name[455,461] ([461,462] num[462,463] )[463,464] ,[464,465] name[466,471] ([471,472] num[472,473] )[473,474] ,[474,475] name[476,482] ([482,483] num[483,484] )[484,485] )[485,486] ;[486,487] end=488
```

## parses: tree

```
Program[0,488] sourceType="module"
  body[0]: FunctionDeclaration[106,194]
    id: Identifier[115,121] name="regexp"
    params: Identifier[122,123] name="a"
    body: BlockStatement[125,194]
      body: IfStatement[128,192]
        test: Literal[132,137] raw="/foo/"
        consequent: ExpressionStatement[139,164]
          expression: CallExpression[139,163]
            callee: MemberExpression[139,150]
              object: Identifier[139,146] name="console"
              property: Identifier[147,150] name="log"
            arguments[0]: Literal[151,159] value="regexp" raw="\"regexp\""
            arguments[1]: Identifier[161,162] name="a"
        alternate: ExpressionStatement[171,192]
          expression: CallExpression[171,191]
            callee: MemberExpression[171,182]
              object: Identifier[171,178] name="console"
              property: Identifier[179,182] name="log"
            arguments: Literal[183,190] value="never" raw="\"never\""
  body[1]: FunctionDeclaration[195,256]
    id: Identifier[204,209] name="array"
    params: Identifier[210,211] name="a"
    body: BlockStatement[213,256]
      body[0]: IfStatement[216,243]
        test: ArrayExpression[220,222]
        consequent: ReturnStatement[224,243]
          argument: BinaryExpression[231,242] operator="+"
            left: Literal[231,238] value="array" raw="\"array\""
            right: Identifier[241,242] name="a"
      body[1]: ReturnStatement[245,254]
        argument: Identifier[252,253] name="a"
  body[2]: FunctionDeclaration[257,321]
    id: Identifier[266,272] name="object"
    params: Identifier[273,274] name="a"
    body: BlockStatement[276,321]
      body[0]: IfStatement[279,297]
        test: UnaryExpression[283,286] prefix operator="!"
          argument: ObjectExpression[284,286]
        consequent: ReturnStatement[288,297]
          argument: Identifier[295,296] name="a"
      body[1]: ReturnStatement[299,319]
        argument: BinaryExpression[306,318] operator="+"
          left: Literal[306,314] value="object" raw="\"object\""
          right: Identifier[317,318] name="a"
  body[3]: FunctionDeclaration[322,396]
    id: Identifier[331,333] name="fn"
    params: Identifier[334,335] name="a"
    body: BlockStatement[337,396]
      body: IfStatement[340,394]
        test: FunctionExpression[344,358]
          body: BlockStatement[356,358]
        consequent: BlockStatement[360,394]
          body: ExpressionStatement[364,391]
            expression: CallExpression[364,390]
              callee: MemberExpression[364,375]
                object: Identifier[364,371] name="console"
                property: Identifier[372,375] name="log"
              arguments[0]: Literal[376,386] value="function" raw="\"function\""
              arguments[1]: Identifier[388,389] name="a"
  body[4]: ExpressionStatement[397,407]
    expression: CallExpression[397,406]
      callee: Identifier[397,403] name="regexp"
      arguments: Literal[404,405] value=1 raw="1"
  body[5]: ExpressionStatement[408,418]
    expression: CallExpression[408,417]
      callee: Identifier[408,414] name="regexp"
      arguments: Literal[415,416] value=2 raw="2"
  body[6]: ExpressionStatement[419,425]
    expression: CallExpression[419,424]
      callee: Identifier[419,421] name="fn"
      arguments: Literal[422,423] value=3 raw="3"
  body[7]: ExpressionStatement[426,432]
    expression: CallExpression[426,431]
      callee: Identifier[426,428] name="fn"
      arguments: Literal[429,430] value=4 raw="4"
  body[8]: ExpressionStatement[433,487]
    expression: CallExpression[433,486]
      callee: MemberExpression[433,444]
        object: Identifier[433,440] name="console"
        property: Identifier[441,444] name="log"
      arguments[0]: CallExpression[445,453]
        callee: Identifier[445,450] name="array"
        arguments: Literal[451,452] value=5 raw="5"
      arguments[1]: CallExpression[455,464]
        callee: Identifier[455,461] name="object"
        arguments: Literal[462,463] value=6 raw="6"
      arguments[2]: CallExpression[466,474]
        callee: Identifier[466,471] name="array"
        arguments: Literal[472,473] value=7 raw="7"
      arguments[3]: CallExpression[476,485]
        callee: Identifier[476,482] name="object"
        arguments: Literal[483,484] value=8 raw="8"
```

## prints {"mode":"beautify"}: code

```
function regexp(a) {
  if (/foo/) console.log("regexp", a); else console.log("never");
}
function array(a) {
  if ([]) return "array" + a;
  return a;
}
function object(a) {
  if (!{}) return a;
  return "object" + a;
}
function fn(a) {
  if (function() {}) {
    console.log("function", a);
  }
}
regexp(1);
regexp(2);
fn(3);
fn(4);
console.log(array(5), object(6), array(7), object(8));
```

## prints {"mode":"minify"}: code

```
function regexp(a){if(/foo/)console.log("regexp",a);else console.log("never")}function array(a){if([])return"array"+a;return a}function object(a){if(!{})return a;return"object"+a}function fn(a){if(function(){}){console.log("function",a)}}regexp(1);regexp(2);fn(3);fn(4);console.log(array(5),object(6),array(7),object(8));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function regexp(a){console.log("regexp",a)}function array(a){return"array"+a}function object(a){return"object"+a}function fn(a){console.log("function",a)}regexp(1),regexp(2),fn(3),fn(4),console.log(array(5),object(6),array(7),object(8));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function regexp(a){console.log("regexp",a)}function array(a){return"array"+a}function object(a){return"object"+a}function fn(a){console.log("function",a)}regexp(1),regexp(2),fn(3),fn(4),console.log(array(5),object(6),array(7),object(8));
```

## prints {"mode":"copy"}: code

```
// An `if` testing an object, array, function or regular expression made in place takes its first branch.
function regexp(a) {
	if (/foo/) console.log("regexp", a);
	else console.log("never");
}
function array(a) {
	if ([]) return "array" + a;
	return a;
}
function object(a) {
	if (!{}) return a;
	return "object" + a;
}
function fn(a) {
	if (function () {}) {
		console.log("function", a);
	}
}
regexp(1);
regexp(2);
fn(3);
fn(4);
console.log(array(5), object(6), array(7), object(8));

```
