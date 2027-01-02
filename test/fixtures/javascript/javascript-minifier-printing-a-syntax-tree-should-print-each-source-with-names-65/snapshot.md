## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] )[3,4] .[4,5] name[5,6] ;[6,7] ([8,9] {[9,10] }[10,11] .[11,12] name[12,13] )[13,14] ;[14,15] ([16,17] function[17,25] ([26,27] )[27,28] {[29,30] }[30,31] )[31,32] .[32,33] name[33,37] ([37,38] )[38,39] ;[39,40] ([41,42] function[42,50] ([51,52] )[52,53] {[54,55] }[55,56] )[56,57] `[57,58] template[58,59] `[59,60] ;[60,61] ([62,63] class[63,68] {[69,70] }[70,71] )[71,72] .[72,73] name[73,74] ;[74,75] ([76,77] {[77,78] }[78,79] )[79,80] +/-[81,82] num[83,84] ;[84,85] ([86,87] {[87,88] }[88,89] )[89,90] .[90,91] name[91,92] ++/--[92,94] ;[94,95] ([96,97] {[97,98] }[98,99] )[99,100] ?.[100,102] name[102,103] ;[103,104] ([105,106] {[106,107] }[107,108] )[108,109] ?[110,111] num[112,113] :[114,115] num[116,117] ;[117,118] ([119,120] {[120,121] }[121,122] )[122,123] ,[123,124] num[125,126] ;[126,127] ([128,129] function[129,137] ([138,139] )[139,140] {[141,142] }[142,143] )[143,144] +/-[145,146] num[147,148] ;[148,149] ([150,151] function[151,159] ([160,161] )[161,162] {[163,164] }[164,165] ([165,166] )[166,167] )[167,168] .[168,169] name[169,170] =[171,172] num[173,174] ;[174,175] ([176,177] {[177,178] }[178,179] )[179,180] .[180,181] name[181,182] =[183,184] num[185,186] ;[186,187] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: MemberExpression[0,6]
      object: ObjectExpression[1,3]
      property: Identifier[5,6] name="a"
  body[1]: ExpressionStatement[8,15]
    expression: MemberExpression[9,13]
      object: ObjectExpression[9,11]
      property: Identifier[12,13] name="a"
  body[2]: ExpressionStatement[16,40]
    expression: CallExpression[16,39]
      callee: MemberExpression[16,37]
        object: FunctionExpression[17,31]
          body: BlockStatement[29,31]
        property: Identifier[33,37] name="call"
  body[3]: ExpressionStatement[41,61]
    expression: TaggedTemplateExpression[41,60]
      tag: FunctionExpression[42,56]
        body: BlockStatement[54,56]
      quasi: TemplateLiteral[57,60]
        quasis: TemplateElement[58,59] value={"raw":"x","cooked":"x"} tail
  body[4]: ExpressionStatement[62,75]
    expression: MemberExpression[62,74]
      object: ClassExpression[63,71]
        body: ClassBody[69,71]
      property: Identifier[73,74] name="a"
  body[5]: ExpressionStatement[76,85]
    expression: BinaryExpression[76,84] operator="+"
      left: ObjectExpression[77,79]
      right: Literal[83,84] value=1 raw="1"
  body[6]: ExpressionStatement[86,95]
    expression: UpdateExpression[86,94] operator="++"
      argument: MemberExpression[86,92]
        object: ObjectExpression[87,89]
        property: Identifier[91,92] name="a"
  body[7]: ExpressionStatement[96,104]
    expression: ChainExpression[96,103]
      expression: MemberExpression[96,103] optional
        object: ObjectExpression[97,99]
        property: Identifier[102,103] name="a"
  body[8]: ExpressionStatement[105,118]
    expression: ConditionalExpression[105,117]
      test: ObjectExpression[106,108]
      consequent: Literal[112,113] value=1 raw="1"
      alternate: Literal[116,117] value=2 raw="2"
  body[9]: ExpressionStatement[119,127]
    expression: SequenceExpression[119,126]
      expressions[0]: ObjectExpression[120,122]
      expressions[1]: Literal[125,126] value=1 raw="1"
  body[10]: ExpressionStatement[128,149]
    expression: BinaryExpression[128,148] operator="+"
      left: FunctionExpression[129,143]
        body: BlockStatement[141,143]
      right: Literal[147,148] value=1 raw="1"
  body[11]: ExpressionStatement[150,175]
    expression: AssignmentExpression[150,174] operator="="
      left: MemberExpression[150,170]
        object: CallExpression[151,167]
          callee: FunctionExpression[151,165]
            body: BlockStatement[163,165]
        property: Identifier[169,170] name="a"
      right: Literal[173,174] value=1 raw="1"
  body[12]: ExpressionStatement[176,187]
    expression: AssignmentExpression[176,186] operator="="
      left: MemberExpression[176,182]
        object: ObjectExpression[177,179]
        property: Identifier[181,182] name="a"
      right: Literal[185,186] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({}).a;
({}).a;
(function () {}).call();
(function () {})`x`;
(class {}).a;
({}) + 1;
({}).a++;
({})?.a;
({}) ? 1 : 2;
({}), 1;
(function () {}) + 1;
(function () {}()).a = 1;
({}).a = 1;
```

## prints {"mode":"minify"}: code

```
({}).a;({}).a;(function(){}).call();(function(){})`x`;(class{}).a;({})+1;({}).a++;({})?.a;({})?1:2;({}),1;(function(){})+1;(function(){}()).a=1;({}).a=1;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(function(){}).call();(function(){})`x`;({}).a++;(function(){})+1;(void 0).a=1;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(function(){}).call();(function(){})`x`;({}).a++;(function(){})+1;(void 0).a=1;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(function(){}).call();(function(){})`x`;({}).a++;(function(){})+1;(void 0).a=1;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(function(){}).call(),(function(){})`x`,{}.a++,function(){}+1,(void 0).a=1

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(function(){}).call();(function(){})`x`;({}).a++;(function(){})+1;(void 0).a=1;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(function(){}).call();(function(){})`x`;({}).a++;(function(){})+1;(void 0).a=1;
```

## prints {"mode":"copy"}: code

```
({}).a; ({}.a); (function () {}).call(); (function () {})`x`; (class {}).a; ({}) + 1; ({}).a++; ({})?.a; ({}) ? 1 : 2; ({}), 1; (function () {}) + 1; (function () {}()).a = 1; ({}).a = 1;
```
