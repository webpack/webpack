## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] function[22,30] ([30,31] )[31,32] {[32,33] }[33,34] ;[34,35] ([36,37] name[37,38] ||[39,41] name[42,43] )[43,44] ([44,45] )[45,46] ;[46,47] var[48,51] name[52,53] =[54,55] function[56,64] ([64,65] )[65,66] {[66,67] }[67,68] ;[68,69] name[70,71] ?[72,73] num[74,75] :[76,77] num[78,79] ;[79,80] var[81,84] name[85,86] =[87,88] function[89,97] ([97,98] )[98,99] {[99,100] }[100,101] ;[101,102] name[103,104] `[104,105] template[105,106] `[106,107] ;[107,108] var[109,112] name[113,114] =[115,116] class[117,122] {[122,123] }[123,124] ;[124,125] ([126,127] name[127,128] ,[128,129] num[130,131] )[131,132] ;[132,133] var[134,137] name[138,139] =[140,141] {[142,143] }[143,144] ;[144,145] name[146,147] .[147,148] name[148,149] ++/--[149,151] ;[151,152] }[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: FunctionDeclaration[0,154]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,154]
      body[0]: VariableDeclaration[14,35] kind="var"
        declarations: VariableDeclarator[18,34]
          id: Identifier[18,19] name="g"
          init: FunctionExpression[22,34]
            body: BlockStatement[32,34]
      body[1]: ExpressionStatement[36,47]
        expression: CallExpression[36,46]
          callee: LogicalExpression[37,43] operator="||"
            left: Identifier[37,38] name="g"
            right: Identifier[42,43] name="h"
      body[2]: VariableDeclaration[48,69] kind="var"
        declarations: VariableDeclarator[52,68]
          id: Identifier[52,53] name="k"
          init: FunctionExpression[56,68]
            body: BlockStatement[66,68]
      body[3]: ExpressionStatement[70,80]
        expression: ConditionalExpression[70,79]
          test: Identifier[70,71] name="k"
          consequent: Literal[74,75] value=1 raw="1"
          alternate: Literal[78,79] value=2 raw="2"
      body[4]: VariableDeclaration[81,102] kind="var"
        declarations: VariableDeclarator[85,101]
          id: Identifier[85,86] name="m"
          init: FunctionExpression[89,101]
            body: BlockStatement[99,101]
      body[5]: ExpressionStatement[103,108]
        expression: TaggedTemplateExpression[103,107]
          tag: Identifier[103,104] name="m"
          quasi: TemplateLiteral[104,107]
            quasis: TemplateElement[105,106] value={"raw":"t","cooked":"t"} tail
      body[6]: VariableDeclaration[109,125] kind="var"
        declarations: VariableDeclarator[113,124]
          id: Identifier[113,114] name="p"
          init: ClassExpression[117,124]
            body: ClassBody[122,124]
      body[7]: ExpressionStatement[126,133]
        expression: SequenceExpression[127,131]
          expressions[0]: Identifier[127,128] name="p"
          expressions[1]: Literal[130,131] value=1 raw="1"
      body[8]: VariableDeclaration[134,145] kind="var"
        declarations: VariableDeclarator[138,144]
          id: Identifier[138,139] name="q"
          init: ObjectExpression[142,144]
      body[9]: ExpressionStatement[146,152]
        expression: UpdateExpression[146,151] operator="++"
          argument: MemberExpression[146,149]
            object: Identifier[146,147] name="q"
            property: Identifier[148,149] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var g = function () {};
  (g || h)();
  var k = function () {};
  k ? 1 : 2;
  var m = function () {};
  m`t`;
  var p = class {};
  p, 1;
  var q = {};
  q.r++;
}
```

## prints {"mode":"minify"}: code

```
function f(){var g=function(){};(g||h)();var k=function(){};k?1:2;var m=function(){};m`t`;var p=class{};p,1;var q={};q.r++}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(function(){}||h)();(function(){})`t`;({}).r++}
```

## prints {"mode":"copy"}: code

```
function f(){ var g = function(){}; (g || h)(); var k = function(){}; k ? 1 : 2; var m = function(){}; m`t`; var p = class{}; (p, 1); var q = {}; q.r++; }
```
