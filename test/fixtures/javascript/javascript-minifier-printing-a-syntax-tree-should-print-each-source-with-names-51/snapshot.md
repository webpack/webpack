## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] comment[5,13|7,11|5,7]/* function[14,22] ([22,23] )[23,24] {[24,25] }[25,26] )[26,27] `[27,28] template[28,28] `[28,29] ;[29,30] ([31,32] comment[32,40|34,38|32,34]/* function[41,49] ([49,50] )[50,51] {[51,52] }[52,53] +/-[54,55] num[56,57] )[57,58] ;[58,59] comment[60,68|62,66|60,62]/* ([68,69] comment[69,77|71,75|69,71]/* ([77,78] comment[78,86|80,84|78,80]/* function[86,94] ([94,95] )[95,96] {[96,97] }[97,98] ||[99,101] name[102,103] )[103,104] .[104,105] name[105,113] ([113,114] )[114,115] )[115,116] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,29] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,29]
        tag: FunctionExpression[14,26]
          body: BlockStatement[24,26]
        quasi: TemplateLiteral[27,29]
          quasis: TemplateElement[28,28] value={"raw":"","cooked":""} tail
  body[1]: ExpressionStatement[31,59]
    expression: BinaryExpression[41,57] operator="+"
      left: FunctionExpression[41,53]
        body: BlockStatement[51,53]
      right: Literal[56,57] value=1 raw="1"
  body[2]: ExpressionStatement[68,116]
    expression: CallExpression[77,115]
      callee: MemberExpression[77,113]
        object: LogicalExpression[86,103] operator="||"
          left: FunctionExpression[86,98]
            body: BlockStatement[96,98]
          right: Identifier[102,103] name="o"
        property: Identifier[105,113] name="toString"
```

## prints {"mode":"beautify"}: code

```
x = (function () {})``;
(function () {}) + 1;
(function () {} || o).toString();
```

## prints {"mode":"minify"}: code

```
x=(function(){})``;(function(){})+1;(function(){}||o).toString();
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString();
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString();
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString()

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString();
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=/*! a */(function(){})``;/*! b */(function(){})+1;/*! c */ /*! d */ /*! e */(function(){}||o).toString();
```

## prints {"mode":"copy"}: code

```
x = (/*! a */ function(){})``; (/*! b */ function(){} + 1); /*! c */(/*! d */(/*! e */function(){} || o).toString())
```
