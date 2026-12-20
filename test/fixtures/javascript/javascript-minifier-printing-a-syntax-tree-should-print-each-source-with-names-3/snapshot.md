## tokenizes: tokens

```
new[0,3] ([3,4] comment[4,9|6,7|4,6]/* ([9,10] comment[10,15|12,13|10,12]/* function[15,23] ([23,24] )[24,25] {[25,26] }[26,27] ([27,28] )[28,29] )[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: NewExpression[0,31]
      callee: CallExpression[15,29]
        callee: FunctionExpression[15,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
new (function () {}())();
```

## prints {"mode":"minify"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
new(/*a*/ /*b*/function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
new(/*a*/ /*b*/function(){}());
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
new(/*a*/ /*b*/(function(){})())

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
new(function(){}());
```

## prints {"mode":"copy"}: code

```
new(/*a*/(/*b*/function(){}()))
```
