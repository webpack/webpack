## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[12,13] }[13,14] )[14,15] .[15,16] name[16,22] typeof[23,29] ([30,31] function[31,39] ([39,40] )[40,41] {[42,43] }[43,44] )[44,45] ;[45,46] export[47,53] default[54,61] ([62,63] function[63,71] ([71,72] )[72,73] {[74,75] }[75,76] )[76,77] ([77,78] )[78,79] ;[79,80] ([81,82] function[82,90] ([90,91] )[91,92] {[93,94] }[94,95] )[95,96] ([96,97] )[97,98] `[98,99] template[99,99] `[99,100] ;[100,101] ([102,103] function[103,111] ([111,112] )[112,113] {[114,115] }[115,116] )[116,117] `[117,118] template[118,118] `[118,119] ;[119,120] new[121,124] ([125,126] function[126,134] ([134,135] )[135,136] {[137,138] }[138,139] )[139,140] ;[140,141] ([142,143] function[143,151] ([151,152] )[152,153] {[154,155] }[155,156] )[156,157] ;[157,158] name[159,160] =[161,162] function[163,171] name[172,173] ([173,174] )[174,175] {[176,177] }[177,178] ||[179,181] name[182,183] ;[183,184] ([185,186] function[186,194] ([194,195] )[195,196] {[197,198] }[198,199] &&[200,202] name[203,204] )[204,205] ;[205,206] name[207,208] +/-[209,210] function[211,219] ([219,220] )[220,221] {[222,223] }[223,224] ;[224,225] new[226,229] function[230,238] ([238,239] )[239,240] {[241,242] }[242,243] ;[243,244] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: MemberExpression[0,22]
      object: FunctionExpression[1,14]
        body: BlockStatement[12,14]
      property: Identifier[16,22] name="length"
  body[1]: ExpressionStatement[23,46]
    expression: UnaryExpression[23,45] prefix operator="typeof"
      argument: FunctionExpression[31,44]
        body: BlockStatement[42,44]
  body[2]: ExportDefaultDeclaration[47,80]
    declaration: CallExpression[62,79]
      callee: FunctionExpression[63,76]
        body: BlockStatement[74,76]
  body[3]: ExpressionStatement[81,101]
    expression: TaggedTemplateExpression[81,100]
      tag: CallExpression[81,98]
        callee: FunctionExpression[82,95]
          body: BlockStatement[93,95]
      quasi: TemplateLiteral[98,100]
        quasis: TemplateElement[99,99] value={"raw":"","cooked":""} tail
  body[4]: ExpressionStatement[102,120]
    expression: TaggedTemplateExpression[102,119]
      tag: FunctionExpression[103,116]
        body: BlockStatement[114,116]
      quasi: TemplateLiteral[117,119]
        quasis: TemplateElement[118,118] value={"raw":"","cooked":""} tail
  body[5]: ExpressionStatement[121,141]
    expression: NewExpression[121,140]
      callee: FunctionExpression[126,139]
        body: BlockStatement[137,139]
  body[6]: ExpressionStatement[142,158]
    expression: FunctionExpression[143,156]
      body: BlockStatement[154,156]
  body[7]: ExpressionStatement[159,184]
    expression: AssignmentExpression[159,183] operator="="
      left: Identifier[159,160] name="a"
      right: LogicalExpression[163,183] operator="||"
        left: FunctionExpression[163,178]
          id: Identifier[172,173] name="f"
          body: BlockStatement[176,178]
        right: Identifier[182,183] name="b"
  body[8]: ExpressionStatement[185,206]
    expression: LogicalExpression[186,204] operator="&&"
      left: FunctionExpression[186,199]
        body: BlockStatement[197,199]
      right: Identifier[203,204] name="a"
  body[9]: ExpressionStatement[207,225]
    expression: BinaryExpression[207,224] operator="+"
      left: Identifier[207,208] name="a"
      right: FunctionExpression[211,224]
        body: BlockStatement[222,224]
  body[10]: ExpressionStatement[226,244]
    expression: NewExpression[226,243]
      callee: FunctionExpression[230,243]
        body: BlockStatement[241,243]
```

## prints {"mode":"beautify"}: code

```
(function () {}).length;
typeof function () {};
export default (function () {}());
(function () {})()``;
(function () {})``;
new function () {}();
(function () {});
a = function f() {} || b;
(function () {}) && a;
a + function () {};
new function () {}();
```

## prints {"mode":"minify"}: code

```
(function(){}).length;typeof function(){};export default(function(){}());(function(){})()``;(function(){})``;new function(){};(function(){});a=function f(){}||b;(function(){})&&a;a+function(){};new function(){};
```

## prints {"mode":"copy"}: code

```
(function() {}).length
typeof (function() {});
export default (function() {})();
(function() {})()``;
(function() {})``;
new (function() {});
(function() {});
a = function f() {} || b;
(function() {} && a);
a + function() {};
new function() {};

```
