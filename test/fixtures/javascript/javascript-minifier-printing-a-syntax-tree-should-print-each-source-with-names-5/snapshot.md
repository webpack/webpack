## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ;[14,15] comment[16,21|18,19|16,18]/* string[22,25|23,24]="x" }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,27]
      body[0]: EmptyStatement[14,15]
      body[1]: ExpressionStatement[22,25]
        expression: Literal[22,25] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
function f() {
  ;"x";
}
```

## prints {"mode":"minify"}: code

```
function f(){;"x"}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function f(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function f(){/*a*/}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function f(){/*a*/}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function f(){/*a*/}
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
function f(){ ; /*a*/ 'x' }
```
