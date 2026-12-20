## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] num[23,27]=1.5 ;[27,28] string[29,38|30,37]="use asm" ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,41]
      body[0]: VariableDeclaration[15,28] kind="var"
        declarations: VariableDeclarator[19,27]
          id: Identifier[19,20] name="x"
          init: Literal[23,27] value=1.5 raw="1.50"
      body[1]: ExpressionStatement[29,39]
        expression: Literal[29,38] value="use asm" raw="'use asm'"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = 1.5;
  "use asm";
}
```

## prints {"mode":"minify"}: code

```
function f(){var x=1.5;"use asm"}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f() { var x = 1.50; 'use asm'; }
```
