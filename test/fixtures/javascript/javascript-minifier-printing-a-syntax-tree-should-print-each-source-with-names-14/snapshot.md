## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] `[8,9] template[9,10] ${[10,12] name[12,13] }[13,14] template[14,15] ${[15,17] `[17,18] template[18,19] ${[19,21] name[21,22] }[22,23] template[23,23] `[23,24] }[24,25] template[25,25] `[25,26] ;[26,27] name[28,31] `[31,32] template[32,39]="xA" ${[39,41] name[41,42] }[42,43] template[43,45]="\n" `[45,46] ;[46,47] new[48,51] ([52,53] name[53,54] .[54,55] name[55,56] ([56,57] )[57,58] .[58,59] name[59,60] )[60,61] ([61,62] )[62,63] ;[63,64] new[65,68] ([69,70] name[70,71] ([71,72] )[72,73] .[73,74] name[74,75] )[75,76] ;[76,77] ([78,79] function[79,87] ([87,88] )[88,89] {[89,90] }[90,91] )[91,92] ([92,93] )[93,94] ;[94,95] ([96,97] ([97,98] )[98,99] =>[99,101] {[101,102] }[102,103] )[103,104] ([104,105] )[105,106] ;[106,107] !/~[108,109] function[109,117] ([117,118] )[118,119] {[119,120] }[120,121] ([121,122] )[122,123] ;[123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="let"
    declarations: VariableDeclarator[4,26]
      id: Identifier[4,5] name="x"
      init: TemplateLiteral[8,26]
        quasis[0]: TemplateElement[9,10] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[14,15] value={"raw":"c","cooked":"c"}
        quasis[2]: TemplateElement[25,25] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[12,13] name="b"
        expressions[1]: TemplateLiteral[17,24]
          quasis[0]: TemplateElement[18,19] value={"raw":"d","cooked":"d"}
          quasis[1]: TemplateElement[23,23] value={"raw":"","cooked":""} tail
          expressions: Identifier[21,22] name="e"
  body[1]: ExpressionStatement[28,47]
    expression: TaggedTemplateExpression[28,46]
      tag: Identifier[28,31] name="tag"
      quasi: TemplateLiteral[31,46]
        quasis[0]: TemplateElement[32,39] value={"raw":"x\\u{41}","cooked":"xA"}
        quasis[1]: TemplateElement[43,45] value={"raw":"\\n","cooked":"\n"} tail
        expressions: Identifier[41,42] name="y"
  body[2]: ExpressionStatement[48,64]
    expression: NewExpression[48,63]
      callee: MemberExpression[53,60]
        object: CallExpression[53,58]
          callee: MemberExpression[53,56]
            object: Identifier[53,54] name="a"
            property: Identifier[55,56] name="b"
        property: Identifier[59,60] name="c"
  body[3]: ExpressionStatement[65,77]
    expression: NewExpression[65,76]
      callee: MemberExpression[70,75]
        object: CallExpression[70,73]
          callee: Identifier[70,71] name="a"
        property: Identifier[74,75] name="b"
  body[4]: ExpressionStatement[78,95]
    expression: CallExpression[78,94]
      callee: FunctionExpression[79,91]
        body: BlockStatement[89,91]
  body[5]: ExpressionStatement[96,107]
    expression: CallExpression[96,106]
      callee: ArrowFunctionExpression[97,103]
        body: BlockStatement[101,103]
  body[6]: ExpressionStatement[108,124]
    expression: UnaryExpression[108,123] prefix operator="!"
      argument: CallExpression[109,123]
        callee: FunctionExpression[109,121]
          body: BlockStatement[119,121]
```

## prints {"mode":"beautify"}: code

```
let x = `a${b}c${`d${e}`}`;
tag`x\u{41}${y}\n`;
new (a.b().c)();
new (a().b)();
(function () {})();
(() => {})();
!function () {}();
```

## prints {"mode":"minify"}: code

```
let x=`a${b}c${`d${e}`}`;tag`x\u{41}${y}\n`;new(a.b().c);new(a().b);(function(){})();(()=>{})();!function(){}();
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
let x=`a${b}cd${e}`;tag`x\u{41}${y}\n`,new(a.b().c),new(a().b);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
let x=`a${b}cd${e}`;tag`x\u{41}${y}\n`,new(a.b().c),new(a().b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
let x=`a${b}cd${e}`;tag`x\u{41}${y}\n`,new(a.b().c),new(a().b);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
let x=`a${b}cd${e}`
tag`x\u{41}${y}\n`,new(a.b().c),new(a().b)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
let x=`a${b}cd${e}`;tag`x\u{41}${y}\n`,new(a.b().c),new(a().b);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
let x=`a${b}cd${e}`;tag`x\u{41}${y}\n`,new(a.b().c),new(a().b);
```

## prints {"mode":"copy"}: code

```
let x = `a${b}c${`d${e}`}`; tag`x\u{41}${y}\n`; new (a.b().c)(); new (a().b); (function(){})(); (()=>{})(); !function(){}();
```
