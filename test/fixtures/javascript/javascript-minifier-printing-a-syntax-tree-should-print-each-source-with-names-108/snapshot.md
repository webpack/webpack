## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,24|16,23]="use asm" ;[24,25] return[26,32] num[33,37]=1.5 }[38,39] name[40,41] =[42,43] num[44,48]=1.5 ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,39]
      body[0]: ExpressionStatement[15,25] directive="use asm"
        expression: Literal[15,24] value="use asm" raw="'use asm'"
      body[1]: ReturnStatement[26,37]
        argument: Literal[33,37] value=1.5 raw="1.50"
  body[1]: ExpressionStatement[40,49]
    expression: AssignmentExpression[40,48] operator="="
      left: Identifier[40,41] name="y"
      right: Literal[44,48] value=1.5 raw="1.50"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use asm";
  return 1.50;
}
y = 1.5;
```

## prints {"mode":"minify"}: code

```
function f(){"use asm";return 1.50}y=1.5;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function f(){'use asm';return 1.50}y=1.50;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function f(){"use asm"
return 1.50}y=1.5

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function f(){"use asm";return 1.50}y=1.5;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function f(){"use asm";return 1.50}y=1.5;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function f(){"use asm";return 1.50}y=1.5;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function f(){"use asm";return 1.50}y=1.5;
```

## prints {"mode":"copy"}: code

```
function f() { 'use asm'; return 1.50 } y = 1.50;
```
