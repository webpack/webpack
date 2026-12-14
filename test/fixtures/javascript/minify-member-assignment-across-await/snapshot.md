## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] }[13,14] ;[14,15] name[16,21] function[22,30] name[31,39] ([39,40] name[40,44] )[44,45] {[46,47] name[49,54] name[55,59] ?[60,61] name[62,67] .[67,68] name[68,73] =[74,75] num[76,77] :[78,79] name[80,85] .[85,86] name[86,91] =[92,93] num[94,95] ;[95,96] }[97,98] name[99,104] name[105,113] ([113,114] false[114,119] )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] name[134,139] .[139,140] name[140,145] )[145,146] ;[146,147] name[149,154] function[155,163] name[164,172] ([172,173] name[173,177] )[177,178] {[179,180] name[182,187] name[188,192] ?[193,194] name[195,200] .[200,201] name[201,206] =[207,208] num[209,210] :[211,212] name[213,218] .[218,219] name[219,224] =[225,226] num[227,228] ;[228,229] }[230,231] const[232,237] name[238,245] =[246,247] name[248,256] ([256,257] false[257,262] )[262,263] ;[263,264] var[265,268] name[269,274] =[275,276] {[277,278] }[278,279] ;[279,280] name[281,286] name[287,294] ;[294,295] name[296,303] .[303,304] name[304,307] ([307,308] name[308,313] .[313,314] name[314,319] )[319,320] ;[320,321] end=322
```

## parses: tree

```
Program[0,322] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="fixed"
      init: ObjectExpression[12,14]
  body[1]: FunctionDeclaration[16,98] async
    id: Identifier[31,39] name="setFixed"
    params: Identifier[40,44] name="test"
    body: BlockStatement[46,98]
      body: ExpressionStatement[49,96]
        expression: ConditionalExpression[49,95]
          test: AwaitExpression[49,59]
            argument: Identifier[55,59] name="test"
          consequent: AssignmentExpression[62,77] operator="="
            left: MemberExpression[62,73]
              object: Identifier[62,67] name="fixed"
              property: Identifier[68,73] name="value"
            right: Literal[76,77] value=0 raw="0"
          alternate: AssignmentExpression[80,95] operator="="
            left: MemberExpression[80,91]
              object: Identifier[80,85] name="fixed"
              property: Identifier[86,91] name="value"
            right: Literal[94,95] value=1 raw="1"
  body[2]: ExpressionStatement[99,121]
    expression: AwaitExpression[99,120]
      argument: CallExpression[105,120]
        callee: Identifier[105,113] name="setFixed"
        arguments: Literal[114,119] value=false raw="false"
  body[3]: ExpressionStatement[122,147]
    expression: CallExpression[122,146]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: MemberExpression[134,145]
        object: Identifier[134,139] name="fixed"
        property: Identifier[140,145] name="value"
  body[4]: FunctionDeclaration[149,231] async
    id: Identifier[164,172] name="setLater"
    params: Identifier[173,177] name="test"
    body: BlockStatement[179,231]
      body: ExpressionStatement[182,229]
        expression: ConditionalExpression[182,228]
          test: AwaitExpression[182,192]
            argument: Identifier[188,192] name="test"
          consequent: AssignmentExpression[195,210] operator="="
            left: MemberExpression[195,206]
              object: Identifier[195,200] name="later"
              property: Identifier[201,206] name="value"
            right: Literal[209,210] value=0 raw="0"
          alternate: AssignmentExpression[213,228] operator="="
            left: MemberExpression[213,224]
              object: Identifier[213,218] name="later"
              property: Identifier[219,224] name="value"
            right: Literal[227,228] value=1 raw="1"
  body[5]: VariableDeclaration[232,264] kind="const"
    declarations: VariableDeclarator[238,263]
      id: Identifier[238,245] name="pending"
      init: CallExpression[248,263]
        callee: Identifier[248,256] name="setLater"
        arguments: Literal[257,262] value=false raw="false"
  body[6]: VariableDeclaration[265,280] kind="var"
    declarations: VariableDeclarator[269,279]
      id: Identifier[269,274] name="later"
      init: ObjectExpression[277,279]
  body[7]: ExpressionStatement[281,295]
    expression: AwaitExpression[281,294]
      argument: Identifier[287,294] name="pending"
  body[8]: ExpressionStatement[296,321]
    expression: CallExpression[296,320]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments: MemberExpression[308,319]
        object: Identifier[308,313] name="later"
        property: Identifier[314,319] name="value"
```

## prints {"mode":"beautify"}: code

```
var fixed = {};
async function setFixed(test) {
  await test ? fixed.value = 0 : fixed.value = 1;
}
await setFixed(false);
console.log(fixed.value);
async function setLater(test) {
  await test ? later.value = 0 : later.value = 1;
}
const pending = setLater(false);
var later = {};
await pending;
console.log(later.value);
```

## prints {"mode":"minify"}: code

```
var fixed={};async function setFixed(test){await test?fixed.value=0:fixed.value=1}await setFixed(false);console.log(fixed.value);async function setLater(test){await test?later.value=0:later.value=1}const pending=setLater(false);var later={};await pending;console.log(later.value);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":true}: code

```
var fixed={};await async function(){fixed.value=await!1?0:1}(),console.log(fixed.value);let pending=async function(){await!1?later.value=0:later.value=1}();var later={};await pending,console.log(later.value);
```

## prints {"mode":"copy"}: code

```
var fixed = {};
async function setFixed(test) {
	await test ? fixed.value = 0 : fixed.value = 1;
}
await setFixed(false);
console.log(fixed.value);

async function setLater(test) {
	await test ? later.value = 0 : later.value = 1;
}
const pending = setLater(false);
var later = {};
await pending;
console.log(later.value);

```
