## tokenizes: tokens

```
string[0,9|1,8]="use asm" ;[9,10] name[11,12] =[13,14] num[15,19]=1.5 +/-[20,21] num[22,26]=16 +/-[27,28] `[29,30] template[30,33] `[33,34] ;[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] string[51,60|52,59]="use asm" ;[60,61] return[62,68] num[69,73]=1.5 }[74,75] function[76,84] name[85,86] ([86,87] )[87,88] {[89,90] return[91,97] num[98,102]=1.5 }[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: ExpressionStatement[0,10] directive="use asm"
    expression: Literal[0,9] value="use asm" raw="'use asm'"
  body[1]: ExpressionStatement[11,35]
    expression: AssignmentExpression[11,34] operator="="
      left: Identifier[11,12] name="x"
      right: BinaryExpression[15,34] operator="+"
        left: BinaryExpression[15,26] operator="+"
          left: Literal[15,19] value=1.5 raw="1.50"
          right: Literal[22,26] value=16 raw="0x10"
        right: TemplateLiteral[29,34]
          quasis: TemplateElement[30,33] value={"raw":"a\nb","cooked":"a\nb"} tail
  body[2]: FunctionDeclaration[36,75]
    id: Identifier[45,46] name="f"
    body: BlockStatement[49,75]
      body[0]: ExpressionStatement[51,61] directive="use asm"
        expression: Literal[51,60] value="use asm" raw="'use asm'"
      body[1]: ReturnStatement[62,73]
        argument: Literal[69,73] value=1.5 raw="1.50"
  body[3]: FunctionDeclaration[76,104]
    id: Identifier[85,86] name="g"
    body: BlockStatement[89,104]
      body: ReturnStatement[91,102]
        argument: Literal[98,102] value=1.5 raw="1.50"
```

## prints {"mode":"beautify"}: code

```
"use asm";
x = 1.50 + 0x10 + `a\nb`;
function f() {
  "use asm";
  return 1.50;
}
function g() {
  return 1.50;
}
```

## prints {"mode":"minify"}: code

```
"use asm";x=1.50+0x10+`a\nb`;function f(){"use asm";return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
"use asm";x="17.5a\nb";function f(){"use asm";return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
"use asm";x="17.5a\nb";function f(){"use asm";return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
'use asm';x="17.5a\nb";function f(){'use asm';return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
"use asm"
x="17.5a\nb"
function f(){"use asm"
return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
"use asm";x="17.5a\nb";function f(){"use asm";return 1.50}function g(){return 1.50}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
"use asm";x="17.5a\nb";function f(){"use asm";return 1.50}function g(){return 1.50}
```

## prints {"mode":"copy"}: code

```
'use asm'; x = 1.50 + 0x10 + `a
b`; function f() { 'use asm'; return 1.50 } function g() { return 1.50 }
```
